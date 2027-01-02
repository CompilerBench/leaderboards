mod jobs

import libc

fn files(num dice, num n, num _):num {
    var path = 'chore.txt'.to_cstr()
    var out = text(n * 7)
    for i in 0..n {
        out.word(dice.word())
        out.push(NEWLINE)
    }
    var file = libc.fopen(path, 'w+'.to_cstr())
    libc.fputs(out.view().to_cstr(), file)
    libc.rewind(file)
    // Read back into the place where it was.
    libc.fread(&out[0] as anyptr, 1, out.len() as u64, file)
    libc.fclose(file)
    libc.remove(path)
    var lines = reader_t{text: out.view()}
    num total = 0
    for i in 0..n { total.fold(lines.until(NEWLINE).hash()) }
    return total
}
