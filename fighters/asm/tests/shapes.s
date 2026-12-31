// Unit tests for shapes
.text
.align 2
.global test_shapes
test_shapes:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    ldr w0, =1
    ldr w1, =2000
    ldr w2, =0
    bl shapes
    ldr w1, =0xe1c9c808
    bl assert_eq
    ldr w0, =9
    ldr w1, =2000
    ldr w2, =0
    bl shapes
    ldr w1, =0xf7de4a34
    bl assert_eq
    ldr w0, =2026
    ldr w1, =2000
    ldr w2, =0
    bl shapes
    ldr w1, =0x76c67dff
    bl assert_eq
    ldp x29, x30, [sp], #16
    ret

.section .note.GNU-stack,"",@progbits
