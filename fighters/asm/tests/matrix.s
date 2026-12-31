// Unit tests for matrix
.text
.align 2
.global test_matrix
test_matrix:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    ldr w0, =1
    ldr w1, =8
    ldr w2, =0
    bl matrix
    ldr w1, =0x1937b450
    bl assert_eq
    ldr w0, =9
    ldr w1, =8
    ldr w2, =0
    bl matrix
    ldr w1, =0x3716b440
    bl assert_eq
    ldr w0, =2026
    ldr w1, =8
    ldr w2, =0
    bl matrix
    ldr w1, =0x26c7cb53
    bl assert_eq
    ldp x29, x30, [sp], #16
    ret

.section .note.GNU-stack,"",@progbits
