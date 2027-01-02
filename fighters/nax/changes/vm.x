mod jobs

import libc

const PROGRAM = `get 0 push 1664525 mul push 1013904223 add set 0
get 0 push 13 shr push 255 and set 2
get 2 load get 0 xor push 5 rot get 2 store
get 1 get 2 load add set 1
get 3 push 4294967295 add set 3
get 3 jump 0 halt`

// What to do, as the place of its name in the list below, and the number behind the name.
type step_t = struct {
    int op
    num arg
}

fn assemble(string program):[step_t] {
    var code = list<step_t>(step_t{}, 0)
    [string;13] names = ['push', 'get', 'set', 'load', 'store', 'add', 'mul', 'xor', 'and', 'shr', 'jump', 'halt', 'rot']
    var rest = libc.strdup(program.to_cstr())
    for rest != null {
        var token = libc.strsep(&rest, ' \n'.to_cstr())
        // A number belongs to the name in front of it.
        if *(token as ptr<u8>) < COLON {
            code[code.len() - 1].arg = libc.atol(token) as num
        } else {
            int op = 0
            for libc.strcmp(token, names[op].to_cstr()) != 0 { op += 1 }
            code.push(step_t{op: op})
        }
    }
    return code
}

fn execute([step_t] code, [num;4] slots):num {
    [num;256] memory = []
    [num;16] stack = []
    int top = 0
    int at = 0
    for true {
        var step = code[at]
        at += 1
        match step.op {
            0 -> {                          // push
                top += 1
                stack[top] = step.arg
            }
            1 -> {                          // get
                top += 1
                stack[top] = slots[step.arg]
            }
            2 -> {                          // set
                slots[step.arg] = stack[top]
                top -= 1
            }
            3 -> { stack[top] = memory[stack[top]] }     // load
            4 -> {                          // store
                memory[stack[top]] = stack[top - 1]
                top -= 2
            }
            10 -> {                          // jump
                if stack[top] > 0 { at = step.arg as int }
                top -= 1
            }
            11 -> { return slots[1] }       // halt
            // The others take two numbers and leave one.
            _ -> {
                num b = stack[top]
                top -= 1
                num a = stack[top]
                stack[top] = match step.op {
                    5 -> a + b              // add
                    6 -> a * b              // mul
                    7 -> a ^ b              // xor
                    8 -> a & b              // and
                    12 -> a << b | a >> (32 - b)    // rot
                    _ -> a >> b             // shr
                }
            }
        }
    }
    return 0
}

fn vm(num seed, num loops, num _):num {
    return execute(assemble(PROGRAM), [seed, 0, 0, loops])
}
