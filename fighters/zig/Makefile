F=-fsingle-threaded -fstrip -fno-ubsan-rt
J=json bigint digest base64 $(filter-out json bigint digest base64 kit,$(basename $(notdir $(wildcard jobs/*.zig))))
dev: build/d/arena
test: build/d/arena ; build/d/arena --test
build/d/arena: build/d/all.o $(J:%=build/d/%.o) ; zig build-exe $F -femit-bin=$@ $^
build/d/all.o: tests/all.zig main.zig | build/d ; zig build-obj $F -fno-compiler-rt --dep m -Mroot=$< -Mm=main.zig -femit-bin=$@
build/d/%.o: jobs/%.zig tests/%.zig jobs/kit.zig | build/d ; zig build-obj $F -fno-compiler-rt --dep j -Mroot=tests/$*.zig -Mj=$< -femit-bin=$@
build/d: ; mkdir -p $@
