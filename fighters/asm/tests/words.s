// Unit tests for words
.text
.align 2
.global test_words
test_words:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    ldr w0, =1
    ldr w1, =100
    ldr w2, =0
    bl words
    ldr w1, =0x2cf3dbba
    bl assert_eq
    ldr w0, =9
    ldr w1, =100
    ldr w2, =0
    bl words
    ldr w1, =0xb3284208
    bl assert_eq
    ldr w0, =2026
    ldr w1, =100
    ldr w2, =0
    bl words
    ldr w1, =0xd96834a6
    bl assert_eq
    ldp x29, x30, [sp], #16
    ret

.section .note.GNU-stack,"",@progbits
