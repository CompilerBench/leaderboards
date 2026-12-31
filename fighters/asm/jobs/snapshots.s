// snapshots(dice, n, unused) -> uint32_t
// Node (24 bytes): [0]=uint32_t key, [8]=left, [16]=right
// Block (24016 bytes): [0]=Block *before, [8]=uint32_t used, [16]=Node nodes[1000]
.text
.align 2

// static Node *snap_make(Block **pool, uint32_t key, Node *left, Node *right)
.Lsn_make:
    stp x29, x30, [sp, #-64]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    str x23, [sp, #48]
    mov x19, x0                 // pool
    mov w20, w1                 // key
    mov x21, x2                 // left
    mov x22, x3                 // right

    ldr x23, [x19]              // *pool
    cbz x23, 1f
    ldr w0, [x23, #8]           // used
    cmp w0, #1000
    b.lo 2f
1:
    mov x0, #24016
    bl need
    str x23, [x0, #0]           // block->before = *pool
    str wzr, [x0, #8]           // block->used = 0
    str x0, [x19]               // *pool = block
    mov x23, x0
2:
    ldr w0, [x23, #8]
    add w1, w0, #1
    str w1, [x23, #8]
    mov x2, #24
    mul x0, x0, x2
    add x0, x23, x0
    add x0, x0, #16             // &block->nodes[used]
    str w20, [x0, #0]
    stp x21, x22, [x0, #8]

    ldr x23, [sp, #48]
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #64
    ret

// static Node *snap_insert(Block **pool, Node *node, uint32_t key)
.Lsn_ins:
    cbnz x1, 1f
    mov w1, w2
    mov x2, #0
    mov x3, #0
    b .Lsn_make
1:
    ldr w3, [x1, #0]            // node->key
    cmp w2, w3
    b.eq .Lsn_same
    stp x29, x30, [sp, #-48]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    str x21, [sp, #32]
    mov x19, x0                 // pool
    mov x20, x1                 // node
    mov w21, w2                 // key
    b.hi 2f
    // key < node->key
    ldr x1, [x20, #8]
    bl .Lsn_ins
    mov x2, x0                  // new left
    mov x0, x19
    ldr w1, [x20, #0]
    ldr x3, [x20, #16]          // right
    bl .Lsn_make
    b 3f
2:
    // key > node->key
    ldr x1, [x20, #16]
    bl .Lsn_ins
    mov x3, x0                  // new right
    mov x0, x19
    ldr w1, [x20, #0]
    ldr x2, [x20, #8]           // left
    bl .Lsn_make
3:
    ldr x21, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #48
    ret
.Lsn_same:
    mov x0, x1
    ret

.global snapshots
snapshots:
    stp x29, x30, [sp, #-64]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    stp x23, x24, [sp, #48]
    sub sp, sp, #16             // [sp,#0]=dice(4B), [sp,#8]=Block *pool

    str w0, [sp]
    str xzr, [sp, #8]           // pool = NULL
    mov w19, w1                 // n

    lsl x0, x19, #3
    bl need
    mov x20, x0                 // versions
    mov x21, #0                 // tree = NULL
    mov w22, #0                 // i
.Lsn_build:
    cmp w22, w19
    b.hs .Lsn_query
    mov x0, sp
    bl roll
    lsr w2, w0, #12
    add x0, sp, #8
    mov x1, x21
    bl .Lsn_ins
    mov x21, x0
    str x21, [x20, x22, lsl #3]
    add w22, w22, #1
    b .Lsn_build

.Lsn_query:
    mov w23, #0                 // total = 0
    mov w22, #0                 // i = 0
.Lsn_qlp:
    cmp w22, w19
    b.hs .Lsn_free
    mov x0, sp
    bl roll
    udiv w1, w0, w19
    msub w1, w1, w19, w0        // roll % n
    ldr x24, [x20, x1, lsl #3]  // node = versions[roll % n]
    mov x0, sp
    bl roll
    lsr w1, w0, #12             // key
    mov w2, #0                  // last = 0
.Lsn_walk:
    cbz x24, .Lsn_qfold
    cmp w2, w1
    b.eq .Lsn_qfold
    ldr w2, [x24, #0]
    cmp w1, w2
    ldr x3, [x24, #8]
    ldr x4, [x24, #16]
    csel x24, x3, x4, lo
    b .Lsn_walk
.Lsn_qfold:
    mov w3, #31
    madd w23, w23, w3, w2
    add w22, w22, #1
    b .Lsn_qlp

.Lsn_free:
    ldr x21, [sp, #8]
.Lsn_flp:
    cbz x21, .Lsn_done
    ldr x22, [x21, #0]
    mov x0, x21
    bl free
    mov x21, x22
    b .Lsn_flp

.Lsn_done:
    mov x0, x20
    bl free
    mov w0, w23

    add sp, sp, #16
    ldp x23, x24, [sp, #48]
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #64
    ret

.section .note.GNU-stack,"",@progbits
