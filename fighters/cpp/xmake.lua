-- xmake build of the C++ fighter.
-- `xmake build` builds the dev program (build/dev/arena) and its unit tests (build/dev/check);
-- `xmake build released` builds the release program (build/release/arena).
set_languages("c++23")
add_cxflags("-Wall", "-Wextra", "-Werror")

-- The clang skin sets CB_CLANG=1 in its commands.
if os.getenv("CB_CLANG") == "1" then
    set_toolchains("clang")
end

local dev_flags = {"-g", "-D_GLIBCXX_ASSERTIONS", "-fsanitize=address,undefined", "-fno-sanitize-recover=all"}
local dev_ldflags = {"-fsanitize=address,undefined", "-fno-sanitize-recover=all", "-fuse-ld=mold"}

target("jobs")
    set_kind("static")
    set_default(false)
    set_targetdir("build/dev")
    add_files("jobs/*.cpp")
    add_includedirs("jobs")
    add_cxflags(table.unpack(dev_flags))
    add_links("crypto", "gmpxx", "gmp", "pcre2-8")

target("arena")
    set_kind("binary")
    set_default(true)
    set_targetdir("build/dev")
    add_files("main.cpp")
    add_includedirs("jobs")
    add_cxflags(table.unpack(dev_flags))
    add_deps("jobs")
    add_ldflags(table.unpack(dev_ldflags))

target("check")
    set_kind("binary")
    set_default(true)
    set_targetdir("build/dev")
    add_files("tests/*.cpp")
    set_pcxxheader("tests/pch.h")
    add_includedirs("jobs")
    add_cxflags(table.unpack(dev_flags))
    add_deps("jobs")
    add_links("gtest", "gtest_main")
    add_ldflags(table.unpack(dev_ldflags))

target("jobs_released")
    set_kind("static")
    set_default(false)
    set_targetdir("build/release")
    add_files("jobs/*.cpp")
    add_includedirs("jobs")
    add_cxflags("-O2", "-DNDEBUG")
    add_links("crypto", "gmpxx", "gmp", "pcre2-8")

target("released")
    set_kind("binary")
    set_default(false)
    set_filename("arena")
    set_targetdir("build/release")
    add_files("main.cpp")
    add_includedirs("jobs")
    add_cxflags("-O2", "-DNDEBUG")
    add_deps("jobs_released")
    add_links("mimalloc")
    add_ldflags("-fuse-ld=mold")
