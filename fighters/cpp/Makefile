# make dev builds the dev program and its unit tests into build/dev, make release builds into build/release, and
# make test runs the unit tests. The everyday build has the checks of the standard library and the address and
# undefined behaviour sanitizers in, so the tests and the dev program share their object files. The release build
# has none of them. Links use mold when it is installed, and the dev unit tests share one precompiled GoogleTest
# header, so a small edit neither waits for the default linker nor parses the test header again.
# Needs the development packages of GMP, GoogleTest, JSON for Modern C++ and OpenSSL, and mold.
CXXFLAGS = -std=c++23 -Wall -Wextra
DEV = -g -Werror -D_GLIBCXX_ASSERTIONS -fsanitize=address,undefined -fno-sanitize-recover=all
RELEASE = -O2 -DNDEBUG
LDLIBS = -lcrypto -lgmpxx -lgmp
LDFLAGS = $(if $(shell command -v ld.mold 2>/dev/null),-fuse-ld=mold)
JOBS = $(patsubst %.cpp,%.o,$(wildcard jobs/*.cpp))
TESTS = $(patsubst %.cpp,%.o,$(wildcard tests/*.cpp))
# GCC looks for a .gch next to the header it is handed, Clang for a .pch.
ifneq (,$(findstring clang,$(CXX)))
PCH = pch
PCHTESTS = -include-pch build/dev/pch/tests.hpp.pch
else
PCH = gch
PCHTESTS = -include build/dev/pch/tests.hpp
endif

dev: build/dev/arena build/dev/check
release: build/release/arena
test: build/dev/check
	build/dev/check --gtest_brief=1

build/dev/%: CXXFLAGS += $(DEV)
build/release/%: CXXFLAGS += $(RELEASE)

build/dev/arena build/release/arena: build/%/arena: $(addprefix build/%/,main.o $(JOBS))
	$(CXX) $(CXXFLAGS) $(LDFLAGS) $^ $(LDLIBS) -o $@
build/dev/check: $(addprefix build/dev/,$(JOBS) $(TESTS))
	$(CXX) $(CXXFLAGS) $(LDFLAGS) $^ $(LDLIBS) -lgtest -lgtest_main -o $@

# A precompiled header is read only from next to the header it was made from, so both live in build/.
build/dev/pch/tests.hpp: tests/pch.h
	@mkdir -p $(@D)
	cp $< $@
build/dev/pch/tests.hpp.$(PCH): build/dev/pch/tests.hpp
	$(CXX) $(CXXFLAGS) -Ijobs -x c++-header $< -o $@

build/dev/%.o: %.cpp jobs/kit.h
	@mkdir -p $(@D)
	$(CXX) $(CXXFLAGS) -c $< -o $@
$(addprefix build/dev/,$(TESTS)): build/dev/%.o: %.cpp jobs/kit.h build/dev/pch/tests.hpp.$(PCH)
	@mkdir -p $(@D)
	$(CXX) $(CXXFLAGS) -Ijobs $(PCHTESTS) -c $< -o $@
build/release/%.o: %.cpp jobs/kit.h
	@mkdir -p $(@D)
	$(CXX) $(CXXFLAGS) -c $< -o $@

.PHONY: dev release test
