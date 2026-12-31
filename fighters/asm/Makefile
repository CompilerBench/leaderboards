# make dev and make release assemble with GNU as into build/dev and build/release,
# and make test runs the 24 unit tests. Dev builds enable guard-page bounds checks.
# Needs binutils, gcc (for linking), and development packages of cJSON, GMP and OpenSSL.
AS = as
LD = gcc -no-pie
LDLIBS = -lcjson -lcrypto -lgmp -lm
SOURCES = main.s $(wildcard jobs/*.s)
TESTS = $(wildcard tests/*.s)

dev release: %: build/%/arena

define build
build/$(1)/arena: $$(SOURCES:%.s=build/$(1)/%.o)
	$$(LD) $$^ $$(LDLIBS) -o $$@
build/$(1)/%.o: %.s
	@mkdir -p $$(@D)
	$$(AS) $(2) $$< -o $$@
endef
$(eval $(call build,dev,--defsym DEV=1 -g))
$(eval $(call build,release,--defsym DEV=0))

test: build/dev/check
	build/dev/check
build/dev/check: $(patsubst %.s,build/dev/%.o,$(wildcard jobs/*.s) $(TESTS))
	$(LD) $^ $(LDLIBS) -o $@

.PHONY: dev release test
