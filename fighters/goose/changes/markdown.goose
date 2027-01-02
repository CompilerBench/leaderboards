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
        } else if kind == 5 {
            out.push('|');
            for _ in 2 + (dice.roll() >> 31) {
                out.push(' ');
                phrase(out, dice);
                out.append(" |");
            }
        }
        if kind < 4 || kind > 5 { phrase(out, dice); }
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
    var inside = "";
    each_split(text, '\n') {
        let around = if it.starts_with("- ") { "ul" } else if it.starts_with("| ") { "table" } else { "" };
        if around != inside {
            if inside != "" { format(out, "</", inside, ">\n"); }
            if around != "" { format(out, "<", around, ">\n"); }
            inside = around;
        }
        if around == "ul" {
            out.append("<li>");
            inline_html(out, it[2..]);
            out.append("</li>\n");
        } else if around == "table" {
            out.append("<tr>");
            each_split(it[2..it.len - 2], " | ") {
                out.append("<td>");
                inline_html(out, it);
                out.append("</td>");
            };
            out.append("</tr>\n");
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
    if inside != "" { format(out, "</", inside, ">\n"); }
    out
}

fn run(_: Job.markdown, dice: Dice&) -> u32 { fnv(render(document(dice))) }
