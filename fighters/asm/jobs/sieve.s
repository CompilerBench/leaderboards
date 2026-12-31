// sieve(seed, n, unused) -> uint32_t
.text
.align 2
.global sieve

sieve:
    stp x29, x30, [sp, #-48]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]

    mov w3, #1000
    udiv w4, w0, w3
    msub w4, w4, w3, w0         // seed % 1000
    add w19, w1, w4             // top = n + seed % 1000
    add x20, x19, #1            // size = top + 1
    mov x0, x20
    bl zeros_bytes
    mov x21, x0                 // crossed

    mov w22, #0                 // total = 0
    mov w5, #31
    mov w6, #1
    mov w1, #2                  // i = 2
.Lsv_i:
    cmp w1, w19
    b.hi .Lsv_done
    ldrb w2, [x21, w1, uxtw]
    cbnz w2, .Lsv_next
    madd w22, w22, w5, w1       // total = total * 31 + i
    umull x3, w1, w1            // k = (uint64_t)i * i
.Lsv_k:
    cmp x3, w19, uxtw
    b.hi .Lsv_next
    strb w6, [x21, x3]
    add x3, x3, w1, uxtw
    b .Lsv_k
.Lsv_next:
    add w1, w1, #1
    b .Lsv_i

.Lsv_done:
    mov x0, x21
    mov x1, x20
    bl drop_bytes
    mov w0, w22

    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #48
    ret

.section .note.GNU-stack,"",@progbits
