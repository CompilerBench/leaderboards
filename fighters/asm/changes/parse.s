// parse(seed, terms, rounds) -> uint32_t (change request: '/' operator with div-by-zero -> 57005)
// Parser struct (16 bytes): [0]=const char *at, [8]=uint32_t x, [12]=uint32_t failed
.text
.align 2

// static char peek(Parser *p)
.Lp_peek:
    ldr x1, [x0, #0]
1:
    ldrb w2, [x1]
    cmp w2, #' '
    b.ne 2f
    add x1, x1, #1
    b 1b
2:
    str x1, [x0, #0]
    mov w0, w2
    ret

// static uint32_t factor(Parser *p)
.Lp_factor:
    stp x29, x30, [sp, #-32]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    mov x19, x0
    bl .Lp_peek
    cmp w0, #'x'
    b.ne 1f
    ldr x1, [x19, #0]
    add x1, x1, #1
    str x1, [x19, #0]
    ldr w0, [x19, #8]
    b .Lp_fret
1:
    cmp w0, #'('
    b.ne 2f
    ldr x1, [x19, #0]
    add x1, x1, #1
    str x1, [x19, #0]
    mov x0, x19
    bl .Lp_expr
    mov w20, w0
    mov x0, x19
    bl .Lp_peek
    ldr x1, [x19, #0]
    add x1, x1, #1
    str x1, [x19, #0]
    mov w0, w20
    b .Lp_fret
2:
    mov w0, #0
    mov w3, #10
    ldr x1, [x19, #0]
3:
    ldrb w2, [x1]
    sub w4, w2, #'0'
    cmp w4, #9
    b.hi 4f
    madd w0, w0, w3, w4
    add x1, x1, #1
    b 3b
4:
    str x1, [x19, #0]
.Lp_fret:
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #32
    ret

// static uint32_t term(Parser *p)
.Lp_term:
    stp x29, x30, [sp, #-32]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    str x21, [sp, #-16]!
    mov x19, x0
    bl .Lp_factor
    mov w20, w0
1:
    mov x0, x19
    bl .Lp_peek
    mov w21, w0
    cmp w21, #'*'
    b.eq 2f
    cmp w21, #'/'
    b.ne 5f
2:
    ldr x1, [x19, #0]
    add x1, x1, #1
    str x1, [x19, #0]
    mov x0, x19
    bl .Lp_factor
    cmp w21, #'*'
    b.ne 3f
    mul w20, w20, w0
    b 1b
3:
    cbz w0, 4f
    udiv w20, w20, w0
    b 1b
4:
    mov w1, #1
    str w1, [x19, #12]
    b 1b
5:
    mov w0, w20
    ldr x21, [sp], #16
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #32
    ret

// static uint32_t expression(Parser *p)
.Lp_expr:
    stp x29, x30, [sp, #-32]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    str x21, [sp, #-16]!
    mov x19, x0
    bl .Lp_term
    mov w20, w0
1:
    mov x0, x19
    bl .Lp_peek
    mov w21, w0
    cmp w21, #'+'
    b.eq 2f
    cmp w21, #'-'
    b.ne 4f
2:
    ldr x1, [x19, #0]
    add x1, x1, #1
    str x1, [x19, #0]
    mov x0, x19
    bl .Lp_term
    cmp w21, #'+'
    b.ne 3f
    add w20, w20, w0
    b 1b
3:
    sub w20, w20, w0
    b 1b
4:
    mov w0, w20
    ldr x21, [sp], #16
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #32
    ret

.global parse
parse:
    stp x29, x30, [sp, #-64]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    stp x23, x24, [sp, #48]
    sub sp, sp, #48

    mov w19, w0
    mov w20, w1
    mov w21, w2
    str w0, [sp]

    add x0, sp, #8
    bl text_init

    mov w22, #0
    mov w23, #0
    adrp x24, .Lp_ops
    add x24, x24, :lo12:.Lp_ops
.Lp_gen:
    cmp w23, w20
    b.hs .Lp_close
    cbz w23, 1f
    mov x0, sp
    bl roll
    ubfx w1, w0, #28, #2
    ldrb w1, [x24, w1, uxtw]
    stp x1, xzr, [sp, #-16]!
    add x0, sp, #24
    mov w1, #' '
    bl text_putc
    ldp x1, xzr, [sp], #16
    add x0, sp, #8
    bl text_putc
    add x0, sp, #8
    mov w1, #' '
    bl text_putc
1:
    mov x0, sp
    bl roll
    lsr w0, w0, #30
    cbnz w0, 2f
    cmp w22, #8
    b.hs 2f
    add x0, sp, #8
    mov w1, #'('
    bl text_putc
    add w22, w22, #1
2:
    mov x0, sp
    bl roll
    lsr w1, w0, #28
    cbz w1, 3f
    ubfx w1, w0, #8, #16
    add x0, sp, #8
    bl text_putu
    b 4f
3:
    add x0, sp, #8
    mov w1, #'x'
    bl text_putc
4:
    mov x0, sp
    bl roll
    lsr w0, w0, #30
    cbnz w0, 5f
    cbz w22, 5f
    add x0, sp, #8
    mov w1, #')'
    bl text_putc
    sub w22, w22, #1
5:
    add w23, w23, #1
    b .Lp_gen

.Lp_close:
    cbz w22, .Lp_eval
    sub w22, w22, #1
    add x0, sp, #8
    mov w1, #')'
    bl text_putc
    b .Lp_close

.Lp_eval:
    mov w22, #0
    mov w23, #0
.Lp_rnd:
    cmp w23, w21
    b.hs .Lp_done
    ldr x0, [sp, #8]
    add w1, w19, w23
    str x0, [sp, #32]
    str w1, [sp, #40]
    str wzr, [sp, #44]
    add x0, sp, #32
    bl .Lp_expr
    ldr w2, [sp, #44]
    ldr w3, =57005
    cmp w2, #0
    csel w0, w3, w0, ne
    mov w1, #33
    madd w22, w22, w1, w0
    add w23, w23, #1
    b .Lp_rnd

.Lp_done:
    ldr x0, [sp, #8]
    bl free
    mov w0, w22

    add sp, sp, #48
    ldp x23, x24, [sp, #48]
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #64
    ret

.section .rodata
.Lp_ops: .ascii "+-*/"

.section .note.GNU-stack,"",@progbits
