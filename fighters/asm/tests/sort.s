// Unit tests for sort
.text
.align 2
.global test_sort
test_sort:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    ldr w0, =1
    ldr w1, =100
    ldr w2, =0
    bl sort
    ldr w1, =0x4469fb69
    bl assert_eq
    ldr w0, =9
    ldr w1, =100
    ldr w2, =0
    bl sort
    ldr w1, =0xf1ab87d8
    bl assert_eq
    ldr w0, =2026
    ldr w1, =100
    ldr w2, =0
    bl sort
    ldr w1, =0xd0eca2f6
    bl assert_eq
    ldp x29, x30, [sp], #16
    ret

.section .note.GNU-stack,"",@progbits
