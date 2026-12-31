// life(dice, width, rounds) -> uint32_t
.text
.align 2
.global life

life:
    stp x29, x30, [sp, #-64]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    stp x23, x24, [sp, #48]
    sub sp, sp, #16

    str w0, [sp]                // dice
    mov w19, w1                 // size
    mov w20, w2                 // rounds

    mov x0, x19
    mov x1, x19
    bl zeros
    mov x21, x0                 // grid

    mov x0, x19
    mov x1, x19
    bl zeros
    mov x22, x0                 // next

    mul x23, x19, x19           // cells = size * size
    mov x24, #0
.Llf_init:
    cmp x24, x23
    b.hs .Llf_rounds
    mov x0, sp
    bl roll
    lsr w0, w0, #30
    cmp w0, #0
    cset w0, eq
    strb w0, [x21, x24]
    add x24, x24, #1
    b .Llf_init

.Llf_rounds:
    cbz w20, .Llf_fold
    sub w20, w20, #1

    mov x0, #0                  // y
.Llf_y:
    cmp x0, x19
    b.hs .Llf_swap
    mul x1, x0, x19
    add x2, x21, x1             // row = grid + y * size
    sub x3, x0, #1
    sub x4, x19, #1
    cmp x0, #0
    csel x3, x4, x3, eq
    mul x3, x3, x19
    add x3, x21, x3             // above
    add x5, x0, #1
    cmp x5, x19
    csel x5, xzr, x5, eq
    mul x5, x5, x19
    add x5, x21, x5             // below
    add x6, x22, x1             // out_row = next + y * size

    mov x7, #0                  // x
.Llf_x:
    cmp x7, x19
    b.hs .Llf_yn
    sub x8, x7, #1
    cmp x7, #0
    csel x8, x4, x8, eq         // left
    add x9, x7, #1
    cmp x9, x19
    csel x9, xzr, x9, eq        // right

    ldrb w10, [x3, x8]
    ldrb w11, [x3, x7]
    add w10, w10, w11
    ldrb w11, [x3, x9]
    add w10, w10, w11
    ldrb w11, [x2, x8]
    add w10, w10, w11
    ldrb w11, [x2, x9]
    add w10, w10, w11
    ldrb w11, [x5, x8]
    add w10, w10, w11
    ldrb w11, [x5, x7]
    add w10, w10, w11
    ldrb w11, [x5, x9]
    add w10, w10, w11           // near

    cmp w10, #3
    b.eq .Llf_alive
    cmp w10, #2
    b.ne .Llf_dead
    ldrb w11, [x2, x7]
    b .Llf_store
.Llf_alive:
    mov w11, #1
    b .Llf_store
.Llf_dead:
    mov w11, #0
.Llf_store:
    strb w11, [x6, x7]
    add x7, x7, #1
    b .Llf_x
.Llf_yn:
    add x0, x0, #1
    b .Llf_y

.Llf_swap:
    mov x0, x21
    mov x21, x22
    mov x22, x0
    b .Llf_rounds

.Llf_fold:
    mov w24, #0                 // total
    mov w2, #31
    mov x1, #0
.Llf_flp:
    cmp x1, x23
    b.hs .Llf_done
    ldrb w3, [x21, x1]
    madd w24, w24, w2, w3
    add x1, x1, #1
    b .Llf_flp

.Llf_done:
    mov x0, x21
    bl free
    mov x0, x22
    bl free
    mov w0, w24

    add sp, sp, #16
    ldp x23, x24, [sp, #48]
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #64
    ret

.section .note.GNU-stack,"",@progbits
