// csv(seed, n, unused) -> uint32_t (change request: n/a amounts excluded, row numbers folded after cities)
.text
.align 2

// static void cell(Text *out, const char *text, int end)
.Lcsv_cell:
    stp x29, x30, [sp, #-48]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    str x21, [sp, #32]
    mov x19, x0
    mov x20, x1
    mov w21, w2

    mov x0, x20
    adrp x1, .Lcsv_qchars
    add x1, x1, :lo12:.Lcsv_qchars
    bl strpbrk
    cbz x0, .Lcc_plain

    mov x0, x19
    mov w1, #'"'
    bl text_putc
.Lcc_qlp:
    ldrb w1, [x20], #1
    cbz w1, .Lcc_qend
    cmp w1, #'"'
    b.ne 1f
    mov x0, x19
    bl text_putc
    mov w1, #'"'
1:
    mov x0, x19
    bl text_putc
    b .Lcc_qlp
.Lcc_qend:
    mov x0, x19
    mov w1, #'"'
    bl text_putc
    b .Lcc_sep

.Lcc_plain:
    mov x0, x19
    mov x1, x20
    bl text_puts
.Lcc_sep:
    mov x0, x19
    mov w1, w21
    bl text_putc

    ldr x21, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #48
    ret

// static void read_cell(const char **at, Text *out)
.Lcsv_read:
    stp x29, x30, [sp, #-48]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    str x21, [sp, #32]
    mov x19, x0
    mov x20, x1

    str xzr, [x20, #8]
    ldr x0, [x20]
    strb wzr, [x0]

    ldr x21, [x19]
    ldrb w0, [x21]
    cmp w0, #'"'
    b.ne .Lcr_plain
    add x21, x21, #1
.Lcr_qlp:
    ldrb w0, [x21]
    cmp w0, #'"'
    b.ne 1f
    ldrb w1, [x21, #1]
    cmp w1, #'"'
    b.ne .Lcr_qend
    add x21, x21, #1
1:
    mov x0, x20
    ldrb w1, [x21], #1
    bl text_putc
    b .Lcr_qlp
.Lcr_qend:
    add x21, x21, #2
    str x21, [x19]
    b .Lcr_done

.Lcr_plain:
    mov x0, x21
    adrp x1, .Lcsv_delim
    add x1, x1, :lo12:.Lcsv_delim
    bl strcspn
    mov x2, x0
    mov x1, x21
    mov x0, x20
    add x21, x21, x2
    add x21, x21, #1
    str x21, [x19]
    bl text_put

.Lcr_done:
    ldr x21, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #48
    ret

.global csv
csv:
    stp x29, x30, [sp, #-80]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    stp x23, x24, [sp, #48]
    stp x25, x26, [sp, #64]
    // [sp,#0]=dice(4B), [sp,#8]=at(8B), [sp,#16..31]=sums[4], [sp,#32..39]=word[8], [sp,#40..63]=note[24]
    // [sp,#64..87]=text, [sp,#88..111]=city, [sp,#112..135]=note_t, [sp,#136..159]=amount, [sp,#160]=end(8B), [sp,#168]=bad*(8B)
    sub sp, sp, #176

    str w0, [sp]
    mov w19, w1                 // n
    mov w25, w1                 // save n for bad alloc
    stp xzr, xzr, [sp, #16]

    add x0, sp, #64
    bl text_init
    add x0, sp, #64
    adrp x1, .Lcsv_hdr
    add x1, x1, :lo12:.Lcsv_hdr
    mov x2, #17
    bl text_put

    adrp x20, .Lcsv_cities
    add x20, x20, :lo12:.Lcsv_cities
.Lcsv_gen:
    cbz w19, .Lcsv_parse
    sub w19, w19, #1

    mov x0, sp
    bl roll
    lsr w0, w0, #30
    ldr x21, [x20, x0, lsl #3]

    mov x0, sp
    bl roll
    lsr w22, w0, #31

    mov x0, sp
    add x1, sp, #40
    bl word
    mov x23, x0
    cbz w22, 1f
    mov x0, sp
    add x1, sp, #32
    bl word
    add x0, sp, #40
    add x0, x0, x23
    mov x1, #24
    sub x1, x1, x23
    adrp x2, .Lcsv_qfmt
    add x2, x2, :lo12:.Lcsv_qfmt
    add x3, sp, #32
    bl snprintf
1:
    add x0, sp, #64
    mov x1, x21
    mov w2, #','
    bl .Lcsv_cell

    add x0, sp, #64
    add x1, sp, #40
    mov w2, #','
    bl .Lcsv_cell

    mov x0, sp
    bl roll
    lsr w24, w0, #20            // amount
    mov x0, sp
    bl roll
    lsr w0, w0, #29
    cbz w0, .Lcsv_na
    add x0, sp, #64
    mov w1, w24
    bl text_putu
    add x0, sp, #64
    mov w1, #'\n'
    bl text_putc
    b .Lcsv_gen
.Lcsv_na:
    add x0, sp, #64
    adrp x1, .Lcsv_nas
    add x1, x1, :lo12:.Lcsv_nas
    bl text_puts
    b .Lcsv_gen

.Lcsv_parse:
    add x0, x25, #1
    lsl x0, x0, #2
    bl need
    str x0, [sp, #168]          // bad

    add x0, sp, #88
    bl text_init
    add x0, sp, #112
    bl text_init
    add x0, sp, #136
    bl text_init

    ldr x0, [sp, #64]
    mov w1, #'\n'
    bl strchr
    add x0, x0, #1
    str x0, [sp, #8]

    mov w25, #0                 // number = 0
    mov w26, #0                 // faults = 0

.Lcsv_row:
    ldr x0, [sp, #8]
    ldrb w0, [x0]
    cbz w0, .Lcsv_fold

    add x0, sp, #8
    add x1, sp, #88
    bl .Lcsv_read
    add x0, sp, #8
    add x1, sp, #112
    bl .Lcsv_read
    add x0, sp, #8
    add x1, sp, #136
    bl .Lcsv_read

    add w25, w25, #1            // number++
    ldr x0, [sp, #136]          // amount.at
    add x1, sp, #160            // &end
    mov w2, #10
    bl strtoul
    mov w24, w0                 // value
    ldr x1, [sp, #160]          // end
    ldr x2, [sp, #136]
    cmp x1, x2
    b.eq .Lcsv_bad
    ldrb w3, [x1]
    cbnz w3, .Lcsv_bad

    mov w21, #0
.Lcsv_ci:
    ldr x0, [sp, #88]
    ldr x1, [x20, x21, lsl #3]
    bl strcmp
    cbnz w0, .Lcsv_cn
    ldr x1, [sp, #120]          // note.len
    add w0, w24, w1
    add x2, sp, #16
    ldr w3, [x2, x21, lsl #2]
    add w3, w3, w0
    str w3, [x2, x21, lsl #2]
.Lcsv_cn:
    add w21, w21, #1
    cmp w21, #4
    b.lt .Lcsv_ci
    b .Lcsv_row

.Lcsv_bad:
    ldr x1, [sp, #168]
    str w25, [x1, x26, lsl #2]
    add w26, w26, #1
    b .Lcsv_row

.Lcsv_fold:
    mov w19, #0
    mov w2, #31
    add x3, sp, #16
    mov w1, #0
2:
    ldr w4, [x3, x1, lsl #2]
    madd w19, w19, w2, w4
    add w1, w1, #1
    cmp w1, #4
    b.lt 2b

    ldr x3, [sp, #168]
    mov w1, #0
3:
    cmp w1, w26
    b.hs 4f
    ldr w4, [x3, x1, lsl #2]
    madd w19, w19, w2, w4
    add w1, w1, #1
    b 3b
4:
    ldr x0, [sp, #168]
    bl free
    ldr x0, [sp, #64]
    bl free
    ldr x0, [sp, #88]
    bl free
    ldr x0, [sp, #112]
    bl free
    ldr x0, [sp, #136]
    bl free
    mov w0, w19

    add sp, sp, #176
    ldp x25, x26, [sp, #64]
    ldp x23, x24, [sp, #48]
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #80
    ret

.section .rodata
.Lcsv_hdr:    .ascii "city,note,amount\n"
.Lcsv_qchars: .asciz "\",\n"
.Lcsv_delim:  .asciz ",\n"
.Lcsv_qfmt:   .asciz ", \"%s\""
.Lcsv_nas:    .asciz "n/a\n"
.Lc_cairo:    .asciz "cairo"
.Lc_lima:     .asciz "lima"
.Lc_oslo:     .asciz "oslo"
.Lc_tokyo:    .asciz "tokyo"

.section .data.rel.ro,"aw",@progbits
.align 3
.Lcsv_cities:
    .quad .Lc_cairo, .Lc_lima, .Lc_oslo, .Lc_tokyo

.section .note.GNU-stack,"",@progbits
