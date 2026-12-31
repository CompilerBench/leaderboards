// Unit tests for sieve
.text
.align 2
.global test_sieve
test_sieve:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    ldr w0, =1
    ldr w1, =1000
    ldr w2, =0
    bl sieve
    ldr w1, =0x0e64703d
    bl assert_eq
    ldr w0, =9
    ldr w1, =1000
    ldr w2, =0
    bl sieve
    ldr w1, =0xbe299b54
    bl assert_eq
    ldr w0, =2026
    ldr w1, =1000
    ldr w2, =0
    bl sieve
    ldr w1, =0x6be20e43
    bl assert_eq
    ldp x29, x30, [sp], #16
    ret

.section .note.GNU-stack,"",@progbits
