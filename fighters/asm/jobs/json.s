// json(dice, n, unused) -> uint32_t
.text
.align 2

// static uint32_t number(const cJSON *obj, const char *key)
.Ljs_num:
    stp x29, x30, [sp, #-16]!
    mov x29, sp
    bl cJSON_GetObjectItem
    bl cJSON_GetNumberValue
    fcvtzu w0, d0
    ldp x29, x30, [sp], #16
    ret

.global json
json:
    stp x29, x30, [sp, #-64]!
    mov x29, sp
    stp x19, x20, [sp, #16]
    stp x21, x22, [sp, #32]
    stp x23, x24, [sp, #48]
    sub sp, sp, #16             // [sp,#0]=dice(4B), [sp,#8]=word[8]

    str w0, [sp]
    mov w19, w1                 // n

    bl cJSON_CreateArray
    mov x20, x0                 // people

    mov w21, #0                 // id
.Ljs_gen:
    cmp w21, w19
    b.hs .Ljs_ser

    bl cJSON_CreateObject
    mov x22, x0                 // out

    mov x0, x22
    adrp x1, .Ljk_id
    add x1, x1, :lo12:.Ljk_id
    ucvtf d0, w21
    bl cJSON_AddNumberToObject

    mov x0, sp
    add x1, sp, #8
    bl word
    mov x0, x22
    adrp x1, .Ljk_name
    add x1, x1, :lo12:.Ljk_name
    add x2, sp, #8
    bl cJSON_AddStringToObject

    mov x0, sp
    bl roll
    lsr w0, w0, #12
    ucvtf d0, w0
    mov x0, x22
    adrp x1, .Ljk_score
    add x1, x1, :lo12:.Ljk_score
    bl cJSON_AddNumberToObject

    mov x0, sp
    bl roll
    lsr w2, w0, #31
    mov x0, x22
    adrp x1, .Ljk_good
    add x1, x1, :lo12:.Ljk_good
    bl cJSON_AddBoolToObject

    mov x0, x22
    adrp x1, .Ljk_tags
    add x1, x1, :lo12:.Ljk_tags
    bl cJSON_AddArrayToObject
    mov x23, x0                 // tags

    mov x0, sp
    bl roll
    lsr w24, w0, #30            // tag count
.Ljs_tag:
    cbz w24, .Ljs_addp
    sub w24, w24, #1
    mov x0, sp
    add x1, sp, #8
    bl word
    add x0, sp, #8
    bl cJSON_CreateString
    mov x1, x0
    mov x0, x23
    bl cJSON_AddItemToArray
    b .Ljs_tag

.Ljs_addp:
    mov x0, x20
    mov x1, x22
    bl cJSON_AddItemToArray
    add w21, w21, #1
    b .Ljs_gen

.Ljs_ser:
    mov x0, x20
    bl cJSON_PrintUnformatted
    mov x21, x0                 // text
    mov x0, x20
    bl cJSON_Delete
    mov x0, x21
    bl cJSON_Parse
    mov x20, x0                 // parsed people
    mov x0, x21
    bl free

    mov w21, #0                 // total
    ldr x22, [x20, #16]         // p = people->child
.Ljs_sum:
    cbz x22, .Ljs_done

    mov x0, x22
    adrp x1, .Ljk_name
    add x1, x1, :lo12:.Ljk_name
    bl cJSON_GetObjectItem
    bl cJSON_GetStringValue
    bl strlen
    mov w23, w0                 // strlen(name)

    mov x0, x22
    adrp x1, .Ljk_id
    add x1, x1, :lo12:.Ljk_id
    bl .Ljs_num
    mov w1, #31
    madd w21, w21, w1, w0
    add w21, w21, w23

    mov x0, x22
    adrp x1, .Ljk_tags
    add x1, x1, :lo12:.Ljk_tags
    bl cJSON_GetObjectItem
    bl cJSON_GetArraySize
    add w21, w21, w0

    mov x0, x22
    adrp x1, .Ljk_good
    add x1, x1, :lo12:.Ljk_good
    bl cJSON_GetObjectItem
    bl cJSON_IsTrue
    cbz w0, .Ljs_next

    mov x0, x22
    adrp x1, .Ljk_score
    add x1, x1, :lo12:.Ljk_score
    bl .Ljs_num
    add w21, w21, w0

.Ljs_next:
    ldr x22, [x22, #0]          // p = p->next
    b .Ljs_sum

.Ljs_done:
    mov x0, x20
    bl cJSON_Delete
    mov w0, w21

    add sp, sp, #16
    ldp x23, x24, [sp, #48]
    ldp x21, x22, [sp, #32]
    ldp x19, x20, [sp, #16]
    ldp x29, x30, [sp], #64
    ret

.section .rodata
.Ljk_id:    .asciz "id"
.Ljk_name:  .asciz "name"
.Ljk_score: .asciz "score"
.Ljk_good:  .asciz "good"
.Ljk_tags:  .asciz "tags"

.section .note.GNU-stack,"",@progbits
