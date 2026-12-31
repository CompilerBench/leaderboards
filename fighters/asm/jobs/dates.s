// dates(dice, n, unused) -> uint32_t
.text
.align 2
.global dates

dates:
    stp x29, x30, [sp, #-48]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    // [sp,#0]=dice(4B), [sp,#8]=time_t start(8B), [sp,#16..31]=text[16], [sp,#32..95]=tm day(64B), [sp,#96..159]=tm back(64B)
    sub sp, sp, #160

    str w0, [sp]
    mov w19, w1                 // n
    mov w20, #0                 // total

.Ldt_lp:
    cbz w19, .Ldt_done
    sub w19, w19, #1

    mov x0, sp
    bl roll
    ldr w1, =40000
    udiv w2, w0, w1
    msub w0, w2, w1, w0         // roll % 40000
    ldr x1, =86400
    umull x21, w0, w1           // start = days * 86400
    str x21, [sp, #8]

    add x0, sp, #32
    mov w1, #0
    mov x2, #128                // zero both day and back
    bl memset

    add x0, sp, #8
    add x1, sp, #32
    bl gmtime_r

    add x0, sp, #16
    mov x1, #16
    adrp x2, .Ldt_fmt1
    add x2, x2, :lo12:.Ldt_fmt1
    add x3, sp, #32
    bl strftime
    mov x22, x0                 // len

    add x0, sp, #16
    adrp x1, .Ldt_fmt2
    add x1, x1, :lo12:.Ldt_fmt2
    add x2, sp, #96
    bl strptime
    cbz x0, .Ldt_bad

    add x0, sp, #96
    bl timegm
    cmp x0, x21
    b.ne .Ldt_bad

    add x0, sp, #16
    mov x1, x22
    bl fnv
    mov w1, #31
    madd w20, w20, w1, w0
    b .Ldt_lp

.Ldt_bad:
    mov w20, #0
.Ldt_done:
    mov w0, w20
    add sp, sp, #160
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #48
    ret

.section .rodata
.Ldt_fmt1: .asciz "%Y-%m-%d %u"
.Ldt_fmt2: .asciz "%Y-%m-%d"

.section .note.GNU-stack,"",@progbits
