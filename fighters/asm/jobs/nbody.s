// nbody(dice, steps, unused) -> uint32_t
// Body struct (56 bytes): [0]=x, [8]=y, [16]=z, [24]=vx, [32]=vy, [40]=vz, [48]=mass
.text
.align 2
.global nbody

nbody:
    stp x29, x30, [sp, #-48]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    sub sp, sp, #304            // [sp,#0]=dice(4B), [sp,#16..295]=bodies[5] (5*56=280B)

    str w0, [sp]                // dice
    mov w19, w1                 // steps

    // Zero bodies[5]
    add x0, sp, #16
    mov w1, #0
    mov x2, #280
    bl memset

    // sun = 4 * pi * pi
    adrp x20, .Lnbody_const
    add x20, x20, :lo12:.Lnbody_const
    ldr d0, [x20, #0]           // sun
    str d0, [sp, #16 + 48]      // bodies[0].mass = sun

    // Init bodies[1..4]
    mov w21, #1
    add x22, sp, #16 + 56
.Lnb_init:
    mov x0, sp
    bl roll
    lsr w0, w0, #24
    ucvtf d1, w0
    ldr d2, [x20, #8]           // 1.0 / 256.0
    fmul d1, d1, d2
    add w0, w21, w21, lsl #1    // 3 * i
    ucvtf d2, w0
    fadd d1, d1, d2             // far
    str d1, [x22, #0]           // x = far
    ldr d2, [x20, #16]          // 1.0 / 16.0
    fmul d2, d1, d2
    str d2, [x22, #16]          // z = far / 16
    ldr d0, [x20, #0]           // sun
    fdiv d2, d0, d1
    fsqrt d2, d2
    str d2, [x22, #32]          // vy = sqrt(sun / far)
    mov w0, #1000
    mul w0, w0, w21
    ucvtf d2, w0
    fdiv d2, d0, d2
    str d2, [x22, #48]          // mass = sun / (1000 * i)
    add x22, x22, #56
    add w21, w21, #1
    cmp w21, #5
    b.lt .Lnb_init

    // Simulation loop
    ldr d16, [x20, #24]         // dt = 0.01
    add x21, sp, #16            // bodies base
    add x22, x21, #280          // bodies end
    mov w0, #0                  // step
.Lnb_step:
    cmp w0, w19
    b.hs .Lnb_energy
    mov x1, x21                 // a = &bodies[0]
.Lnb_i:
    add x2, x1, #56             // b = a + 1
.Lnb_j:
    cmp x2, x22
    b.hs .Lnb_i_next
    ldr d0, [x1, #0]
    ldr d1, [x2, #0]
    fsub d0, d0, d1             // dx
    ldr d1, [x1, #8]
    ldr d2, [x2, #8]
    fsub d1, d1, d2             // dy
    ldr d2, [x1, #16]
    ldr d3, [x2, #16]
    fsub d2, d2, d3             // dz
    fmul d3, d0, d0
    fmadd d3, d1, d1, d3
    fmadd d3, d2, d2, d3        // near = dx^2 + dy^2 + dz^2
    fsqrt d4, d3
    fmul d4, d3, d4             // near * sqrt(near)
    fdiv d4, d16, d4            // pull = 0.01 / (near * sqrt(near))
    ldr d5, [x2, #48]
    fmul d5, d5, d4             // p = b->mass * pull
    ldr d6, [x1, #48]
    fmul d6, d6, d4             // q = a->mass * pull

    ldr d7, [x1, #24]
    fmsub d7, d0, d5, d7
    str d7, [x1, #24]
    ldr d7, [x1, #32]
    fmsub d7, d1, d5, d7
    str d7, [x1, #32]
    ldr d7, [x1, #40]
    fmsub d7, d2, d5, d7
    str d7, [x1, #40]

    ldr d7, [x2, #24]
    fmadd d7, d0, d6, d7
    str d7, [x2, #24]
    ldr d7, [x2, #32]
    fmadd d7, d1, d6, d7
    str d7, [x2, #32]
    ldr d7, [x2, #40]
    fmadd d7, d2, d6, d7
    str d7, [x2, #40]

    add x2, x2, #56
    b .Lnb_j
.Lnb_i_next:
    add x1, x1, #56
    cmp x1, x22
    b.lo .Lnb_i

    // Advance positions
    mov x1, x21
.Lnb_pos:
    ldr d0, [x1, #0]
    ldr d1, [x1, #24]
    fmadd d0, d1, d16, d0
    str d0, [x1, #0]
    ldr d0, [x1, #8]
    ldr d1, [x1, #32]
    fmadd d0, d1, d16, d0
    str d0, [x1, #8]
    ldr d0, [x1, #16]
    ldr d1, [x1, #40]
    fmadd d0, d1, d16, d0
    str d0, [x1, #16]
    add x1, x1, #56
    cmp x1, x22
    b.lo .Lnb_pos

    add w0, w0, #1
    b .Lnb_step

.Lnb_energy:
    fmov d0, xzr                // energy = 0.0
    ldr d16, [x20, #32]         // 0.5
    mov x1, x21
.Lnb_ea:
    ldr d1, [x1, #24]
    ldr d2, [x1, #32]
    ldr d3, [x1, #40]
    fmul d1, d1, d1
    fmadd d1, d2, d2, d1
    fmadd d1, d3, d3, d1
    ldr d4, [x1, #48]
    fmul d1, d1, d4
    fmadd d0, d1, d16, d0

    add x2, x1, #56
.Lnb_eb:
    cmp x2, x22
    b.hs .Lnb_ea_next
    ldr d1, [x1, #0]
    ldr d2, [x2, #0]
    fsub d1, d1, d2
    ldr d2, [x1, #8]
    ldr d3, [x2, #8]
    fsub d2, d2, d3
    ldr d3, [x1, #16]
    ldr d5, [x2, #16]
    fsub d3, d3, d5
    fmul d1, d1, d1
    fmadd d1, d2, d2, d1
    fmadd d1, d3, d3, d1
    fsqrt d1, d1
    ldr d5, [x2, #48]
    fmul d5, d4, d5
    fdiv d5, d5, d1
    fsub d0, d0, d5
    add x2, x2, #56
    b .Lnb_eb
.Lnb_ea_next:
    add x1, x1, #56
    cmp x1, x22
    b.lo .Lnb_ea

    fabs d0, d0
    ldr d1, [x20, #40]          // 1e7
    fmadd d0, d0, d1, d16       // fabs(energy) * 1e7 + 0.5
    fcvtzu w0, d0

    add sp, sp, #304
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #48
    ret

.section .rodata
.align 3
.Lnbody_const:
    .double 39.478417604357432  // 4 * pi * pi
    .double 0.00390625          // 1 / 256
    .double 0.0625              // 1 / 16
    .double 0.01                // dt
    .double 0.5                 // 0.5
    .double 10000000.0          // 1e7

.section .note.GNU-stack,"",@progbits
