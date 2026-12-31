// Entry point: reads "job seed a [b]" lines from stdin and prints 8 lowercase hex digits.
.text
.align 2
.global main

main:
    stp x29, x30, [sp, #-48]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    sub sp, sp, #176            // [sp,#0..127]=line, [sp,#128..143]=name, [sp,#144]=used, [sp,#152]=at, [sp,#160..171]=nums[3]

.Lloop:
    mov x0, sp                  // line
    mov w1, #128
    adrp x2, stdin
    ldr x2, [x2, :lo12:stdin]
    bl fgets
    cbz x0, .Ldone

    mov x0, sp                  // line
    adrp x1, .Lfmt_name
    add x1, x1, :lo12:.Lfmt_name
    add x2, sp, #128            // name
    add x3, sp, #144            // &used
    bl sscanf
    cmp w0, #1
    b.ne .Lbad

    ldrsw x0, [sp, #144]        // used
    add x0, sp, x0              // at = line + used
    str x0, [sp, #152]

    mov w19, #0
.Lparse_nums:
    ldr x0, [sp, #152]          // at
    add x1, sp, #152            // &at
    mov w2, #10
    bl strtoul
    add x1, sp, #160
    str w0, [x1, x19, lsl #2]
    add w19, w19, #1
    cmp w19, #3
    b.lt .Lparse_nums

    adrp x19, .Ljobs
    add x19, x19, :lo12:.Ljobs
    mov w20, #24
.Lfind:
    cbz w20, .Lbad
    ldr x0, [x19]
    add x1, sp, #128
    bl strcmp
    cbz w0, .Lfound
    add x19, x19, #16
    sub w20, w20, #1
    b .Lfind

.Lfound:
    ldr x3, [x19, #8]           // job function pointer
    ldr w0, [sp, #160]
    ldr w1, [sp, #164]
    ldr w2, [sp, #168]
    blr x3

    mov w1, w0
    adrp x0, .Lfmt_hex
    add x0, x0, :lo12:.Lfmt_hex
    bl printf
    adrp x0, stdout
    ldr x0, [x0, :lo12:stdout]
    bl fflush
    b .Lloop

.Lbad:
    mov w0, #2
    b .Lret
.Ldone:
    mov w0, #0
.Lret:
    add sp, sp, #176
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #48
    ret

.section .rodata
.Lfmt_name: .asciz "%15s%n"
.Lfmt_hex:  .asciz "%08x\n"

.Ln_base64:    .asciz "base64"
.Ln_bigint:    .asciz "bigint"
.Ln_csv:       .asciz "csv"
.Ln_dates:     .asciz "dates"
.Ln_digest:    .asciz "digest"
.Ln_files:     .asciz "files"
.Ln_json:      .asciz "json"
.Ln_life:      .asciz "life"
.Ln_lru:       .asciz "lru"
.Ln_markdown:  .asciz "markdown"
.Ln_matrix:    .asciz "matrix"
.Ln_mix:       .asciz "mix"
.Ln_nbody:     .asciz "nbody"
.Ln_parse:     .asciz "parse"
.Ln_regex:     .asciz "regex"
.Ln_route:     .asciz "route"
.Ln_shapes:    .asciz "shapes"
.Ln_sieve:     .asciz "sieve"
.Ln_snapshots: .asciz "snapshots"
.Ln_sort:      .asciz "sort"
.Ln_squeeze:   .asciz "squeeze"
.Ln_trees:     .asciz "trees"
.Ln_vm:        .asciz "vm"
.Ln_words:     .asciz "words"

.section .data.rel.ro,"aw",@progbits
.align 3
.Ljobs:
    .quad .Ln_base64,    base64
    .quad .Ln_bigint,    bigint
    .quad .Ln_csv,       csv
    .quad .Ln_dates,     dates
    .quad .Ln_digest,    digest
    .quad .Ln_files,     files
    .quad .Ln_json,      json
    .quad .Ln_life,      life
    .quad .Ln_lru,       lru
    .quad .Ln_markdown,  markdown
    .quad .Ln_matrix,    matrix
    .quad .Ln_mix,       mix
    .quad .Ln_nbody,     nbody
    .quad .Ln_parse,     parse
    .quad .Ln_regex,     regex
    .quad .Ln_route,     route
    .quad .Ln_shapes,    shapes
    .quad .Ln_sieve,     sieve
    .quad .Ln_snapshots, snapshots
    .quad .Ln_sort,      sort
    .quad .Ln_squeeze,   squeeze
    .quad .Ln_trees,     trees
    .quad .Ln_vm,        vm
    .quad .Ln_words,     words

.section .note.GNU-stack,"",@progbits
