// Unit tests for route
.text
.align 2
.global test_route
test_route:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    ldr w0, =1
    ldr w1, =50
    ldr w2, =0
    bl route
    ldr w1, =0x0121baa8
    bl assert_eq
    ldr w0, =9
    ldr w1, =50
    ldr w2, =0
    bl route
    ldr w1, =0x40d3c8e8
    bl assert_eq
    ldr w0, =2026
    ldr w1, =50
    ldr w2, =0
    bl route
    ldr w1, =0x5f766293
    bl assert_eq
    ldp x29, x30, [sp], #16
    ret

.section .note.GNU-stack,"",@progbits
