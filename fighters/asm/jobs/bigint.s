// bigint(dice, n, rounds) -> uint32_t
.text
.align 2

// static void product(mpz_ptr out, uint32_t *dice, uint32_t n)
.Lbi_prod:
    stp x29, x30, [sp, #-48]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    str x21, [sp, #32]
    mov x19, x0                 // out
    mov x20, x1                 // dice
    mov w21, w2                 // n

    mov x0, x19
    mov x1, #1
    bl __gmpz_set_ui
.Lbp_lp:
    cbz w21, .Lbp_done
    sub w21, w21, #1
    mov x0, x20
    bl roll
    orr w2, w0, #1              // uxtw into x2
    mov x0, x19
    mov x1, x19
    bl __gmpz_mul_ui
    b .Lbp_lp
.Lbp_done:
    ldr x21, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #48
    ret

.global bigint
bigint:
    stp x29, x30, [sp, #-64]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    str x23, [sp, #48]
    // [sp,#0]=dice(4B), [sp,#16..47]=mpz_t a, [sp,#48..79]=mpz_t b
    sub sp, sp, #80

    str w0, [sp]
    mov w19, w1                 // n
    mov w20, w2                 // rounds
    mov w21, #0                 // total

    add x0, sp, #16
    bl __gmpz_init
    add x0, sp, #48
    bl __gmpz_init

.Lbi_rnd:
    cbz w20, .Lbi_end
    sub w20, w20, #1

    add x0, sp, #16
    mov x1, sp
    mov w2, w19
    bl .Lbi_prod

    add x0, sp, #48
    mov x1, sp
    mov w2, w19
    bl .Lbi_prod

    add x0, sp, #48
    add x1, sp, #48
    mov x2, #1
    bl __gmpz_add_ui

    add x0, sp, #16
    add x1, sp, #16
    add x2, sp, #48
    bl __gmpz_mul

    mov x0, #0
    mov w1, #10
    add x2, sp, #16
    bl __gmpz_get_str
    mov x22, x0                 // text
    bl strlen
    mov x1, x0
    mov x0, x22
    bl fnv
    mov w2, #31
    madd w21, w21, w2, w0
    mov x0, x22
    bl free
    b .Lbi_rnd

.Lbi_end:
    add x0, sp, #16
    bl __gmpz_clear
    add x0, sp, #48
    bl __gmpz_clear
    mov w0, w21

    add sp, sp, #80
    ldr x23, [sp, #48]
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #64
    ret

.section .note.GNU-stack,"",@progbits
