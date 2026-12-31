// markdown(seed, blocks, unused) -> uint32_t (change request: kind 5 table rows)
.text
.align 2

// static void phrase(Text *out, uint32_t *dice)
.Lmd_phrase:
    stp x29, x30, [sp, #-48]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    sub sp, sp, #16

    mov x19, x0
    mov x20, x1
    mov x0, x20
    bl roll
    lsr w0, w0, #29
    add w21, w0, #3
.Lmp_lp:
    cbz w21, .Lmp_done
    mov x0, x20
    bl roll
    lsr w22, w0, #28
    cmp w22, #2
    b.eq .Lmp_lt
    cmp w22, #3
    b.eq .Lmp_amp

    mov x0, x20
    mov x1, sp
    bl word
    cmp w22, #0
    b.eq .Lmp_bold
    cmp w22, #1
    b.eq .Lmp_code
    mov x0, x19
    mov x1, sp
    bl text_puts
    b .Lmp_sep
.Lmp_bold:
    mov x0, x19
    adrp x1, .Lmd_ss
    add x1, x1, :lo12:.Lmd_ss
    bl text_puts
    mov x0, x19
    mov x1, sp
    bl text_puts
    mov x0, x19
    adrp x1, .Lmd_ss
    add x1, x1, :lo12:.Lmd_ss
    bl text_puts
    b .Lmp_sep
.Lmp_code:
    mov x0, x19
    mov w1, #'`'
    bl text_putc
    mov x0, x19
    mov x1, sp
    bl text_puts
    mov x0, x19
    mov w1, #'`'
    bl text_putc
    b .Lmp_sep
.Lmp_lt:
    mov x0, x19
    mov w1, #'<'
    bl text_putc
    b .Lmp_sep
.Lmp_amp:
    mov x0, x19
    mov w1, #'&'
    bl text_putc
.Lmp_sep:
    sub w21, w21, #1
    cbz w21, .Lmp_done
    mov x0, x19
    mov w1, #' '
    bl text_putc
    b .Lmp_lp
.Lmp_done:
    add sp, sp, #16
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #48
    ret

// static void inside(Text *out, const char *at, const char *end)
.Lmd_inside:
    stp x29, x30, [sp, #-64]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    str x23, [sp, #48]
    mov x19, x0
    mov x20, x1
    mov x21, x2
    mov w22, #0
    mov w23, #0
.Lmi_lp:
    cmp x20, x21
    b.hs .Lmi_done
    ldrb w0, [x20]
    cmp w0, #'*'
    b.ne 1f
    ldrb w1, [x20, #1]
    cmp w1, #'*'
    b.ne 1f
    eor w22, w22, #1
    mov x0, x19
    adrp x1, .Lmd_b_o
    add x1, x1, :lo12:.Lmd_b_o
    adrp x2, .Lmd_b_c
    add x2, x2, :lo12:.Lmd_b_c
    cmp w22, #0
    csel x1, x1, x2, ne
    bl text_puts
    add x20, x20, #2
    b .Lmi_lp
1:
    cmp w0, #'`'
    b.ne 2f
    eor w23, w23, #1
    mov x0, x19
    adrp x1, .Lmd_c_o
    add x1, x1, :lo12:.Lmd_c_o
    adrp x2, .Lmd_c_c
    add x2, x2, :lo12:.Lmd_c_c
    cmp w23, #0
    csel x1, x1, x2, ne
    bl text_puts
    add x20, x20, #1
    b .Lmi_lp
2:
    cmp w0, #'<'
    b.ne 3f
    mov x0, x19
    adrp x1, .Lmd_lt
    add x1, x1, :lo12:.Lmd_lt
    bl text_puts
    add x20, x20, #1
    b .Lmi_lp
3:
    cmp w0, #'&'
    b.ne 4f
    mov x0, x19
    adrp x1, .Lmd_amp
    add x1, x1, :lo12:.Lmd_amp
    bl text_puts
    add x20, x20, #1
    b .Lmi_lp
4:
    mov w1, w0
    mov x0, x19
    bl text_putc
    add x20, x20, #1
    b .Lmi_lp
.Lmi_done:
    ldr x23, [sp, #48]
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #64
    ret

// static void row(Text *out, const char *at, const char *end)
.Lmd_row:
    stp x29, x30, [sp, #-48]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    mov x19, x0                 // out
    mov x20, x1                 // at
    mov x21, x2                 // end
    adrp x1, .Lmd_tr_o
    add x1, x1, :lo12:.Lmd_tr_o
    bl text_puts
.Lmr_lp:
    cmp x20, x21
    b.hs .Lmr_end
    mov x0, x20
    adrp x1, .Lmd_bar_e
    add x1, x1, :lo12:.Lmd_bar_e
    bl strstr
    mov x22, x0                 // stop
    mov x0, x19
    adrp x1, .Lmd_td_o
    add x1, x1, :lo12:.Lmd_td_o
    bl text_puts
    mov x0, x19
    mov x1, x20
    mov x2, x22
    bl .Lmd_inside
    mov x0, x19
    adrp x1, .Lmd_td_c
    add x1, x1, :lo12:.Lmd_td_c
    bl text_puts
    add x20, x22, #3
    b .Lmr_lp
.Lmr_end:
    mov x0, x19
    adrp x1, .Lmd_tr_c
    add x1, x1, :lo12:.Lmd_tr_c
    bl text_puts
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #48
    ret

.global markdown
markdown:
    stp x29, x30, [sp, #-64]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    stp x23, x24, [sp, #48]
    sub sp, sp, #64

    str w0, [sp]
    mov w19, w1

    add x0, sp, #8
    bl text_init

    mov w20, #0
.Lmd_doc:
    cmp w20, w19
    b.hs .Lmd_rend
    mov x0, sp
    bl roll
    lsr w21, w0, #29            // kind
    cbnz w21, 1f
    mov x0, sp
    bl roll
    lsr w0, w0, #30
    mov w1, #3
    udiv w2, w0, w1
    msub w0, w2, w1, w0
    add w22, w0, #1
    add x0, sp, #8
    adrp x1, .Lmd_hhh
    add x1, x1, :lo12:.Lmd_hhh
    mov w2, w22
    bl text_put
    add x0, sp, #8
    mov w1, #' '
    bl text_putc
    b 2f
1:
    cmp w21, #4
    b.hs 2f
    add x0, sp, #8
    adrp x1, .Lmd_dash
    add x1, x1, :lo12:.Lmd_dash
    mov x2, #2
    bl text_put
2:
    cmp w21, #5
    b.ne 4f
    add x0, sp, #8
    adrp x1, .Lmd_bar_s
    add x1, x1, :lo12:.Lmd_bar_s
    mov x2, #2
    bl text_put
    mov x0, sp
    bl roll
    lsr w0, w0, #31
    add w22, w0, #2             // cells = 2 + (roll >> 31)
5:
    add x0, sp, #8
    mov x1, sp
    bl .Lmd_phrase
    sub w22, w22, #1
    add x0, sp, #8
    adrp x1, .Lmd_bar_m
    add x1, x1, :lo12:.Lmd_bar_m
    mov x2, #3
    mov x3, #2
    cmp w22, #0
    csel x2, x2, x3, ne
    bl text_put
    cbnz w22, 5b
    b 3f
4:
    cmp w21, #4
    b.eq 3f
    add x0, sp, #8
    mov x1, sp
    bl .Lmd_phrase
3:
    add x0, sp, #8
    mov w1, #'\n'
    bl text_putc
    add w20, w20, #1
    b .Lmd_doc

.Lmd_rend:
    add x0, sp, #32
    bl text_init
    ldr x19, [sp, #8]           // line
    mov w20, #0                 // open: 0=none, 1=ul, 2=table

.Lmd_line:
    mov x0, x19
    mov w1, #'\n'
    bl strchr
    cbz x0, .Lmd_rend_end
    mov x21, x0                 // end

    mov w22, #0                 // around
    ldrb w0, [x19]
    ldrb w1, [x19, #1]
    cmp w1, #' '
    b.ne .Lmd_wrap
    cmp w0, #'-'
    b.ne 6f
    mov w22, #1                 // ul
    b .Lmd_wrap
6:
    cmp w0, #'|'
    b.ne .Lmd_wrap
    mov w22, #2                 // table

.Lmd_wrap:
    cmp w22, w20
    b.eq .Lmd_body
    cbz w20, 7f
    add x0, sp, #32
    adrp x1, .Lmd_ul_c
    add x1, x1, :lo12:.Lmd_ul_c
    adrp x2, .Lmd_tb_c
    add x2, x2, :lo12:.Lmd_tb_c
    cmp w20, #1
    csel x1, x1, x2, eq
    bl text_puts
7:
    cbz w22, 8f
    add x0, sp, #32
    adrp x1, .Lmd_ul_o
    add x1, x1, :lo12:.Lmd_ul_o
    adrp x2, .Lmd_tb_o
    add x2, x2, :lo12:.Lmd_tb_o
    cmp w22, #1
    csel x1, x1, x2, eq
    bl text_puts
8:
    mov w20, w22

.Lmd_body:
    cmp w22, #2
    b.ne .Lmd_item
    add x0, sp, #32
    add x1, x19, #2
    mov x2, x21
    bl .Lmd_row
    b .Lmd_next

.Lmd_item:
    cmp w22, #1
    b.ne .Lmd_hdr
    add x0, sp, #32
    adrp x1, .Lmd_li_o
    add x1, x1, :lo12:.Lmd_li_o
    bl text_puts
    add x0, sp, #32
    add x1, x19, #2
    mov x2, x21
    bl .Lmd_inside
    add x0, sp, #32
    adrp x1, .Lmd_li_c
    add x1, x1, :lo12:.Lmd_li_c
    bl text_puts
    b .Lmd_next

.Lmd_hdr:
    ldrb w0, [x19]
    cmp w0, #'#'
    b.ne .Lmd_para
    mov x0, x19
    adrp x1, .Lmd_h1
    add x1, x1, :lo12:.Lmd_h1
    bl strspn
    mov w23, w0
    add x0, sp, #32
    adrp x1, .Lmd_ho
    add x1, x1, :lo12:.Lmd_ho
    bl text_puts
    add x0, sp, #32
    add w1, w23, #'0'
    bl text_putc
    add x0, sp, #32
    mov w1, #'>'
    bl text_putc
    add x0, sp, #32
    add x1, x19, w23, uxtw
    add x1, x1, #1
    mov x2, x21
    bl .Lmd_inside
    add x0, sp, #32
    adrp x1, .Lmd_hc
    add x1, x1, :lo12:.Lmd_hc
    bl text_puts
    add x0, sp, #32
    add w1, w23, #'0'
    bl text_putc
    add x0, sp, #32
    adrp x1, .Lmd_gn
    add x1, x1, :lo12:.Lmd_gn
    bl text_puts
    b .Lmd_next

.Lmd_para:
    cmp x19, x21
    b.hs .Lmd_next
    add x0, sp, #32
    adrp x1, .Lmd_p_o
    add x1, x1, :lo12:.Lmd_p_o
    bl text_puts
    add x0, sp, #32
    mov x1, x19
    mov x2, x21
    bl .Lmd_inside
    add x0, sp, #32
    adrp x1, .Lmd_p_c
    add x1, x1, :lo12:.Lmd_p_c
    bl text_puts

.Lmd_next:
    add x19, x21, #1
    b .Lmd_line

.Lmd_rend_end:
    cbz w20, .Lmd_hash
    add x0, sp, #32
    adrp x1, .Lmd_ul_c
    add x1, x1, :lo12:.Lmd_ul_c
    adrp x2, .Lmd_tb_c
    add x2, x2, :lo12:.Lmd_tb_c
    cmp w20, #1
    csel x1, x1, x2, eq
    bl text_puts

.Lmd_hash:
    ldr x0, [sp, #32]
    ldr x1, [sp, #40]
    bl fnv
    mov w19, w0
    ldr x0, [sp, #8]
    bl free
    ldr x0, [sp, #32]
    bl free
    mov w0, w19

    add sp, sp, #64
    ldp x23, x24, [sp, #48]
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #64
    ret

.section .rodata
.Lmd_ss:    .asciz "**"
.Lmd_hhh:   .asciz "###"
.Lmd_h1:    .asciz "#"
.Lmd_dash:  .asciz "- "
.Lmd_bar_s: .asciz "| "
.Lmd_bar_m: .asciz " | "
.Lmd_bar_e: .asciz " |"
.Lmd_b_o:   .asciz "<b>"
.Lmd_b_c:   .asciz "</b>"
.Lmd_c_o:   .asciz "<code>"
.Lmd_c_c:   .asciz "</code>"
.Lmd_lt:    .asciz "&lt;"
.Lmd_amp:   .asciz "&amp;"
.Lmd_ul_o:  .asciz "<ul>\n"
.Lmd_ul_c:  .asciz "</ul>\n"
.Lmd_tb_o:  .asciz "<table>\n"
.Lmd_tb_c:  .asciz "</table>\n"
.Lmd_tr_o:  .asciz "<tr>"
.Lmd_tr_c:  .asciz "</tr>\n"
.Lmd_td_o:  .asciz "<td>"
.Lmd_td_c:  .asciz "</td>"
.Lmd_li_o:  .asciz "<li>"
.Lmd_li_c:  .asciz "</li>\n"
.Lmd_ho:    .asciz "<h"
.Lmd_hc:    .asciz "</h"
.Lmd_gn:    .asciz ">\n"
.Lmd_p_o:   .asciz "<p>"
.Lmd_p_c:   .asciz "</p>\n"

.section .note.GNU-stack,"",@progbits
