// Unit tests for snapshots
.text
.align 2
.global test_snapshots
test_snapshots:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    ldr w0, =1
    ldr w1, =50
    ldr w2, =0
    bl snapshots
    ldr w1, =0xe171b969
    bl assert_eq
    ldr w0, =9
    ldr w1, =50
    ldr w2, =0
    bl snapshots
    ldr w1, =0x099ec980
    bl assert_eq
    ldr w0, =2026
    ldr w1, =50
    ldr w2, =0
    bl snapshots
    ldr w1, =0x1c7081bd
    bl assert_eq
    ldp x29, x30, [sp], #16
    ret

.section .note.GNU-stack,"",@progbits
