#define PCRE2_CODE_UNIT_WIDTH 8
#include <pcre2.h>

#include "kit.h"

static std::string letter(Dice dice, uint32_t n) {
    static const char *const ends[] = {"com", "org", "net"};
    std::string out;
    for (uint32_t i = 0; i < n; i++) {
        uint32_t kind = dice.roll() >> 30;
        if (i) out += ' ';
        out += dice.word();
        if (kind == 0 || kind == 2) out += std::to_string(dice.roll() >> 20 & 255);
        if (kind == 3) continue;
        out += '@' + dice.word() + '.';
        out += kind == 2 ? "xyz" : ends[dice.roll() % 3];
    }
    return out;
}

static pcre2_code *compile() {
    static const char source[] = "[a-z]+[0-9]+@[a-z]+\\.(?:com|org|net)";
    int error = 0;
    PCRE2_SIZE offset = 0;
    pcre2_code *code = pcre2_compile(reinterpret_cast<PCRE2_SPTR>(source), PCRE2_ZERO_TERMINATED, 0, &error, &offset, nullptr);
    pcre2_jit_compile(code, PCRE2_JIT_COMPLETE);
    return code;
}

uint32_t regex(uint32_t seed, uint32_t n, uint32_t) {
    static const pcre2_code *pattern = compile();
    std::string text = letter({seed}, n);
    uint32_t total = 0;
    PCRE2_SIZE begin = 0;
    pcre2_match_data *match = pcre2_match_data_create_from_pattern(pattern, nullptr);
    while (begin <= text.size()) {
        int found = pcre2_match(pattern, reinterpret_cast<PCRE2_SPTR>(text.data()), text.size(), begin, 0, match, nullptr);
        if (found < 0) break;
        PCRE2_SIZE *span = pcre2_get_ovector_pointer(match);
        PCRE2_SIZE position = span[0], length = span[1] - span[0];
        total = total * 31 + static_cast<uint32_t>(position + length);
        begin = span[1] > span[0] ? span[1] : span[1] + 1;
    }
    pcre2_match_data_free(match);
    return total;
}
