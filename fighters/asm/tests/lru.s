// Unit tests for lru
.text
.align 2
.global test_lru
test_lru:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    ldr w0, =1
    ldr w1, =10
    ldr w2, =200
    bl lru
    ldr w1, =0xf352ff62
    bl assert_eq
    ldr w0, =9
    ldr w1, =10
    ldr w2, =200
    bl lru
    ldr w1, =0x8b90ff8e
    bl assert_eq
    ldr w0, =2026
    ldr w1, =10
    ldr w2, =200
    bl lru
    ldr w1, =0x72c6d165
    bl assert_eq
    ldp x29, x30, [sp], #16
    ret

.section .note.GNU-stack,"",@progbits
