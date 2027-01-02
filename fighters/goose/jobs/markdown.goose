import .kit;

fn phrase(out: u8[>..]&, dice: Dice&) {
    for i in 3 + (dice.roll() >> 29) {
        if i > 0 { out.push(' '); }
        match dice.roll() >> 28 {
            0 => { format(out, "**", dice.word(), "**"); },
            1 => { format(out, "`", dice.word(), "`"); },
            2 => { out.push('<'); },
            3 => { out.push('&'); },
            _ => { format(out, dice.word()); },
        }
    }
}

fn document(dice: Dice&) -> u8[>..] {
    var out: u8[>..] = [];
    for i in dice.n {
        if i > 0 { out.push('\n'); }
        let kind = dice.roll() >> 29;
        if kind == 0 {
            out.push_n('#', 1 + (dice.roll() >> 30) % 3);
            out.push(' ');
        } else if kind < 4 {
            out.append("- ");
        }
        if kind != 4 { phrase(out, dice); }
    }
    out
}

fn inline_html(out: u8[>..]&, text: u8[:]) {
    var bold = false;
    var code = false;
    var at = 0;
    while at < text.len {
        let c = text[at];
        if text[at..].starts_with("**") {
            bold = !bold;
            out.append(if bold { "<b>" } else { "</b>" });
            at++;
        } else if c == '`' {
            code = !code;
            out.append(if code { "<code>" } else { "</code>" });
        } else if c == '<' {
            out.append("&lt;");
        } else if c == '&' {
            out.append("&amp;");
        } else {
            out.push(c);
        }
        at++;
    }
}

fn render(text: u8[:]) -> u8[>..] {
    var out: u8[>..] = [];
    var listed = false;
    each_split(text, '\n') {
        let item = it.starts_with("- ");
        if item != listed {
            out.append(if item { "<ul>\n" } else { "</ul>\n" });
            listed = item;
        }
        if item {
            out.append("<li>");
            inline_html(out, it[2..]);
            out.append("</li>\n");
        } else if it.starts_with("#") {
            let level = it.position(' ');
            format(out, "<h", level, ">");
            inline_html(out, it[level + 1..]);
            format(out, "</h", level, ">\n");
        } else if it.len > 0 {
            out.append("<p>");
            inline_html(out, it);
            out.append("</p>\n");
        }
    };
    if listed { out.append("</ul>\n"); }
    out
}

fn run(_: Job.markdown, dice: Dice&) -> u32 { fnv(render(document(dice))) }
