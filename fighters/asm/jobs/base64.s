// base64(dice, n, unused) -> uint32_t
.text
.align 2
.global base64

base64:
    stp x29, x30, [sp, #-64]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    stp x23, x24, [sp, #48]
    sub sp, sp, #16

    str w0, [sp]
    mov w19, w1                 // n

    add x0, x19, #1
    bl need
    mov x20, x0                 // data

    mov w0, #3
    udiv w0, w19, w0
    lsl x0, x0, #2
    add x0, x0, #5
    bl need
    mov x21, x0                 // text

    add x0, x19, #3
    bl need
    mov x22, x0                 // back

    mov w23, #0
.Lb64_gen:
    cmp w23, w19
    b.hs .Lb64_enc
    mov x0, sp
    bl roll
    lsr w0, w0, #24
    strb w0, [x20, w23, uxtw]
    add w23, w23, #1
    b .Lb64_gen

.Lb64_enc:
    mov x0, x21
    mov x1, x20
    mov w2, w19
    bl EVP_EncodeBlock
    mov w23, w0                 // len

    mov x0, x22
    mov x1, x21
    mov w2, w23
    bl EVP_DecodeBlock
    mov w24, #0                 // answer = 0
    cmp w0, w19
    b.lt .Lb64_free

    mov x0, x20
    mov x1, x22
    mov w2, w19
    bl memcmp
    cbnz w0, .Lb64_free

    mov x0, x21
    sxtw x1, w23
    bl fnv
    mov w24, w0

.Lb64_free:
    mov x0, x20
    bl free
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
