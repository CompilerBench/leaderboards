// Unit tests for bigint
.text
.align 2
.global test_bigint
test_bigint:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    ldr w0, =1
    ldr w1, =5
    ldr w2, =2
    bl bigint
    ldr w1, =0xb8b10f3d
    bl assert_eq
    ldr w0, =9
    ldr w1, =5
    ldr w2, =2
    bl bigint
    ldr w1, =0x0821646c
    bl assert_eq
    ldr w0, =2026
    ldr w1, =5
    ldr w2, =2
    bl bigint
    ldr w1, =0x9079bbb2
    bl assert_eq
    ldp x29, x30, [sp], #16
    ret

.section .note.GNU-stack,"",@progbits
