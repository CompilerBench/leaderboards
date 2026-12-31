// Unit tests for mix
.text
.align 2
.global test_mix
test_mix:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    ldr w0, =1
    ldr w1, =50
    ldr w2, =0
    bl mix
    ldr w1, =0x18d7f22c
    bl assert_eq
    ldr w0, =9
    ldr w1, =50
    ldr w2, =0
    bl mix
    ldr w1, =0xa3033a3c
    bl assert_eq
    ldr w0, =2026
    ldr w1, =50
    ldr w2, =0
    bl mix
    ldr w1, =0x8ba33c0d
    bl assert_eq
    ldp x29, x30, [sp], #16
    ret

.section .note.GNU-stack,"",@progbits
