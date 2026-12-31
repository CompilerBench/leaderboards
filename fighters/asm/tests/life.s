// Unit tests for life
.text
.align 2
.global test_life
test_life:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    ldr w0, =1
    ldr w1, =16
    ldr w2, =4
    bl life
    ldr w1, =0x63ecb126
    bl assert_eq
    ldr w0, =9
    ldr w1, =16
    ldr w2, =4
    bl life
    ldr w1, =0x0d6b5feb
    bl assert_eq
    ldr w0, =2026
    ldr w1, =16
    ldr w2, =4
    bl life
    ldr w1, =0xcf00c721
    bl assert_eq
    ldp x29, x30, [sp], #16
    ret

.section .note.GNU-stack,"",@progbits
