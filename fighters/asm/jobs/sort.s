// sort(dice, n, unused) -> uint32_t
// Record (8 bytes): [0]=uint32_t key, [4]=uint32_t id
.text
.align 2

.Lby_key:
    ldr w2, [x0, #0]            // p->key
    ldr w3, [x1, #0]            // q->key
    cmp w2, w3
    b.ne 1f
    ldr w2, [x0, #4]            // p->id
    ldr w3, [x1, #4]            // q->id
    cmp w2, w3
1:
    mov w0, #0
    b.eq 2f
    cset w0, hi
    csinv w0, w0, wzr, hi       // +1 if hi, -1 if lo
2:
    ret

.global sort
sort:
    stp x29, x30, [sp, #-48]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    sub sp, sp, #16

    str w0, [sp]                // dice
    mov w19, w1                 // n
    lsl x0, x19, #3
    bl need
    mov x20, x0                 // items

    mov w21, #0                 // i
.Lso_fill:
    cmp w21, w19
    b.hs .Lso_sort
    mov x0, sp
    bl roll
    lsr w0, w0, #20
    add x1, x20, x21, lsl #3
    stp w0, w21, [x1]
    add w21, w21, #1
    b .Lso_fill

.Lso_sort:
    mov x0, x20
    mov w1, w19                 // uxtw
    mov x2, #8
    adrp x3, .Lby_key
    add x3, x3, :lo12:.Lby_key
    bl qsort

    mov w22, #0                 // total = 0
    mov w3, #31
    mov w21, #0
.Lso_fold:
    cmp w21, w19
    b.hs .Lso_done
    add x1, x20, x21, lsl #3
    ldp w0, w2, [x1]            // key, id
    eor w0, w0, w2
    madd w22, w22, w3, w0
    add w21, w21, #1
    b .Lso_fold

.Lso_done:
    mov x0, x20
    bl free
    mov w0, w22

    add sp, sp, #16
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #48
    ret

.section .note.GNU-stack,"",@progbits
