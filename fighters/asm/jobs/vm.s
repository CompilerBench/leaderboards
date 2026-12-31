// vm(seed, loops, unused) -> uint32_t
// Step (8 bytes): [0]=uint32_t op, [4]=uint32_t arg
// Ops: 0=halt, 1=push, 2=get, 3=set, 4=load, 5=jump, 6=store, 7=add, 8=mul, 9=xor, 10=and, 11=shr
.text
.align 2
.global vm

vm:
    stp x29, x30, [sp, #-64]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    stp x23, x24, [sp, #48]
    // Stack frame:
    //   [sp,#0..15]      slots[4]
    //   [sp,#16..31]     token[16]
    //   [sp,#32]         used (4B)
    //   [sp,#40]         end (8B)
    //   [sp,#48..559]    code[64] (512B)
    //   [sp,#560..815]   stack[64] (256B)
    //   [sp,#816..1839]  memory[256] (1024B)
    sub sp, sp, #1840

    str w0, [sp, #0]            // slots[0] = seed
    str wzr, [sp, #4]           // slots[1] = 0
    str wzr, [sp, #8]           // slots[2] = 0
    str w1, [sp, #12]           // slots[3] = loops

    // Zero code, stack, memory
    add x0, sp, #48
    mov w1, #0
    mov x2, #1792
    bl memset

    // Assemble program into code[64]
    adrp x19, .Lvm_prog
    add x19, x19, :lo12:.Lvm_prog
    add x20, sp, #48            // code cursor
    adrp x21, .Lvm_names
    add x21, x21, :lo12:.Lvm_names

.Lvm_asm:
    mov x0, x19
    adrp x1, .Lvm_fmt
    add x1, x1, :lo12:.Lvm_fmt
    add x2, sp, #16             // token
    add x3, sp, #32             // &used
    bl sscanf
    cmp w0, #1
    b.ne .Lvm_run

    mov w22, #11                // OPS - 1
.Lvm_op:
    cbz w22, .Lvm_op_done
    ldr x0, [x21, x22, lsl #3]
    add x1, sp, #16
    bl strcmp
    cbz w0, .Lvm_op_done
    sub w22, w22, #1
    b .Lvm_op
.Lvm_op_done:
    ldrsw x0, [sp, #32]
    add x0, x19, x0
    add x1, sp, #40             // &end
    mov w2, #10
    bl strtoul
    stp w22, w0, [x20], #8
    ldr x19, [sp, #40]
    b .Lvm_asm

.Lvm_run:
    add x19, sp, #48            // code base
    mov x20, x19                // at = code
    add x21, sp, #560           // stack
    add x22, sp, #816           // memory
    mov x23, sp                 // slots
    mov w24, #0                 // top = 0

.Lvm_exec:
    ldp w0, w1, [x20], #8       // op, arg
    cbz w0, .Lvm_halt
    cmp w0, #1
    b.eq .Lop_push
    cmp w0, #2
    b.eq .Lop_get
    cmp w0, #3
    b.eq .Lop_set
    cmp w0, #4
    b.eq .Lop_load
    cmp w0, #5
    b.eq .Lop_jump
    cmp w0, #6
    b.eq .Lop_store
    cmp w0, #7
    b.eq .Lop_add
    cmp w0, #8
    b.eq .Lop_mul
    cmp w0, #9
    b.eq .Lop_xor
    cmp w0, #10
    b.eq .Lop_and
    // 11 = shr
    sub w24, w24, #1
    ldr w2, [x21, x24, lsl #2]
    sub w3, w24, #1
    ldr w4, [x21, x3, lsl #2]
    lsr w4, w4, w2
    str w4, [x21, x3, lsl #2]
    b .Lvm_exec

.Lop_push:
    str w1, [x21, x24, lsl #2]
    add w24, w24, #1
    b .Lvm_exec
.Lop_get:
    ldr w2, [x23, x1, lsl #2]
    str w2, [x21, x24, lsl #2]
    add w24, w24, #1
    b .Lvm_exec
.Lop_set:
    sub w24, w24, #1
    ldr w2, [x21, x24, lsl #2]
    str w2, [x23, x1, lsl #2]
    b .Lvm_exec
.Lop_load:
    sub w3, w24, #1
    ldr w2, [x21, x3, lsl #2]
    ldr w2, [x22, x2, lsl #2]
    str w2, [x21, x3, lsl #2]
    b .Lvm_exec
.Lop_jump:
    sub w24, w24, #1
    ldr w2, [x21, x24, lsl #2]
    cbz w2, .Lvm_exec
    add x20, x19, x1, lsl #3
    b .Lvm_exec
.Lop_store:
    sub w24, w24, #2
    ldr w2, [x21, x24, lsl #2]
    add w3, w24, #1
    ldr w4, [x21, x3, lsl #2]
    str w2, [x22, x4, lsl #2]
    b .Lvm_exec
.Lop_add:
    sub w24, w24, #1
    ldr w2, [x21, x24, lsl #2]
    sub w3, w24, #1
    ldr w4, [x21, x3, lsl #2]
    add w4, w4, w2
    str w4, [x21, x3, lsl #2]
    b .Lvm_exec
.Lop_mul:
    sub w24, w24, #1
    ldr w2, [x21, x24, lsl #2]
    sub w3, w24, #1
    ldr w4, [x21, x3, lsl #2]
    mul w4, w4, w2
    str w4, [x21, x3, lsl #2]
    b .Lvm_exec
.Lop_xor:
    sub w24, w24, #1
    ldr w2, [x21, x24, lsl #2]
    sub w3, w24, #1
    ldr w4, [x21, x3, lsl #2]
    eor w4, w4, w2
    str w4, [x21, x3, lsl #2]
    b .Lvm_exec
.Lop_and:
    sub w24, w24, #1
    ldr w2, [x21, x24, lsl #2]
    sub w3, w24, #1
    ldr w4, [x21, x3, lsl #2]
    and w4, w4, w2
    str w4, [x21, x3, lsl #2]
    b .Lvm_exec

.Lvm_halt:
    ldr w0, [x23, #4]           // slots[1]
    add sp, sp, #1840
    ldp x23, x24, [sp, #48]
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #64
    ret

.section .rodata
.Lvm_fmt:  .asciz "%15s%n"
.Lvm_prog:
    .ascii "get 0 push 1664525 mul push 1013904223 add set 0 "
    .ascii "get 0 push 13 shr push 255 and set 2 "
    .ascii "get 2 load get 0 xor get 2 store "
    .ascii "get 1 get 2 load add set 1 "
    .ascii "get 3 push 4294967295 add set 3 "
    .asciz "get 3 jump 0 halt "

.Lo_halt:  .asciz "halt"
.Lo_push:  .asciz "push"
.Lo_get:   .asciz "get"
.Lo_set:   .asciz "set"
.Lo_load:  .asciz "load"
.Lo_jump:  .asciz "jump"
.Lo_store: .asciz "store"
.Lo_add:   .asciz "add"
.Lo_mul:   .asciz "mul"
.Lo_xor:   .asciz "xor"
.Lo_and:   .asciz "and"
.Lo_shr:   .asciz "shr"

.section .data.rel.ro,"aw",@progbits
.align 3
.Lvm_names:
    .quad .Lo_halt, .Lo_push, .Lo_get, .Lo_set, .Lo_load, .Lo_jump
    .quad .Lo_store, .Lo_add, .Lo_mul, .Lo_xor, .Lo_and, .Lo_shr

.section .note.GNU-stack,"",@progbits
