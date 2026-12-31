// Shared helpers: roll, word, fnv, checked allocation (with guard pages in DEV), and Text buffer.
.text
.align 2

// uint32_t roll(uint32_t *dice)
.global roll
roll:
    ldr w1, [x0]
    ldr w2, =1664525
    ldr w3, =1013904223
    madd w1, w1, w2, w3
    str w1, [x0]
    mov w0, w1
    ret

// size_t word(uint32_t *dice, char *out)
.global word
word:
    stp x29, x30, [sp, #-48]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    mov x19, x0                 // dice
    mov x20, x1                 // out
    bl roll
    lsr w0, w0, #30
    add w21, w0, #3             // len = 3 + (roll >> 30)
    mov w22, #0
.Lword_lp:
    cmp w22, w21
    b.hs .Lword_end
    mov x0, x19
    bl roll
    lsr w0, w0, #24
    and w0, w0, #15
    add w0, w0, #'a'
    strb w0, [x20, w22, uxtw]
    add w22, w22, #1
    b .Lword_lp
.Lword_end:
    strb wzr, [x20, w21, uxtw]
    mov w0, w21
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #48
    ret

// uint32_t fnv(const void *data, size_t size)
.global fnv
fnv:
    ldr w2, =2166136261
    ldr w3, =16777619
    cbz x1, .Lfnv_done
.Lfnv_lp:
    ldrb w4, [x0], #1
    eor w2, w2, w4
    mul w2, w2, w3
    subs x1, x1, #1
    b.ne .Lfnv_lp
.Lfnv_done:
    mov w0, w2
    ret

.Loom:
    adrp x0, .Loom_msg
    add x0, x0, :lo12:.Loom_msg
    adrp x1, stderr
    ldr x1, [x1, :lo12:stderr]
    bl fputs
    mov w0, #1
    bl exit

// void *need(size_t size)
.global need
need:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    bl malloc
    cbz x0, .Loom
    ldp x29, x30, [sp], #16
    ret

// void *zeros(size_t count, size_t size)
.global zeros
zeros:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    bl calloc
    cbz x0, .Loom
    ldp x29, x30, [sp], #16
    ret

// void *grow(void *old, size_t size)
.global grow
grow:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    bl realloc
    cbz x0, .Loom
    ldp x29, x30, [sp], #16
    ret

// Byte-buffer allocation with a PROT_NONE guard page immediately after the end in DEV builds.
// void *zeros_bytes(size_t size)
.global zeros_bytes
zeros_bytes:
.if DEV
    stp x29, x30, [sp, #-48]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    mov x19, x0                 // size
    bl getpagesize
    sxtw x20, w0                // page
    sub x1, x20, #1
    add x21, x19, x1
    bic x21, x21, x1            // data_pages = align_up(size, page)
    cbnz x21, 1f
    mov x21, x20
1:
    add x1, x21, x20            // total = data_pages + guard_page
    mov x0, #0                  // addr = NULL
    mov w2, #3                  // PROT_READ | PROT_WRITE
    mov w3, #0x22               // MAP_PRIVATE | MAP_ANONYMOUS
    mov w4, #-1                 // fd = -1
    mov x5, #0                  // offset = 0
    bl mmap
    cmn x0, #1
    b.eq .Loom
    mov x22, x0                 // base
    add x0, x22, x21            // guard = base + data_pages
    mov x1, x20                 // len = page
    mov w2, #0                  // PROT_NONE
    bl mprotect
    add x0, x22, x21            // guard
    sub x0, x0, x19             // return guard - size (end touches guard page)
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #48
    ret
.else
    mov x1, #1
    b zeros
.endif

// void drop_bytes(void *ptr, size_t size)
.global drop_bytes
drop_bytes:
.if DEV
    stp x29, x30, [sp, #-32]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    mov x19, x0                 // ptr
    mov x20, x1                 // size
    bl getpagesize
    sxtw x2, w0                 // page
    sub x3, x2, #1
    add x4, x20, x3
    bic x4, x4, x3              // data_pages
    cbnz x4, 1f
    mov x4, x2
1:
    add x0, x19, x20            // guard = ptr + size
    sub x0, x0, x4              // base = guard - data_pages
    add x1, x4, x2              // total = data_pages + page
    bl munmap
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #32
    ret
.else
    b free
.endif

// Text struct layout (24 bytes): [0]=char *at, [8]=size_t len, [16]=size_t room
// void text_init(Text *t)
.global text_init
text_init:
    stp x29, x30, [sp, #-32]!
    mov x29, sp
    str x19, [sp, #16]
    mov x19, x0
    stp xzr, xzr, [x19]
    str xzr, [x19, #16]
    mov x0, x19
    adrp x1, .Lempty
    add x1, x1, :lo12:.Lempty
    mov x2, #0
    bl text_put
    ldr x19, [sp, #16]
    ldp x29, x30, [sp], #32
    ret

// static void text_reserve(Text *t, size_t extra)
.global text_reserve
text_reserve:
    ldr x2, [x0, #8]            // len
    add x2, x2, x1              // len + extra
    ldr x3, [x0, #16]           // room
    cmp x2, x3
    b.lo .Lres_ok
    stp x29, x30, [sp, #-32]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    mov x19, x0
    add x20, x2, #32
    lsl x20, x20, #1            // (len + extra + 32) * 2
    str x20, [x19, #16]
    ldr x0, [x19]
    mov x1, x20
    bl grow
    str x0, [x19]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #32
.Lres_ok:
    ret

// void text_put(Text *t, const char *data, size_t size)
.global text_put
text_put:
    stp x29, x30, [sp, #-48]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    str x21, [sp, #32]
    mov x19, x0                 // t
    mov x20, x1                 // data
    mov x21, x2                 // size
    mov x1, x21
    bl text_reserve
    ldr x0, [x19]
    ldr x1, [x19, #8]
    add x0, x0, x1
    mov x1, x20
    mov x2, x21
    bl memcpy
    ldr x1, [x19, #8]
    add x1, x1, x21
    str x1, [x19, #8]
    ldr x0, [x19]
    strb wzr, [x0, x1]
    ldr x21, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #48
    ret

// void text_putc(Text *t, int ch)
.global text_putc
text_putc:
    stp x29, x30, [sp, #-32]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    mov x19, x0
    mov w20, w1
    mov x1, #1
    bl text_reserve
    ldr x0, [x19]
    ldr x1, [x19, #8]
    strb w20, [x0, x1]
    add x1, x1, #1
    strb wzr, [x0, x1]
    str x1, [x19, #8]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #32
    ret

// void text_puts(Text *t, const char *s)
.global text_puts
text_puts:
    stp x29, x30, [sp, #-32]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    mov x19, x0
    mov x20, x1
    mov x0, x20
    bl strlen
    mov x2, x0
    mov x1, x20
    mov x0, x19
    bl text_put
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #32
    ret

// void text_putu(Text *t, uint32_t v)  -- append unsigned decimal
.global text_putu
text_putu:
    stp x29, x30, [sp, #-48]!
    mov x29, sp
    str x19, [sp, #16]
    mov x19, x0
    mov w2, w1
    add x0, sp, #24             // char buf[24]
    adrp x1, .Lfmt_u
    add x1, x1, :lo12:.Lfmt_u
    bl sprintf
    mov x2, x0
    add x1, sp, #24
    mov x0, x19
    bl text_put
    ldr x19, [sp, #16]
    ldp x29, x30, [sp], #48
    ret

// void text_puti(Text *t, int32_t v)  -- append signed decimal
.global text_puti
text_puti:
    stp x29, x30, [sp, #-48]!
    mov x29, sp
    str x19, [sp, #16]
    mov x19, x0
    mov w2, w1
    add x0, sp, #24
    adrp x1, .Lfmt_d
    add x1, x1, :lo12:.Lfmt_d
    bl sprintf
    mov x2, x0
    add x1, sp, #24
    mov x0, x19
    bl text_put
    ldr x19, [sp, #16]
    ldp x29, x30, [sp], #48
    ret

.section .rodata
.Loom_msg: .asciz "out of memory\n"
.Lempty:   .asciz ""
.Lfmt_u:   .asciz "%u"
.Lfmt_d:   .asciz "%d"

.section .note.GNU-stack,"",@progbits
