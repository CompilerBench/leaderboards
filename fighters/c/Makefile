F = -std=gnu11 -D_GNU_SOURCE -Wall -Wextra
D = -O0 -g -fsanitize=address,undefined -fno-sanitize-recover=all
J = $(wildcard jobs/*.c)
T = $(wildcard tests/*.c)
dev: build/dev/arena
release: build/release/arena
build/dev/arena: $(J:%.c=build/dev/%.o) build/dev/main.o
	$(CC) $(D) $^ -lm -o $@
build/release/arena: main.c $(J) jobs/kit.h
	@mkdir -p $(@D) && $(CC) $(F) -O3 -DNDEBUG main.c $(J) -lm -o $@
build/dev/%.o: %.c jobs/kit.h
	@mkdir -p $(@D) && $(CC) $(F) $(D) -c $< -o $@
test: build/dev/check
	$<
build/dev/check: $(J:%.c=build/dev/%.o) $(T:%.c=build/dev/%.o)
	$(CC) $(D) $^ -lm -o $@
C.gcc = gcc $(F) -Werror -fanalyzer -fdiagnostics-text-art-charset=none -S $< -o /dev/null
C.clang = clang-tidy --quiet $< -- $(F)
check: $(patsubst %.c,build/check/%.ok,main.c $(J) $(T))
build/check/%.ok: %.c jobs/kit.h .clang-tidy
	@mkdir -p $(@D) && $(C.$(CC)) && touch $@
.PHONY: dev release test check
