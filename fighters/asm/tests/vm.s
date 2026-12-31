// Unit tests for vm
.text
.align 2
.global test_vm
test_vm:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    ldr w0, =1
    ldr w1, =50
    ldr w2, =0
    bl vm
    ldr w1, =0xdda98940
    bl assert_eq
    ldr w0, =9
    ldr w1, =50
    ldr w2, =0
    bl vm
    ldr w1, =0x7d1037e7
    bl assert_eq
    ldr w0, =2026
    ldr w1, =50
    ldr w2, =0
    bl vm
    ldr w1, =0x65ab6881
    bl assert_eq
    ldp x29, x30, [sp], #16
    ret

.section .note.GNU-stack,"",@progbits
