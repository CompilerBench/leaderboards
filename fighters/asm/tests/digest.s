// Unit tests for digest
.text
.align 2
.global test_digest
test_digest:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    ldr w0, =1
    ldr w1, =100
    ldr w2, =3
    bl digest
    ldr w1, =0x096af1d8
    bl assert_eq
    ldr w0, =9
    ldr w1, =100
    ldr w2, =3
    bl digest
    ldr w1, =0x26031f4c
    bl assert_eq
    ldr w0, =2026
    ldr w1, =100
    ldr w2, =3
    bl digest
    ldr w1, =0xe3742221
    bl assert_eq
    ldp x29, x30, [sp], #16
    ret

.section .note.GNU-stack,"",@progbits
