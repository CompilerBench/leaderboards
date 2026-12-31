// Unit tests for regex
.text
.align 2
.global test_regex
test_regex:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    ldr w0, =1
    ldr w1, =50
    ldr w2, =0
    bl regex
    ldr w1, =0x87205c18
    bl assert_eq
    ldr w0, =9
    ldr w1, =50
    ldr w2, =0
    bl regex
    ldr w1, =0x6b5d1a4e
    bl assert_eq
    ldr w0, =2026
    ldr w1, =50
    ldr w2, =0
    bl regex
    ldr w1, =0x09eb6b7f
    bl assert_eq
    ldp x29, x30, [sp], #16
    ret

.section .note.GNU-stack,"",@progbits
