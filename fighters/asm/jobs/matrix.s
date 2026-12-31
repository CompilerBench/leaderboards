// matrix(dice, n, unused) -> uint32_t
.text
.align 2

// static double *square(uint32_t *dice, uint32_t n)
.Lsquare:
    stp x29, x30, [sp, #-48]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    mov x19, x0                 // dice
    mul x20, x1, x1             // n * n
    lsl x0, x20, #3
    bl need
    mov x21, x0                 // cells
    mov x22, #0
.Lsq_lp:
    cmp x22, x20
    b.hs .Lsq_done
    mov x0, x19
    bl roll
    lsr w0, w0, #8
    mov w1, #1000
    udiv w2, w0, w1
    msub w0, w2, w1, w0         // (roll >> 8) % 1000
    ucvtf d0, w0
    str d0, [x21, x22, lsl #3]
    add x22, x22, #1
    b .Lsq_lp
.Lsq_done:
    mov x0, x21
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #48
    ret

.global matrix
matrix:
    stp x29, x30, [sp, #-64]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    stp x23, x24, [sp, #48]
    sub sp, sp, #16

    str w0, [sp]                // dice
    mov w19, w1                 // n (uxtw)

    mov x0, sp
    mov w1, w19
    bl .Lsquare
    mov x20, x0                 // a

    mov x0, sp
    mov w1, w19
    bl .Lsquare
    mov x21, x0                 // b

    mul x0, x19, x19
    lsl x0, x0, #3
    bl need
    mov x22, x0                 // turned

    // Transpose b into turned
    mov x0, #0                  // i
.Ltr_i:
    cmp x0, x19
    b.hs .Lmul
    mov x1, #0                  // j
    mul x2, x0, x19             // i * n
.Ltr_j:
    cmp x1, x19
    b.hs .Ltr_in
    add x3, x2, x1
    ldr d0, [x21, x3, lsl #3]
    mul x4, x1, x19
    add x4, x4, x0
    str d0, [x22, x4, lsl #3]
    add x1, x1, #1
    b .Ltr_j
.Ltr_in:
    add x0, x0, #1
    b .Ltr_i

.Lmul:
    mov w23, #0                 // total = 0
    mov w24, #31
    mov x0, #0                  // i
.Lmul_i:
    cmp x0, x19
    b.hs .Lmat_end
    mul x3, x0, x19
    add x3, x20, x3, lsl #3     // &a[i * n]
    mov x1, #0                  // j
.Lmul_j:
    cmp x1, x19
    b.hs .Lmul_in
    mul x4, x1, x19
    add x4, x22, x4, lsl #3     // &turned[j * n]
    fmov d0, xzr                // cell = 0
    mov x2, #0                  // k
.Lmul_k:
    cmp x2, x19
    b.hs .Lmul_jn
    ldr d1, [x3, x2, lsl #3]
    ldr d2, [x4, x2, lsl #3]
    fmadd d0, d1, d2, d0
    add x2, x2, #1
    b .Lmul_k
.Lmul_jn:
    fcvtzu w5, d0
    madd w23, w23, w24, w5
    add x1, x1, #1
    b .Lmul_j
.Lmul_in:
    add x0, x0, #1
    b .Lmul_i

.Lmat_end:
    mov x0, x20
    bl free
    mov x0, x21
    bl free
    mov x0, x22
    bl free
    mov w0, w23

    add sp, sp, #16
    ldp x23, x24, [sp, #48]
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #64
    ret

.section .note.GNU-stack,"",@progbits
