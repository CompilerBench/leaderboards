// lru(dice, room, steps) -> uint32_t (change request: entries expire after `room` steps)
// Direct key->slot map (size 2*room) + doubly-linked pool of `room` nodes.
// Node (16 bytes): [0]=key, [4]=val, [8]=prev, [12]=next (-1 = none).
.text
.align 2
.global lru

lru:
    stp x29, x30, [sp, #-80]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    stp x23, x24, [sp, #48]
    stp x25, x26, [sp, #64]
    sub sp, sp, #32             // [sp,#0]=dice, [sp,#8]=total, [sp,#12]=now, [sp,#16]=since*

    str w0, [sp]
    mov w19, w1                 // room
    mov w20, w2                 // steps

    lsl w21, w19, #1            // mod = room * 2
    lsl x0, x21, #2
    bl need
    mov x22, x0                 // int32_t slot[2 * room]
    mov w1, #255
    lsl x2, x21, #2
    bl memset

    lsl x0, x19, #4
    bl need
    mov x23, x0                 // Node pool[room]

    lsl x0, x19, #2
    bl need
    str x0, [sp, #16]           // uint32_t since[room]

    mov w24, #0                 // used = 0
    mov w25, #-1                // head = -1 (LRU)
    mov w26, #-1                // tail = -1 (MRU)
    str wzr, [sp, #8]           // total = 0
    str wzr, [sp, #12]          // now = 0

.Llru_lp:
    ldr w10, [sp, #12]          // now
    cmp w10, w20
    b.hs .Llru_done

    mov x0, sp
    bl roll
    mov w1, w0                  // x
    lsr w2, w1, #8
    udiv w3, w2, w21
    msub w2, w3, w21, w2        // key = (x >> 8) % (room * 2)

    ldr w3, [x22, x2, lsl #2]   // idx = slot[key]
    tbnz w3, #31, .Llru_miss

    // Check expiry: now - since[idx] >= room
    ldr x11, [sp, #16]
    ldr w12, [x11, x3, lsl #2]
    ldr w10, [sp, #12]
    sub w12, w10, w12
    cmp w12, w19
    b.hs .Llru_expired

    // Hit: move idx to tail if not already tail
    add x4, x23, x3, lsl #4
    ldr w5, [x4, #4]
    cmp w3, w26
    b.eq .Llru_fold

    ldp w6, w7, [x4, #8]
    tbnz w6, #31, 1f
    add x8, x23, x6, lsl #4
    str w7, [x8, #12]
    b 2f
1:
    mov w25, w7
2:
    add x8, x23, x7, lsl #4
    str w6, [x8, #8]

    add x8, x23, x26, lsl #4
    str w3, [x8, #12]
    mov w9, #-1
    stp w26, w9, [x4, #8]
    mov w26, w3
    b .Llru_fold

.Llru_expired:
    // Unlink idx from list and reuse it for the fresh insertion
    add x4, x23, x3, lsl #4
    ldp w6, w7, [x4, #8]        // prev, next
    tbnz w6, #31, 6f
    add x8, x23, x6, lsl #4
    str w7, [x8, #12]
    b 7f
6:
    mov w25, w7
7:
    tbnz w7, #31, 8f
    add x8, x23, x7, lsl #4
    str w6, [x8, #8]
    b .Llru_append
8:
    mov w26, w6
    b .Llru_append

.Llru_miss:
    cmp w24, w19
    b.lo .Llru_alloc

    mov w3, w25
    add x4, x23, x3, lsl #4
    ldr w6, [x4, #0]
    mov w9, #-1
    str w9, [x22, x6, lsl #2]
    ldr w7, [x4, #12]
    mov w25, w7
    tbnz w7, #31, 3f
    add x8, x23, x7, lsl #4
    str w9, [x8, #8]
    b .Llru_append
3:
    mov w26, #-1
    b .Llru_append

.Llru_alloc:
    mov w3, w24
    add w24, w24, #1

.Llru_append:
    add x4, x23, x3, lsl #4
    stp w2, w1, [x4, #0]
    mov w9, #-1
    stp w26, w9, [x4, #8]
    tbnz w26, #31, 4f
    add x8, x23, x26, lsl #4
    str w3, [x8, #12]
    b 5f
4:
    mov w25, w3
5:
    mov w26, w3
    str w3, [x22, x2, lsl #2]
    ldr x11, [sp, #16]
    ldr w10, [sp, #12]
    str w10, [x11, x3, lsl #2]  // since[idx] = now
    mov w5, #1

.Llru_fold:
    ldr w6, [sp, #8]
    mov w7, #31
    madd w6, w6, w7, w5
    str w6, [sp, #8]
    ldr w10, [sp, #12]
    add w10, w10, #1
    str w10, [sp, #12]
    b .Llru_lp

.Llru_done:
    ldr x0, [sp, #16]
    bl free
    mov x0, x22
    bl free
    mov x0, x23
    bl free
    ldr w0, [sp, #8]

    add sp, sp, #32
    ldp x25, x26, [sp, #64]
    ldp x23, x24, [sp, #48]
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #80
    ret

.section .note.GNU-stack,"",@progbits
