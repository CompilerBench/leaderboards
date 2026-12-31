// Unit tests for squeeze
.text
.align 2
.global test_squeeze
test_squeeze:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    ldr w0, =1
    ldr w1, =200
    ldr w2, =0
    bl squeeze
    ldr w1, =0x49bb9b88
    bl assert_eq
    ldr w0, =9
    ldr w1, =200
    ldr w2, =0
    bl squeeze
    ldr w1, =0x5bc7375a
    bl assert_eq
    ldr w0, =2026
    ldr w1, =200
    ldr w2, =0
    bl squeeze
    ldr w1, =0x42df79ba
    bl assert_eq
    ldp x29, x30, [sp], #16
    ret

.section .note.GNU-stack,"",@progbits
