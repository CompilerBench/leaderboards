// digest(dice, n, rounds) -> uint32_t
.text
.align 2
.global digest

digest:
    stp x29, x30, [sp, #-48]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    sub sp, sp, #48             // [sp,#0]=dice(4B), [sp,#16..47]=hash[32]

    str w0, [sp]
    mov w19, w1                 // n
    mov w20, w2                 // rounds

    add x0, x19, #1
    bl need
    mov x21, x0                 // data

    mov w22, #0
.Ldg_gen:
    cmp w22, w19
    b.hs .Ldg_hash
    mov x0, sp
    bl roll
    lsr w0, w0, #24
    strb w0, [x21, w22, uxtw]
    add w22, w22, #1
    b .Ldg_gen

.Ldg_hash:
    mov x0, x21
    mov w1, w19
    add x2, sp, #16
    bl SHA256

.Ldg_rnd:
    cbz w20, .Ldg_done
    sub w20, w20, #1
    add x0, sp, #16
    mov x1, #32
    add x2, sp, #16
    bl SHA256
    b .Ldg_rnd

.Ldg_done:
    mov x0, x21
    bl free
    ldr w0, [sp, #16]
    rev w0, w0

    add sp, sp, #48
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #48
    ret

.section .note.GNU-stack,"",@progbits
