// Unit tests for nbody
.text
.align 2
.global test_nbody
test_nbody:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    ldr w0, =1
    ldr w1, =10
    ldr w2, =0
    bl nbody
    ldr w1, =0x00347cb1
    bl assert_near
    ldr w0, =9
    ldr w1, =10
    ldr w2, =0
    bl nbody
    ldr w1, =0x0034cda5
    bl assert_near
    ldr w0, =2026
    ldr w1, =10
    ldr w2, =0
    bl nbody
    ldr w1, =0x0037d10c
    bl assert_near
    ldp x29, x30, [sp], #16
    ret

.section .note.GNU-stack,"",@progbits
