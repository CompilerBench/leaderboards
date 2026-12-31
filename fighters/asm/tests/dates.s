// Unit tests for dates
.text
.align 2
.global test_dates
test_dates:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    ldr w0, =1
    ldr w1, =20
    ldr w2, =0
    bl dates
    ldr w1, =0xcf77366d
    bl assert_eq
    ldr w0, =9
    ldr w1, =20
    ldr w2, =0
    bl dates
    ldr w1, =0x10e41e19
    bl assert_eq
    ldr w0, =2026
    ldr w1, =20
    ldr w2, =0
    bl dates
    ldr w1, =0x02a64521
    bl assert_eq
    ldp x29, x30, [sp], #16
    ret

.section .note.GNU-stack,"",@progbits
