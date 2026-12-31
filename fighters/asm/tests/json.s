// Unit tests for json
.text
.align 2
.global test_json
test_json:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    ldr w0, =1
    ldr w1, =20
    ldr w2, =0
    bl json
    ldr w1, =0xf791ede3
    bl assert_eq
    ldr w0, =9
    ldr w1, =20
    ldr w2, =0
    bl json
    ldr w1, =0x3b2fa895
    bl assert_eq
    ldr w0, =2026
    ldr w1, =20
    ldr w2, =0
    bl json
    ldr w1, =0x23ed4cba
    bl assert_eq
    ldp x29, x30, [sp], #16
    ret

.section .note.GNU-stack,"",@progbits
