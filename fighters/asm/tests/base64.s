// Unit tests for base64
.text
.align 2
.global test_base64
test_base64:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    ldr w0, =1
    ldr w1, =100
    ldr w2, =0
    bl base64
    ldr w1, =0x591991d7
    bl assert_eq
    ldr w0, =9
    ldr w1, =100
    ldr w2, =0
    bl base64
    ldr w1, =0xf282c169
    bl assert_eq
    ldr w0, =2026
    ldr w1, =100
    ldr w2, =0
    bl base64
    ldr w1, =0x0cf7e580
    bl assert_eq
    ldp x29, x30, [sp], #16
    ret

.section .note.GNU-stack,"",@progbits
