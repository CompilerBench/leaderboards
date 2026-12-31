// Unit tests for parse
.text
.align 2
.global test_parse
test_parse:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    ldr w0, =1
    ldr w1, =50
    ldr w2, =2
    bl parse
    ldr w1, =0x918887bd
    bl assert_eq
    ldr w0, =9
    ldr w1, =50
    ldr w2, =2
    bl parse
    ldr w1, =0x2f8d9551
    bl assert_eq
    ldr w0, =2026
    ldr w1, =50
    ldr w2, =2
    bl parse
    ldr w1, =0x8cbe556f
    bl assert_eq
    ldp x29, x30, [sp], #16
    ret

.section .note.GNU-stack,"",@progbits
