// regex(seed, n, unused) -> uint32_t
.text
.align 2
.global regex

regex:
    stp x29, x30, [sp, #-64]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    stp x23, x24, [sp, #48]
    // [sp,#0]=dice(4B), [sp,#8]=word[8], [sp,#16..39]=Text, [sp,#40..47]=regmatch_t(rm_so, rm_eo), [sp,#48..175]=regex_t(128B)
    sub sp, sp, #176

    str w0, [sp]
    mov w19, w1                 // n
    add x0, sp, #16
    bl text_init

    adrp x23, .Lrx_ends
    add x23, x23, :lo12:.Lrx_ends
    mov w20, #0                 // i
.Lrx_gen:
    cmp w20, w19
    b.hs .Lrx_comp
    mov x0, sp
    bl roll
    lsr w21, w0, #30            // kind
    mov x0, sp
    add x1, sp, #8
    bl word
    cbz w20, 1f
    add x0, sp, #16
    mov w1, #' '
    bl text_putc
1:
    add x0, sp, #16
    add x1, sp, #8
    bl text_puts

    cmp w21, #0
    b.eq 2f
    cmp w21, #2
    b.ne 3f
2:
    mov x0, sp
    bl roll
    ubfx w1, w0, #20, #8
    add x0, sp, #16
    bl text_putu
3:
    cmp w21, #3
    b.eq .Lrx_gnext

    mov x0, sp
    add x1, sp, #8
    bl word
    add x0, sp, #16
    mov w1, #'@'
    bl text_putc
    add x0, sp, #16
    add x1, sp, #8
    bl text_puts
    add x0, sp, #16
    mov w1, #'.'
    bl text_putc
    cmp w21, #2
    b.ne 4f
    adrp x1, .Lrx_xyz
    add x1, x1, :lo12:.Lrx_xyz
    b 5f
4:
    mov x0, sp
    bl roll
    mov w1, #3
    udiv w2, w0, w1
    msub w0, w2, w1, w0
    ldr x1, [x23, x0, lsl #3]
5:
    add x0, sp, #16
    bl text_puts

.Lrx_gnext:
    add w20, w20, #1
    b .Lrx_gen

.Lrx_comp:
    add x0, sp, #48             // &pattern
    adrp x1, .Lrx_pat
    add x1, x1, :lo12:.Lrx_pat
    mov w2, #1                  // REG_EXTENDED
    bl regcomp
    mov w22, #0                 // total
    cbnz w0, .Lrx_free_text

    ldr w24, [sp, #24]          // text.len
    str wzr, [sp, #40]          // rm_so = 0
    str w24, [sp, #44]          // rm_eo = text.len
.Lrx_exec:
    add x0, sp, #48
    ldr x1, [sp, #16]           // text.at
    mov x2, #1
    add x3, sp, #40             // &match
    mov w4, #4                  // REG_STARTEND
    bl regexec
    cbnz w0, .Lrx_done
    ldr w1, [sp, #44]           // rm_eo
    mov w2, #31
    madd w22, w22, w2, w1
    str w1, [sp, #40]           // rm_so = rm_eo
    str w24, [sp, #44]          // rm_eo = text.len
    b .Lrx_exec

.Lrx_done:
    add x0, sp, #48
    bl regfree
.Lrx_free_text:
    ldr x0, [sp, #16]
    bl free
    mov w0, w22

    add sp, sp, #176
    ldp x23, x24, [sp, #48]
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #64
    ret

.section .rodata
.Lrx_pat: .asciz "[a-z]+[0-9]+@[a-z]+\\.(com|org|net)"
.Lrx_com: .asciz "com"
.Lrx_org: .asciz "org"
.Lrx_net: .asciz "net"
.Lrx_xyz: .asciz "xyz"

.section .data.rel.ro,"aw",@progbits
.align 3
.Lrx_ends:
    .quad .Lrx_com, .Lrx_org, .Lrx_net

.section .note.GNU-stack,"",@progbits
