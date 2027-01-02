F = -std=gnu23 -D_GNU_SOURCE -Wall -Wextra
D = -O0 -g -fsanitize=address,undefined -fno-sanitize-recover=all
B = build/dev
K = jobs/kit.h
J = $(wildcard jobs/*.c)
T = $(wildcard tests/*.c)
S = main.c $(J) $(T)
dev: $B/arena
release: build/release/arena
$B/arena: $(J:%.c=$B/%.o) $B/main.o
	$(CC) $(D) $^ -lmd -lm -o $@
build/release/arena: main.c $(J) $K
	@mkdir -p $(@D) && $(CC) $(F) -O3 -DNDEBUG main.c $(J) -l:libmd.a -lm -o $@
$B/%.o: %.c $K
	@mkdir -p $(@D) && $(CC) $(F) $(D) -c $< -o $@
test: $B/check
	$<
$B/check: $(J:%.c=$B/%.o) $(T:%.c=$B/%.o)
	$(CC) $(D) $^ -lmd -lm -o $@
C.gcc = gcc $(F) -Werror -fanalyzer -S $< -o /dev/null
C.clang = clang-tidy --quiet $< -- $(F)
check: $(S:%.c=build/check/%.ok)
build/check/%.ok: %.c $K .clang-tidy
	@mkdir -p $(@D) && $(C.$(CC)) && touch $@
.PHONY: dev release test check
