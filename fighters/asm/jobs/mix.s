// mix(seed, steps, unused) -> uint32_t
.text
.align 2
.global mix

mix:
    mov w3, #0                  // i = 0
    ldr w4, =1597334677
    ldr w5, =2654435761
.Lmix_lp:
    cmp w3, w1
    b.hs .Lmix_done
    eor w0, w0, w0, lsr #13
    mul w0, w0, w4
    eor w0, w0, w0, lsr #15
    eor w6, w3, w5
    add w0, w0, w6
    add w3, w3, #1
    b .Lmix_lp
.Lmix_done:
    ret

.section .note.GNU-stack,"",@progbits
