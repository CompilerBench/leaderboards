// Unit tests for markdown
.text
.align 2
.global test_markdown
test_markdown:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    ldr w0, =1
    ldr w1, =40
    ldr w2, =0
    bl markdown
    ldr w1, =0xadd0e289
    bl assert_eq
    ldr w0, =9
    ldr w1, =40
    ldr w2, =0
    bl markdown
    ldr w1, =0xcea4829b
    bl assert_eq
    ldr w0, =2026
    ldr w1, =40
    ldr w2, =0
    bl markdown
    ldr w1, =0x2030048c
    bl assert_eq
    ldp x29, x30, [sp], #16
    ret

.section .note.GNU-stack,"",@progbits
