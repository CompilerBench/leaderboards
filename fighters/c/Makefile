F = -std=gnu23 -D_GNU_SOURCE -Wall -Wextra
D = -O0 -g -fsanitize=address,undefined -fno-sanitize-recover=all
B = build/dev
J = $(wildcard jobs/*.c)
T = $(wildcard tests/*.c)
O = $(J:%.c=$B/%.o)
dev: $B/arena
$B/arena: $O $B/main.o ; $(CC) $(D) $^ -lmd -lm -o $@
test: $B/t ; $<
$B/t: $O $(T:%.c=$B/%.o) ; $(CC) $(D) $^ -lmd -lm -o $@
$B/%.o: %.c jobs/kit.h ; mkdir -p $(@D) && $(CC) $(F) $(D) -c $< -o $@
release: ; mkdir -p build/release && $(CC) $(F) -O3 -DNDEBUG main.c $(J) -l:libmd.a -lm -o build/release/arena
C.gcc = gcc $(F) -Werror -fanalyzer -S $< -o /dev/null
C.clang = clang-tidy --quiet $< -- $(F)
check: $(patsubst %.c,build/c/%.ok,main.c $(J) $(T))
build/c/%.ok: %.c jobs/kit.h .clang-tidy ; mkdir -p $(@D) && $(C.$(CC)) && touch $@
.PHONY: dev release test check
