// squeeze(dice, n, unused) -> uint32_t
// Node (24 bytes): [0]=uint32_t count, [4]=uint32_t id, [8]=left, [16]=right
// Code (8 bytes):  [0]=uint32_t bits, [4]=uint32_t size
.text
.align 2

// static int by_count(const void *a, const void *b)
.Lsq_cmp:
    ldr x0, [x0]
    ldr x1, [x1]
    ldr w2, [x0, #0]            // p->count
    ldr w3, [x1, #0]            // q->count
    cmp w2, w3
    b.ne 1f
    ldr w2, [x0, #4]            // p->id
    ldr w3, [x1, #4]            // q->id
    cmp w2, w3
1:
    // rarest last: p < q -> +1, p > q -> -1
    cset w0, lo
    csinv w0, w0, wzr, lo
    ret

// static void codes(const Node *node, uint32_t bits, uint32_t size, Code *table)
.Lsq_codes:
    ldr x4, [x0, #8]            // left
    cbnz x4, 1f
    ldr w5, [x0, #4]            // id
    add x6, x3, x5, lsl #3
    stp w1, w2, [x6]
    ret
1:
    stp x29, x30, [sp, #-48]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    mov x19, x0                 // node
    mov w20, w1                 // bits
    mov w21, w2                 // size
    mov x22, x3                 // table

    mov x0, x4                  // left
    lsl w1, w20, #1
    add w2, w21, #1
    mov x3, x22
    bl .Lsq_codes

    ldr x0, [x19, #16]          // right
    lsl w1, w20, #1
    orr w1, w1, #1
    add w2, w21, #1
    mov x3, x22
    bl .Lsq_codes

    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #48
    ret

.global squeeze
squeeze:
    stp x29, x30, [sp, #-80]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    stp x23, x24, [sp, #48]
    stp x25, x26, [sp, #64]
    sub sp, sp, #32             // [sp,#0]=dice(4B), [sp,#8]=nodes, [sp,#16]=open, [sp,#24]=table

    str w0, [sp]
    mov w19, w1                 // n

    mov x0, x19
    bl need
    mov x20, x0                 // data
    lsl x0, x19, #1
    add x0, x0, #1
    bl need
    mov x21, x0                 // packed
    mov x0, x19
    bl need
    mov x22, x0                 // back

    // Generate data
    mov w23, #0
.Lsq_gen:
    cmp w23, w19
    b.hs .Lsq_plant
    mov x0, sp
    bl roll
    mov w24, w0
    mov x0, sp
    bl roll
    and w0, w24, w0
    lsr w0, w0, #28
    strb w0, [x20, w23, uxtw]
    add w23, w23, #1
    b .Lsq_gen

.Lsq_plant:
    mov x0, #512
    mov x1, #24
    bl zeros
    str x0, [sp, #8]            // nodes
    mov x23, x0

    mov x0, #256 * 8
    bl need
    str x0, [sp, #16]           // open
    mov x24, x0

    mov x0, #256 * 8
    bl need
    str x0, [sp, #24]           // table

    // Init nodes[0..255].id = i
    mov w0, #0
    mov x1, x23
1:
    str w0, [x1, #4]
    add x1, x1, #24
    add w0, w0, #1
    cmp w0, #256
    b.lt 1b

    // Count bytes
    mov w0, #0
    mov x2, #24
2:
    cmp w0, w19
    b.hs 3f
    ldrb w1, [x20, w0, uxtw]
    mul x3, x1, x2
    ldr w4, [x23, x3]
    add w4, w4, #1
    str w4, [x23, x3]
    add w0, w0, #1
    b 2b

3:
    // Collect non-zero into open[]
    mov w25, #0                 // len = 0
    mov w0, #0
    mov x1, x23
4:
    ldr w2, [x1, #0]
    cbz w2, 5f
    str x1, [x24, x25, lsl #3]
    add w25, w25, #1
5:
    add x1, x1, #24
    add w0, w0, #1
    cmp w0, #256
    b.lt 4b

    // Build Huffman tree
    mov w26, #256               // id
.Lsq_tree:
    cmp w25, #1
    b.ls .Lsq_mkcodes
    mov x0, x24
    mov w1, w25
    mov x2, #8
    adrp x3, .Lsq_cmp
    add x3, x3, :lo12:.Lsq_cmp
    bl qsort
    sub w25, w25, #1
    ldr x0, [x24, x25, lsl #3]  // left
    sub w25, w25, #1
    ldr x1, [x24, x25, lsl #3]  // right
    mov x2, #24
    mul x3, x26, x2
    add x3, x23, x3             // &nodes[id]
    ldr w4, [x0, #0]
    ldr w5, [x1, #0]
    add w4, w4, w5
    stp w4, w26, [x3, #0]
    stp x0, x1, [x3, #8]
    str x3, [x24, x25, lsl #3]
    add w25, w25, #1
    add w26, w26, #1
    b .Lsq_tree

.Lsq_mkcodes:
    ldr x25, [x24]              // tree = open[0]
    mov x0, x25
    mov w1, #0
    mov w2, #0
    ldr x3, [sp, #24]           // table
    bl .Lsq_codes

    // Pack
    ldr x0, [sp, #24]           // table
    mov x1, x21                 // out = packed
    mov w2, #0                  // hold
    mov w3, #0                  // held
    mov w26, #0                 // total
    mov w4, #0                  // i
.Lsq_pack:
    cmp w4, w19
    b.hs .Lsq_pack_tail
    ldrb w5, [x20, w4, uxtw]
    add x6, x0, x5, lsl #3
    ldp w7, w8, [x6]            // bits, size
    lsl w2, w2, w8
    orr w2, w2, w7
    add w3, w3, w8
    add w26, w26, w8
.Lsq_emit:
    cmp w3, #8
    b.lo .Lsq_pnext
    sub w3, w3, #8
    lsr w9, w2, w3
    strb w9, [x1], #1
    b .Lsq_emit
.Lsq_pnext:
    add w4, w4, #1
    b .Lsq_pack
.Lsq_pack_tail:
    cbz w3, .Lsq_unpack
    mov w9, #8
    sub w9, w9, w3
    lsl w9, w2, w9
    strb w9, [x1]

.Lsq_unpack:
    mov x0, x25                 // node = tree
    mov x1, x22                 // out = back
    mov w2, #0                  // i
.Lsq_ulp:
    cmp w2, w26
    b.hs .Lsq_check
    lsr w3, w2, #3
    ldrb w4, [x21, w3, uxtw]
    and w5, w2, #7
    mov w6, #7
    sub w6, w6, w5
    lsr w4, w4, w6
    tst w4, #1
    ldr x7, [x0, #8]            // left
    ldr x8, [x0, #16]           // right
    csel x0, x8, x7, ne
    ldr x7, [x0, #8]
    cbnz x7, .Lsq_unext
    ldr w7, [x0, #4]            // id
    strb w7, [x1], #1
    mov x0, x25
.Lsq_unext:
    add w2, w2, #1
    b .Lsq_ulp

.Lsq_check:
    mov x0, x20
    mov x1, x22
    mov w2, w19
    bl memcmp
    cbnz w0, .Lsq_bad
    mov x0, x21
    add w1, w26, #7
    lsr w1, w1, #3
    bl fnv
    eor w25, w0, w26
    b .Lsq_free
.Lsq_bad:
    mov w25, #0

.Lsq_free:
    ldr x0, [sp, #8]
    bl free
    ldr x0, [sp, #16]
    bl free
    ldr x0, [sp, #24]
    bl free
    mov x0, x20
    bl free
    mov x0, x21
    bl free
    mov x0, x22
    bl free
    mov w0, w25

    add sp, sp, #32
    ldp x25, x26, [sp, #64]
    ldp x23, x24, [sp, #48]
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #80
    ret

.section .note.GNU-stack,"",@progbits
