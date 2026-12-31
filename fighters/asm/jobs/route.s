// route(dice, n, unused) -> uint32_t
// Road (8 bytes): [0]=to, [4]=cost. 5 roads per node = 40 bytes.
// Stop (8 bytes): [0]=far, [4]=at.
// Heap (16 bytes): [0]=Stop *stops, [8]=uint32_t len, [12]=uint32_t room.
.text
.align 2

// static void heap_push(Heap *h, uint32_t far, uint32_t at)
.Lheap_push:
    stp x29, x30, [sp, #-48]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    mov x19, x0                 // heap
    mov w20, w1                 // far
    mov w21, w2                 // at

    ldp w3, w4, [x19, #8]       // len, room
    cmp w3, w4
    b.lo .Lhp_ok
    lsl w4, w4, #1
    add w4, w4, #64
    str w4, [x19, #12]
    ldr x0, [x19]
    lsl x1, x4, #3
    bl grow
    str x0, [x19]
    ldr w3, [x19, #8]
.Lhp_ok:
    add w5, w3, #1
    str w5, [x19, #8]
    ldr x0, [x19]               // stops
    mov w1, w3                  // i
.Lhp_up:
    cbz w1, .Lhp_put
    sub w2, w1, #1
    lsr w2, w2, #1              // p = (i - 1) / 2
    add x4, x0, x2, lsl #3
    ldr w5, [x4]                // stops[p].far
    cmp w20, w5
    b.hs .Lhp_put
    ldr x6, [x4]
    str x6, [x0, x1, lsl #3]
    mov w1, w2
    b .Lhp_up
.Lhp_put:
    add x4, x0, x1, lsl #3
    stp w20, w21, [x4]

    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #48
    ret

// static uint64_t heap_pop(Heap *h) -> packed (far in low 32, at in high 32)
.Lheap_pop:
    ldr x1, [x0]                // stops
    ldr w2, [x0, #8]            // len
    sub w2, w2, #1
    str w2, [x0, #8]
    ldr x3, [x1]                // first (return value)
    ldr x4, [x1, x2, lsl #3]    // last
    mov w5, w4                  // last.far
    mov w6, #0                  // i = 0
.Lhpop_dn:
    lsl w7, w6, #1
    add w7, w7, #1              // down = 2 * i + 1
    cmp w7, w2
    b.hs .Lhpop_put
    add w8, w7, #1
    cmp w8, w2
    b.hs .Lhpop_cmp
    ldr x9, [x1, x7, lsl #3]
    ldr x10, [x1, x8, lsl #3]
    cmp w10, w9
    csel w7, w8, w7, lo
.Lhpop_cmp:
    ldr x9, [x1, x7, lsl #3]
    cmp w9, w5
    b.hs .Lhpop_put
    ldr x10, [x1, x7, lsl #3]
    str x10, [x1, x6, lsl #3]
    mov w6, w7
    b .Lhpop_dn
.Lhpop_put:
    str x4, [x1, x6, lsl #3]
    mov x0, x3
    ret

.global route
route:
    stp x29, x30, [sp, #-64]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    stp x23, x24, [sp, #48]
    sub sp, sp, #32             // [sp,#0]=dice(4B), [sp,#16..31]=Heap

    str w0, [sp]
    mov w19, w1                 // n
    stp xzr, xzr, [sp, #16]     // Heap = {0}

    mov x0, #40
    mul x0, x0, x19
    bl need
    mov x20, x0                 // roads

    mov w21, #0                 // i
.Lrt_gen:
    cmp w21, w19
    b.hs .Lrt_dijk
    mov x0, #40
    mul x22, x21, x0
    add x22, x20, x22           // &roads[i][0]
    mov w23, #0                 // k
.Lrt_k:
    mov x0, sp
    bl roll
    udiv w1, w0, w19
    msub w24, w1, w19, w0       // to = roll % n
    mov x0, sp
    bl roll
    lsr w0, w0, #24
    add w0, w0, #1              // cost = 1 + (roll >> 24)
    add x1, x22, x23, lsl #3
    stp w24, w0, [x1]
    add w23, w23, #1
    cmp w23, #4
    b.lt .Lrt_k
    add w0, w21, #1
    udiv w1, w0, w19
    msub w0, w1, w19, w0        // (i + 1) % n
    mov w1, #200
    stp w0, w1, [x22, #32]      // roads[i][4]
    add w21, w21, #1
    b .Lrt_gen

.Lrt_dijk:
    lsl x0, x19, #2
    bl need
    mov x21, x0                 // best
    mov w1, #255
    lsl x2, x19, #2
    bl memset
    str wzr, [x21]              // best[0] = 0

    add x0, sp, #16
    mov w1, #0
    mov w2, #0
    bl .Lheap_push

.Lrt_pop:
    ldr w0, [sp, #24]           // queue.len
    cbz w0, .Lrt_fold
    add x0, sp, #16
    bl .Lheap_pop
    mov w22, w0                 // stop.far
    lsr x23, x0, #32            // stop.at (w23)
    ldr w1, [x21, x23, lsl #2]  // best[stop.at]
    cmp w22, w1
    b.hi .Lrt_pop

    mov x0, #40
    mul x24, x23, x0
    add x24, x20, x24           // road ptr
    mov w23, #5                 // 5 roads
.Lrt_edge:
    cbz w23, .Lrt_pop
    ldp w2, w3, [x24], #8       // to, cost
    add w1, w22, w3             // far = stop.far + cost
    ldr w4, [x21, x2, lsl #2]   // best[to]
    cmp w1, w4
    b.hs .Lrt_enext
    str w1, [x21, x2, lsl #2]
    add x0, sp, #16
    bl .Lheap_push
.Lrt_enext:
    sub w23, w23, #1
    b .Lrt_edge

.Lrt_fold:
    mov w22, #0                 // total
    mov w2, #31
    mov w1, #0
.Lrt_flp:
    cmp w1, w19
    b.hs .Lrt_done
    ldr w3, [x21, x1, lsl #2]
    madd w22, w22, w2, w3
    add w1, w1, #1
    b .Lrt_flp

.Lrt_done:
    ldr x0, [sp, #16]
    bl free
    mov x0, x21
    bl free
    mov x0, x20
    bl free
    mov w0, w22

    add sp, sp, #32
    ldp x23, x24, [sp, #48]
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #64
    ret

.section .note.GNU-stack,"",@progbits
