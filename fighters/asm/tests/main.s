// Unit test runner: runs all 24 job tests and aborts on mismatch.
.text
.align 2
.global assert_eq
assert_eq:
    cmp w0, w1
    b.eq 1f
    b abort
1:
    ret

.global assert_near
assert_near:
    sub w0, w0, w1
    cmp w0, #0
    cneg w0, w0, lt
    cmp w0, #1
    b.le 1f
    b abort
1:
    ret

.global main
main:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    bl test_base64
    bl test_bigint
    bl test_csv
    bl test_dates
    bl test_digest
    bl test_files
    bl test_json
    bl test_life
    bl test_lru
    bl test_markdown
    bl test_matrix
    bl test_mix
    bl test_nbody
    bl test_parse
    bl test_regex
    bl test_route
    bl test_shapes
    bl test_sieve
    bl test_snapshots
    bl test_sort
    bl test_squeeze
    bl test_trees
    bl test_vm
    bl test_words
    adrp x0, .Lok_msg
    add x0, x0, :lo12:.Lok_msg
    bl puts
    mov w0, #0
    ldp x29, x30, [sp], #16
    ret

.section .rodata
.Lok_msg: .asciz "24 tests passed"
.section .note.GNU-stack,"",@progbits
