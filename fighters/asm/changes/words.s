// words(dice, n, unused) -> uint32_t (change request: top 10 by count desc, then word asc)
// Open-addressing hash table. Slot (16 bytes): [0]=char word[8] (0 if empty), [8]=uint32_t count, [12]=uint32_t hash
.text
.align 2

.Lw_cmp:
    ldr w2, [x0, #8]            // a->count
    ldr w3, [x1, #8]            // b->count
    cmp w2, w3
    b.eq 1f
    cset w0, lo
    csinv w0, w0, wzr, lo       // a > b -> -1, a < b -> +1
    ret
1:
    b strcmp

.global words
words:
    stp x29, x30, [sp, #-64]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    stp x23, x24, [sp, #48]
    sub sp, sp, #16

    str w0, [sp]
    mov w19, w1
    mov w20, #256
    mov w21, #0
    mov x0, x20
    mov x1, #16
    bl zeros
    mov x22, x0

.Lw_loop:
    cbz w19, .Lw_sum
    sub w19, w19, #1

    str xzr, [sp, #8]
    mov x0, sp
    add x1, sp, #8
    bl word
    mov x1, x0
    add x0, sp, #8
    bl fnv
    mov w23, w0
    ldr x24, [sp, #8]

    add w0, w21, #1
    lsl w0, w0, #1
    cmp w0, w20
    b.lo .Lw_ins

    lsl w0, w20, #1
    mov x1, #16
    bl zeros
    mov x1, x0
    lsl w2, w20, #1
    sub w3, w2, #1
    mov w4, #0
.Lw_rehash:
    cmp w4, w20
    b.hs .Lw_rehash_done
    add x5, x22, x4, lsl #4
    ldr x6, [x5]
    cbz x6, .Lw_rh_next
    ldp w7, w8, [x5, #8]
    and w9, w8, w3
.Lw_rh_probe:
    add x10, x1, x9, lsl #4
    ldr x11, [x10]
    cbz x11, .Lw_rh_put
    add w9, w9, #1
    and w9, w9, w3
    b .Lw_rh_probe
.Lw_rh_put:
    str x6, [x10]
    stp w7, w8, [x10, #8]
.Lw_rh_next:
    add w4, w4, #1
    b .Lw_rehash
.Lw_rehash_done:
    mov x0, x22
    mov x22, x1
    lsl w20, w20, #1
    bl free

.Lw_ins:
    sub w2, w20, #1
    and w3, w23, w2
.Lw_probe:
    add x4, x22, x3, lsl #4
    ldr x5, [x4]
    cbz x5, .Lw_new
    cmp x5, x24
    b.eq .Lw_inc
    add w3, w3, #1
    and w3, w3, w2
    b .Lw_probe
.Lw_new:
    str x24, [x4]
    mov w5, #1
    stp w5, w23, [x4, #8]
    add w21, w21, #1
    b .Lw_loop
.Lw_inc:
    ldr w5, [x4, #8]
    add w5, w5, #1
    str w5, [x4, #8]
    b .Lw_loop

.Lw_sum:
    // Compact non-empty slots in place, sort, fold top 10
    mov w0, #0
    mov w1, #0
.Lw_pack:
    cmp w0, w20
    b.hs .Lw_sort
    add x2, x22, x0, lsl #4
    ldr x3, [x2]
    cbz x3, .Lw_pn
    ldr x4, [x2, #8]
    add x5, x22, x1, lsl #4
    stp x3, x4, [x5]
    add w1, w1, #1
.Lw_pn:
    add w0, w0, #1
    b .Lw_pack

.Lw_sort:
    mov x0, x22
    mov w1, w21
    mov x2, #16
    adrp x3, .Lw_cmp
    add x3, x3, :lo12:.Lw_cmp
    bl qsort

    mov w23, #0
    mov w2, #31
    mov w0, #0
    mov w5, #10
    cmp w21, w5
    csel w5, w21, w5, lo
.Lw_slp:
    cmp w0, w5
    b.hs .Lw_done
    add x1, x22, x0, lsl #4
    ldp w3, w4, [x1, #8]        // count, hash
    add w4, w4, w3
    madd w23, w23, w2, w4
    add w0, w0, #1
    b .Lw_slp

.Lw_done:
    mov x0, x22
    bl free
    mov w0, w23

    add sp, sp, #16
    ldp x23, x24, [sp, #48]
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #64
    ret

.section .note.GNU-stack,"",@progbits
