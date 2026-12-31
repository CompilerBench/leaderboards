// Unit tests for csv
.text
.align 2
.global test_csv
test_csv:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    ldr w0, =1
    ldr w1, =20
    ldr w2, =0
    bl csv
    ldr w1, =0x1ab336bb
    bl assert_eq
    ldr w0, =9
    ldr w1, =20
    ldr w2, =0
    bl csv
    ldr w1, =0x0bbafe57
    bl assert_eq
    ldr w0, =2026
    ldr w1, =20
    ldr w2, =0
    bl csv
    ldr w1, =0x17b9509d
    bl assert_eq
    ldp x29, x30, [sp], #16
    ret

.section .note.GNU-stack,"",@progbits
