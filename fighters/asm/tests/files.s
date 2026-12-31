// Unit tests for files
.text
.align 2
.global test_files
test_files:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    ldr w0, =1
    ldr w1, =20
    ldr w2, =0
    bl files
    ldr w1, =0x8540c784
    bl assert_eq
    ldr w0, =9
    ldr w1, =20
    ldr w2, =0
    bl files
    ldr w1, =0x49280aa7
    bl assert_eq
    ldr w0, =2026
    ldr w1, =20
    ldr w2, =0
    bl files
    ldr w1, =0xf8275eee
    bl assert_eq
    ldp x29, x30, [sp], #16
    ret

.section .note.GNU-stack,"",@progbits
