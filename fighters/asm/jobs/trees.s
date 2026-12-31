// trees(seed, depth, rounds) -> uint32_t
// Node (24 bytes): [0]=left, [8]=right, [16]=uint32_t value
.text
.align 2

// static Node *make(uint32_t depth, uint32_t x)
.Ltr_make:
    stp x29, x30, [sp, #-48]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    str x21, [sp, #32]
    mov w19, w0                 // depth
    mov w20, w1                 // x
    mov x0, #24
    bl need
    mov x21, x0                 // node
    stp xzr, xzr, [x21]
    str w20, [x21, #16]
    cbz w19, .Ltr_mret
    ldr w2, =1664525
    ldr w3, =1013904223
    madd w20, w20, w2, w3       // nx = next(x)
    sub w0, w19, #1
    mov w1, w20
    bl .Ltr_make
    str x0, [x21, #0]
    sub w0, w19, #1
    add w1, w20, #1
    bl .Ltr_make
    str x0, [x21, #8]
.Ltr_mret:
    mov x0, x21
    ldr x21, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #48
    ret

// static uint32_t sum(const Node *node)
.Ltr_sum:
    ldr x1, [x0, #0]
    cbnz x1, 1f
    ldr w0, [x0, #16]
    ret
1:
    stp x29, x30, [sp, #-32]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    mov x19, x0
    mov x0, x1
    bl .Ltr_sum
    mov w20, w0
    ldr x0, [x19, #8]
    bl .Ltr_sum
    mov w1, #31
    mul w20, w20, w1
    eor w0, w20, w0
    ldr w2, [x19, #16]
    add w0, w0, w2
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #32
    ret

// static void drop(Node *node)
.Ltr_drop:
    stp x29, x30, [sp, #-32]!
    mov x29, sp
    str x19, [sp, #16]
    mov x19, x0
    ldr x0, [x19, #0]
    cbz x0, 1f
    bl .Ltr_drop
    ldr x0, [x19, #8]
    bl .Ltr_drop
1:
    mov x0, x19
    bl free
    ldr x19, [sp, #16]
    ldp x29, x30, [sp], #32
    ret

.global trees
trees:
    stp x29, x30, [sp, #-64]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    stp x23, x24, [sp, #48]

    mov w19, w0                 // seed
    mov w20, w1                 // depth
    mov w21, w2                 // rounds

    mov w0, w20
    mov w1, w19
    bl .Ltr_make
    mov x22, x0                 // kept

    mov w23, #0                 // total
    mov w24, #0                 // r
.Ltr_rnd:
    cmp w24, w21
    b.hs .Ltr_end
    mov w0, w20
    add w1, w19, w24
    bl .Ltr_make
    mov x1, x0                  // tree
    stp x1, xzr, [sp, #-16]!
    bl .Ltr_sum
    mov w2, #33
    madd w23, w23, w2, w0
    ldp x0, xzr, [sp], #16
    bl .Ltr_drop
    add w24, w24, #1
    b .Ltr_rnd

.Ltr_end:
    mov x0, x22
    bl .Ltr_sum
    eor w23, w23, w0
    mov x0, x22
    bl .Ltr_drop
    mov w0, w23

    ldp x23, x24, [sp, #48]
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #64
    ret

.section .note.GNU-stack,"",@progbits
