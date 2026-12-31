// Unit tests for trees
.text
.align 2
.global test_trees
test_trees:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    ldr w0, =1
    ldr w1, =4
    ldr w2, =2
    bl trees
    ldr w1, =0x1675ebf7
    bl assert_eq
    ldr w0, =9
    ldr w1, =4
    ldr w2, =2
    bl trees
    ldr w1, =0x176ad8af
    bl assert_eq
    ldr w0, =2026
    ldr w1, =4
    ldr w2, =2
    bl trees
    ldr w1, =0xa72148fc
    bl assert_eq
    ldp x29, x30, [sp], #16
    ret

.section .note.GNU-stack,"",@progbits
