// shapes(x, steps, unused) -> uint32_t (change request: 5th kind mix_in, x % 5)
// Shape (16 bytes): [0]=hit fn ptr, [8]=uint32_t state
.text
.align 2

.Lsh_add:
    ldr w2, [x0, #8]
    add w2, w2, w1
    str w2, [x0, #8]
    lsr w0, w2, #3
    ret

.Lsh_scale:
    ldr w2, [x0, #8]
    eor w2, w2, w1
    mov w3, #31
    mul w2, w2, w3
    str w2, [x0, #8]
    lsr w0, w2, #5
    ret

.Lsh_turn:
    ldr w2, [x0, #8]
    ror w2, w2, #27
    add w2, w2, w1
    str w2, [x0, #8]
    mov w0, w2
    ret

.Lsh_count:
    ldr w2, [x0, #8]
    add w2, w2, #1
    str w2, [x0, #8]
    mul w0, w2, w1
    ret

.Lsh_mix:
    ldr w2, [x0, #8]
    add w3, w2, w1
    eor w2, w3, w2, lsr #7
    str w2, [x0, #8]
    lsr w0, w2, #1
    ret

.global shapes
shapes:
    stp x29, x30, [sp, #-64]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    stp x23, x24, [sp, #48]

    mov w19, w0                 // x
    mov w20, w1                 // steps
    mov x0, #1024 * 8
    bl need
    mov x21, x0                 // Shape *all[1024]

    adrp x22, .Lsh_kinds
    add x22, x22, :lo12:.Lsh_kinds
    mov w23, #0
.Lsh_init:
    ldr w2, =1664525
    ldr w3, =1013904223
    madd w19, w19, w2, w3
    mov x0, #16
    bl need
    mov w2, #5
    udiv w3, w19, w2
    msub w1, w3, w2, w19
    ldr x2, [x22, x1, lsl #3]
    str x2, [x0, #0]
    str w19, [x0, #8]
    str x0, [x21, x23, lsl #3]
    add w23, w23, #1
    cmp w23, #1024
    b.lt .Lsh_init

.Lsh_step:
    cbz w20, .Lsh_fin
    sub w20, w20, #1
    ubfx w1, w19, #12, #10
    ldr x0, [x21, x1, lsl #3]
    ldr x2, [x0, #0]
    mov w1, w19
    blr x2
    ldr w2, =1664525
    ldr w3, =1013904223
    madd w19, w19, w2, w3
    eor w19, w19, w0
    b .Lsh_step

.Lsh_fin:
    mov w23, #0
.Lsh_flp:
    ldr x24, [x21, x23, lsl #3]
    mov x0, x24
    mov w1, #1
    ldr x2, [x24, #0]
    blr x2
    mov w2, #33
    madd w19, w19, w2, w0
    mov x0, x24
    bl free
    add w23, w23, #1
    cmp w23, #1024
    b.lt .Lsh_flp

    mov x0, x21
    bl free
    mov w0, w19

    ldp x23, x24, [sp, #48]
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #64
    ret

.section .data.rel.ro,"aw",@progbits
.align 3
.Lsh_kinds:
    .quad .Lsh_add, .Lsh_scale, .Lsh_turn, .Lsh_count, .Lsh_mix

.section .note.GNU-stack,"",@progbits
