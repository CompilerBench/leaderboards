// files(dice, n, unused) -> uint32_t
.text
.align 2
.global files

files:
    stp x29, x30, [sp, #-48]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    sub sp, sp, #32             // [sp,#0]=dice(4B), [sp,#8..23]=line[16]

    str w0, [sp]
    mov w19, w1                 // n
    mov w20, #0                 // total

    adrp x0, .Lfl_path
    add x0, x0, :lo12:.Lfl_path
    adrp x1, .Lfl_w
    add x1, x1, :lo12:.Lfl_w
    bl fopen
    cbz x0, .Lfl_ret
    mov x21, x0                 // file

.Lfl_wr:
    cbz w19, .Lfl_wclose
    sub w19, w19, #1
    mov x0, sp
    add x1, sp, #8
    bl word
    mov x0, x21
    adrp x1, .Lfl_fmt
    add x1, x1, :lo12:.Lfl_fmt
    add x2, sp, #8
    bl fprintf
    b .Lfl_wr

.Lfl_wclose:
    mov x0, x21
    bl fclose

    adrp x0, .Lfl_path
    add x0, x0, :lo12:.Lfl_path
    adrp x1, .Lfl_r
    add x1, x1, :lo12:.Lfl_r
    bl fopen
    cbz x0, .Lfl_ret
    mov x21, x0

.Lfl_rd:
    add x0, sp, #8
    mov w1, #16
    mov x2, x21
    bl fgets
    cbz x0, .Lfl_rclose
    add x0, sp, #8
    adrp x1, .Lfl_nl
    add x1, x1, :lo12:.Lfl_nl
    bl strcspn
    mov x1, x0
    add x0, sp, #8
    bl fnv
    mov w1, #31
    madd w20, w20, w1, w0
    b .Lfl_rd

.Lfl_rclose:
    mov x0, x21
    bl fclose
    adrp x0, .Lfl_path
    add x0, x0, :lo12:.Lfl_path
    bl remove

.Lfl_ret:
    mov w0, w20
    add sp, sp, #32
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #48
    ret

.section .rodata
.Lfl_path: .asciz "chore.txt"
.Lfl_w:    .asciz "w"
.Lfl_r:    .asciz "r"
.Lfl_fmt:  .asciz "%s\n"
.Lfl_nl:   .asciz "\n"

.section .note.GNU-stack,"",@progbits
