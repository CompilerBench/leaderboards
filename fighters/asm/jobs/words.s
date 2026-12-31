// words(dice, n, unused) -> uint32_t
// Open-addressing hash table. Slot (16 bytes): [0]=char word[8] (0 if empty), [8]=uint32_t count, [12]=uint32_t hash
.text
.align 2
.global words

words:
    stp x29, x30, [sp, #-64]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    stp x23, x24, [sp, #48]
    sub sp, sp, #16             // [sp,#0]=dice(4B), [sp,#8]=word[8]

    str w0, [sp]
    mov w19, w1                 // n
    mov w20, #256               // cap (power of 2)
    mov w21, #0                 // used
    mov x0, x20
    mov x1, #16
    bl zeros
    mov x22, x0                 // table

.Lw_loop:
    cbz w19, .Lw_sum
    sub w19, w19, #1

    str xzr, [sp, #8]           // zero all 8 bytes so whole-word compare works
    mov x0, sp
    add x1, sp, #8
    bl word
    mov x1, x0                  // len
    add x0, sp, #8
    bl fnv
    mov w23, w0                 // hash
    ldr x24, [sp, #8]           // packed 8-byte word

    // Grow if (used + 1) * 2 >= cap
    add w0, w21, #1
    lsl w0, w0, #1
    cmp w0, w20
    b.lo .Lw_ins

    lsl w0, w20, #1             // new_cap
    mov x1, #16
    bl zeros
    mov x1, x0                  // new_tab
    lsl w2, w20, #1
    sub w3, w2, #1              // new_mask
    mov w4, #0                  // idx
.Lw_rehash:
    cmp w4, w20
    b.hs .Lw_rehash_done
    add x5, x22, x4, lsl #4
    ldr x6, [x5]
    cbz x6, .Lw_rh_next
    ldp w7, w8, [x5, #8]        // count, hash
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
    sub w2, w20, #1             // mask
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
    mov w23, #0                 // total
    mov w0, #0
.Lw_slp:
    cmp w0, w20
    b.hs .Lw_done
    add x1, x22, x0, lsl #4
    ldr x2, [x1]
    cbz x2, .Lw_sn
    ldp w3, w4, [x1, #8]        // count, hash
    mul w3, w3, w3
    madd w23, w4, w3, w23
.Lw_sn:
    add w0, w0, #1
    b .Lw_slp

.Lw_done:
    mov x0, x22
    bl free
    eor w0, w23, w21

    add sp, sp, #16
    ldp x23, x24, [sp, #48]
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #64
    ret

.section .note.GNU-stack,"",@progbits
