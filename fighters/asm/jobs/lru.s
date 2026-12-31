// lru(dice, room, steps) -> uint32_t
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
    sub sp, sp, #16

    str w0, [sp]                // dice
    mov w19, w1                 // room
    mov w20, w2                 // steps

    lsl w21, w19, #1            // mod = room * 2
    lsl x0, x21, #2
    bl need
    mov x22, x0                 // int32_t slot[2 * room]
    mov w1, #255
    lsl x2, x21, #2
    bl memset                   // fill with -1

    lsl x0, x19, #4
    bl need
    mov x23, x0                 // Node pool[room]

    mov w24, #0                 // used = 0
    mov w25, #-1                // head = -1 (LRU)
    mov w26, #-1                // tail = -1 (MRU)
    mov w12, #0                 // total (keep in sp+8 across calls)
    str w12, [sp, #8]

.Llru_lp:
    cbz w20, .Llru_done
    sub w20, w20, #1

    mov x0, sp
    bl roll
    mov w1, w0                  // x
    lsr w2, w1, #8
    udiv w3, w2, w21
    msub w2, w3, w21, w2        // key = (x >> 8) % (room * 2)

    ldr w3, [x22, x2, lsl #2]   // idx = slot[key]
    tbnz w3, #31, .Llru_miss

    // Hit: move idx to tail if not already tail
    add x4, x23, x3, lsl #4
    ldr w5, [x4, #4]            // value
    cmp w3, w26
    b.eq .Llru_fold

    ldp w6, w7, [x4, #8]        // prev, next
    tbnz w6, #31, 1f
    add x8, x23, x6, lsl #4
    str w7, [x8, #12]           // pool[prev].next = next
    b 2f
1:
    mov w25, w7                 // head = next
2:
    add x8, x23, x7, lsl #4
    str w6, [x8, #8]            // pool[next].prev = prev

    // Append idx after tail
    add x8, x23, x26, lsl #4
    str w3, [x8, #12]           // pool[tail].next = idx
    mov w9, #-1
    stp w26, w9, [x4, #8]       // prev = tail, next = -1
    mov w26, w3                 // tail = idx
    b .Llru_fold

.Llru_miss:
    cmp w24, w19
    b.lo .Llru_alloc

    // Evict head
    mov w3, w25
    add x4, x23, x3, lsl #4
    ldr w6, [x4, #0]            // old_key
    mov w9, #-1
    str w9, [x22, x6, lsl #2]   // slot[old_key] = -1
    ldr w7, [x4, #12]           // head.next
    mov w25, w7
    tbnz w7, #31, 3f
    add x8, x23, x7, lsl #4
    str w9, [x8, #8]            // pool[new_head].prev = -1
    b .Llru_append
3:
    mov w26, #-1
    b .Llru_append

.Llru_alloc:
    mov w3, w24
    add w24, w24, #1

.Llru_append:
    add x4, x23, x3, lsl #4
    stp w2, w1, [x4, #0]        // key, value = x
    mov w9, #-1
    stp w26, w9, [x4, #8]       // prev = tail, next = -1
    tbnz w26, #31, 4f
    add x8, x23, x26, lsl #4
    str w3, [x8, #12]           // pool[tail].next = idx
    b 5f
4:
    mov w25, w3                 // head = idx
5:
    mov w26, w3                 // tail = idx
    str w3, [x22, x2, lsl #2]   // slot[key] = idx
    mov w5, #1                  // miss contributes 1

.Llru_fold:
    ldr w6, [sp, #8]
    mov w7, #31
    madd w6, w6, w7, w5
    str w6, [sp, #8]
    b .Llru_lp

.Llru_done:
    mov x0, x22
    bl free
    mov x0, x23
    bl free
    ldr w0, [sp, #8]

    add sp, sp, #16
    ldp x25, x26, [sp, #64]
    ldp x23, x24, [sp, #48]
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #80
    ret

.section .note.GNU-stack,"",@progbits
