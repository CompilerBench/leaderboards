mod jobs

import libc

fn dates(num dice, num n, num _):num {
    num total = 0
    for i in 0..n {
        var start = (dice.roll() % 40000 * 86400) as libc.time_t
        var day = libc.tm{}
        libc.gmtime_r(&start, &day)
        // A date, a blank and the day of the week: twelve bytes and a 0.
        var out = text(16)
        libc.strftime(out.more(12) as libc.cstr, 16, '%Y-%m-%d %u'.to_cstr(), &day)
        day = libc.tm{}
        libc.strptime(out.view().to_cstr(), '%Y-%m-%d'.to_cstr(), &day)
        if libc.timegm(&day) != start { return 0 }
        total.fold(out.view().hash())
    }
    return total
}
