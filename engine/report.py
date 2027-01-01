"""Writes docs/results/index.html: the same numbers as the game, told plainly, for people who came for the numbers.

One file, no other host, readable without JavaScript and on paper. Every sentence is worked out from the numbers."""
from __future__ import annotations
from html import escape
import json
import math
import random
import statistics

from engine import bench, numbers, roster, score

ASSETS = bench.ROOT / "engine/assets"
RESAMPLES = 200
NAMES = {
    "expressiveness": ("Expressiveness", "Size, repetition and size of changes, combined. The number is the size in tokens"),
    "dev-loop": ("Development loop", "One clean and ten warm runs of the whole CI, each after an edit, added up"),
    "startup": ("Startup", "Time to the first tiny answer, and memory held then"),
    "peak": ("Peak speed", "Twenty jobs after warm-up"),
    "memory": ("Memory", "Extra memory the same jobs need"),
    "disk": ("Disk", "To ship the program, and to develop it"),
}
PARTS = {"size": "Tokens", "boilerplate": "Gzip ratio", "change": "Tokens changed", "session": "1 clean and 10 warm loops", "time": "Time", "memory": "Memory",
         "deploy": "To ship", "development": "To develop", "numbers": "Numbers", "data": "Data", "objects": "Objects", "text-and-tools": "Text and tools", "library": "Library"}
STEPS = (1.05, 1.5, 2, 4, 8, 16, 32)
median = statistics.median


def times(value):
    return f"{value:.2f}×" if value < 1.1 else f"{value:.1f}×" if value < 9.95 else f"{value:,.0f}×"


def heat(ratio):
    return f"h{sum(ratio >= s for s in STEPS)}"


def listed(names):
    return names[0] if len(names) == 1 else ", ".join(names[:-1]) + " and " + names[-1]


class Facts:
    """Everything the page says, worked out once."""

    def __init__(self, measured):
        self.measured, self.cards, self.found = measured, bench.load(), roster.results(measured)
        teams = {}
        for card in self.cards.values():
            teams.setdefault(card["lang"], []).append(card["skin"])
        self.name = {k: c["name"] + (f" ({c['skin']})" if len(teams[c["lang"]]) > 1 else "") for k, c in self.cards.items()}
        self.lang = {k: c["lang"] for k, c in self.cards.items()}
        self.ids = sorted(self.found["parts"], key=lambda k: (-self.found["scores"].get(k, 50), k))
        self.axes = [a for i, a in enumerate(roster.AXES) if any(self.found["loads"][k][i] is not None for k in self.ids)]
        self.rows = {k: roster.rounds(measured, k, self.lang[k]) for k in self.ids}
        self.score = self.found["scores"]
        self.range = self.scores()
        self.more = {k: roster.details(measured, k) for k in self.ids}

    def index(self, axis):
        return list(roster.AXES).index(axis)

    def loads(self, ident, axis):
        return [score.load(p) for p in self.rows[ident][self.index(axis)] if p]

    def scores(self):
        """Fight again from rounds drawn with replacement. Every implementation gets the same rounds, as they were run together."""
        if len({self.lang[k] for k in self.ids}) < 2:
            return {}
        dice, count = random.Random(1), self.measured["rounds"]
        table = {k: [self.loads(k, a) for a in roster.AXES] for k in self.ids}
        seen = {k: [] for k in self.ids}
        for _ in range(RESAMPLES):
            drawn = [dice.randrange(count) for _ in range(count)]
            loads = {k: [median(row[n] for n in drawn) if row else None for row in rows] for k, rows in table.items()}
            for k, value in score.ladder(loads, self.lang, score.usual(loads, self.lang, [self.index(a) for a in roster.FATAL]))[1].items():
                seen[k].append(value)
        cut = round(RESAMPLES * .025)
        return {k: (min(sorted(v)[cut], self.score[k]), max(sorted(v)[-cut - 1], self.score[k])) for k, v in seen.items()}

    def sure(self, ident, axis):
        """Whether it is ahead of every other language by more than the noise."""
        return all(score.sure(self.loads(ident, axis), self.loads(k, axis)) for k in self.ids if self.lang[k] != self.lang[ident])

    def spread(self, axis):
        """How many times the best each one is, with its interval, best first."""
        i = self.index(axis)
        known = [k for k in self.ids if self.found["loads"][k][i] is not None]
        best = min(self.found["loads"][k][i] for k in known)
        out = []
        for k in known:
            low, high = score.interval(self.loads(k, axis)) if self.measured["rounds"] >= score.MIN_ROUNDS else (self.found["loads"][k][i],) * 2
            out.append((k, *(math.exp(v - best) for v in (self.found["loads"][k][i], low, high))))
        return sorted(out, key=lambda r: (r[1], r[0]))


def ticks(low, high):
    """Round numbers for a logarithmic axis."""
    many = [m * 10**e for e in range(-3, 7) for m in (1, 2, 5) if low <= m * 10**e * 1.0001 and m * 10**e <= high * 1.0001]
    if len(many) < 3:
        step = next(s for s in (m * 10**e for e in range(-1, 9) for m in (1, 2, 5)) if (high - low) / s <= 6)
        return [round(n * step, 1) for n in range(math.ceil(low / step), math.floor(high / step) + 1)]
    few = [v for v in many if str(v).lstrip("0.").startswith("1")]
    return few if len(many) > 7 and len(few) > 2 else many


def dots(f, axis):
    """One implementation a row: how many times the best."""
    rows = f.spread(axis)
    top = max(max(r[3] for r in rows) * 1.08, 1.5)
    left, right, wide, step = 150, 76, 560, 24
    tall = 26 + step * len(rows)
    x = lambda v: left + (wide - left - right) * math.log(max(v, 1)) / math.log(top)
    i = f.index(axis)
    out = [f'<svg viewBox="0 0 {wide} {tall}" role="img" aria-label="{escape(NAMES[axis][0])}: times the best, lower is better">']
    for t in [v for v in ticks(1, top) if v >= 1]:
        out.append(f'<line class="grid" x1="{x(t):.1f}" x2="{x(t):.1f}" y1="0" y2="{tall - 20}"/><text class="soft" x="{x(t):.1f}" y="{tall - 5}" text-anchor="middle">{t:g}×</text>')
    for n, (k, at, low, high) in enumerate(rows):
        y = 12 + n * step
        parts = f.found["parts"][k][i]
        tip = "\n".join([f.name[k], f"{times(at)} the best" if at > 1 else "The best here"] + ([f"95% interval {times(max(low, .01))} to {times(high)}"] if high > low else [])
                        + [f"{PARTS[p]}: {roster.shown(v, unit)}{' tokens' if unit == 'tokens' else ''}" for v, (p, unit) in zip(parts, roster.AXES[axis])])
        out.append(f'<rect class="hit" x="0" y="{y - 12}" width="{wide}" height="{step}" data-tip="{escape(tip)}"/><g pointer-events="none"><text x="{left - 12}" y="{y + 4}" text-anchor="end">{escape(f.name[k])}</text>')
        if high > low:
            out.append(f'<line class="span" x1="{x(low):.1f}" x2="{x(high):.1f}" y1="{y}" y2="{y}"/>')
        out.append(f'<circle class="dot" cx="{x(at):.1f}" cy="{y}" r="5"/><text class="soft" x="{wide}" y="{y + 4}" text-anchor="end">{escape(roster.headline(axis, parts))}</text></g>')
    return "".join(out) + "</svg>"


def scatter(f, across, up):
    """Two stats against each other. `across` and `up` are (title, unit, value of an implementation)."""
    wide, tall, left, low, right, top = 560, 400, 52, 44, 24, 14
    spots = {k: (across[2](k), up[2](k)) for k in f.ids}
    spots = {k: v for k, v in spots.items() if None not in v}
    span = lambda n: (min(v[n] for v in spots.values()) / 1.25, max(v[n] for v in spots.values()) * 1.35)
    (x0, x1), (y0, y1) = span(0), span(1)
    x = lambda v: left + (wide - left - right) * math.log(v / x0) / math.log(x1 / x0)
    y = lambda v: tall - low - (tall - low - top) * math.log(v / y0) / math.log(y1 / y0)
    out = [f'<svg viewBox="0 0 {wide} {tall}" role="img" aria-label="{escape(across[0])} against {escape(up[0])}, both logarithmic, lower is better">']
    for t in ticks(x0, x1):
        out.append(f'<line class="grid" x1="{x(t):.1f}" x2="{x(t):.1f}" y1="{top}" y2="{tall - low}"/><text class="soft" x="{x(t):.1f}" y="{tall - low + 16}" text-anchor="middle">{t:,g}</text>')
    for t in ticks(y0, y1):
        out.append(f'<line class="grid" x1="{left}" x2="{wide - right}" y1="{y(t):.1f}" y2="{y(t):.1f}"/><text class="soft" x="{left - 8}" y="{y(t) + 4:.1f}" text-anchor="end">{t:,g}</text>')
    out.append(f'<text class="soft" x="{(left + wide - right) / 2}" y="{tall - 6}" text-anchor="middle">{escape(across[0])}, {across[1]}</text>'
               f'<text class="soft" transform="translate(12 {(tall - low) / 2}) rotate(-90)" text-anchor="middle">{escape(up[0])}, {up[1]}</text>')
    taken = [(x(a) - 7, y(b) - 7, x(a) + 7, y(b) + 7) for a, b in spots.values()]
    marks, labels = [], []
    for k, (a, b) in sorted(spots.items(), key=lambda s: s[1]):
        px, py, w = x(a), y(b), len(f.name[k]) * 6.4
        # The first place where the name covers nobody. If there is none, pointing at the dot still tells.
        for tx, ty in ((px + 10, py + 4), (px - 10 - w, py + 4), (px - w / 2, py - 11), (px - w / 2, py + 20), (px + 8, py - 9), (px + 8, py + 17), (px - 8 - w, py - 9), (px - 8 - w, py + 17)):
            box = (tx - 3, ty - 10, tx + w + 3, ty + 3)
            if box[0] > left and box[2] < wide and box[1] > 0 and box[3] < tall - low and not any(box[0] < o[2] and o[0] < box[2] and box[1] < o[3] and o[1] < box[3] for o in taken):
                taken.append(box)
                labels.append(f'<text x="{tx:.1f}" y="{ty:.1f}">{escape(f.name[k])}</text>')
                break
        tip = f"{f.name[k]}\n{across[0]}: {roster.shown(a, across[1])}\n{up[0]}: {roster.shown(b, up[1])}"
        marks.append(f'<circle class="dot" cx="{px:.1f}" cy="{py:.1f}" r="6"/><circle class="hit" cx="{px:.1f}" cy="{py:.1f}" r="14" data-tip="{escape(tip)}"/>')
    return "".join(out + marks) + f'<g pointer-events="none">{"".join(labels)}</g></svg>'


def standings(f):
    """The one table most people need."""
    low, high = min(r[0] for r in f.range.values()), max(r[1] for r in f.range.values())
    low, high = math.floor(low / 5) * 5, math.ceil(high / 5) * 5
    x = lambda v: 8 + 160 * (v - low) / (high - low or 1)
    heads = "".join(f'<th scope="col"><button type="button">{escape(NAMES[a][0])}</button></th>' for a in f.axes)
    rows = []
    for n, k in enumerate(f.ids, 1):
        a, b = f.range[k]
        cells = ""
        for axis in f.axes:
            i = f.index(axis)
            load, parts = f.found["loads"][k][i], f.found["parts"][k][i]
            best = " class=\"best\"" if f.found["holders"][i] == k else ""
            cells += f'<td{best}{"" if load is None else f" data-v={load}"}>{escape(roster.headline(axis, parts))}</td>'
        plot = (f'<svg viewBox="0 0 176 22" aria-hidden="true"><line class="grid" x1="{x(50):.1f}" x2="{x(50):.1f}" y1="0" y2="22"/>'
                f'<line class="span" x1="{x(a):.1f}" x2="{x(b):.1f}" y1="11" y2="11"/><circle class="dot" cx="{x(f.score[k]):.1f}" cy="11" r="5"/></svg>')
        rows.append(f'<tr><td class="left">{n}</td><th scope="row">{escape(f.name[k])}</th><td data-v="{f.score[k]}"><b>{f.score[k]:.1f}</b><small>{a:.1f} to {b:.1f}</small></td><td class="plot">{plot}</td>{cells}</tr>')
    return (f'<div class="card scroll"><table class="sortable"><thead><tr><th scope="col">#</th><th scope="col" class="left">Implementation</th><th scope="col" data-down="1" aria-sort="descending"><button type="button">Score</button></th>'
            f'<th scope="col">{low} to {high}</th>{heads}</tr></thead><tbody>{"".join(rows)}</tbody></table></div>'
            '<p class="note">Score: the points out of 100 against an average rival, where 50 is even. Below it, the 95% interval. Lower is better in every other column. '
            '★ marks the language that leads the whole metric with statistical support. A column shows the average of its parts, or only the first part when their units differ, so a star is not always next to the lowest number. Expressiveness shows tokens. Select a heading to sort.</p>')


def jobs(f):
    """Twenty jobs, everybody, against the best in each."""
    groups = "".join(f'<th scope="colgroup" colspan="{len(j)}" class="group">{escape(g)}</th>' for g, j in bench.GROUPS.items())
    names = "".join(f'<th scope="col" class="turn">{j}</th>' for j in bench.JOBS)
    tables = ""
    for kind, at, unit in (("warm", 0, "ms"), ("first", 2, "ms"), ("memory", 1, "MiB")):
        best = {j: min(f.more[k]["jobs"][j][at] for k in f.ids) for j in bench.JOBS}
        rows = ""
        for k in f.ids:
            cells = ""
            for j in bench.JOBS:
                value = f.more[k]["jobs"][j][at]
                ratio = value / best[j]
                cells += f'<td class="{heat(ratio)}" data-tip="{escape(f"{f.name[k]}, {j}{chr(10)}{roster.shown(value, unit)}, {times(ratio)} the best")}">{f"{ratio:.1f}" if ratio < 9.95 else f"{ratio:,.0f}"}</td>'
            rows += f'<tr><th scope="row">{escape(f.name[k])}</th>{cells}</tr>'
        tables += f'<table class="heat {kind}"><thead><tr><td></td>{groups}</tr><tr><td></td>{names}</tr></thead><tbody>{rows}</tbody></table>'
    picks = "".join(f'<label><input type="radio" name="kind" value="{v}"{" checked" if v == "warm" else ""}><span>{t}</span></label>' for v, t in (("warm", "After warm-up"), ("first", "First answer"), ("memory", "Memory")))
    key = "".join(f'<i class="h{n}">{t}</i>' for n, t in enumerate(("1", "1.05", "1.5", "2", "4", "8", "16", "32+")))
    return f'<div class="jobs"><div class="pick" role="radiogroup" aria-label="Reading">{picks}</div><div class="card scroll">{tables}</div><p class="key">Times the best: &nbsp;{key}</p></div>'


def duels(f):
    """Every pair. Rows against columns."""
    head = "".join(f'<th scope="col">{escape(f.name[k])}</th>' for k in f.ids)
    rows = ""
    for a in f.ids:
        cells = ""
        for b in f.ids:
            if a == b:
                cells += '<td class="self">–</td>'
                continue
            call = f.found["call"](a, b)
            s = score.match(f.found["loads"][a], f.found["loads"][b], f.found["usual"])["score"]
            tone = f"rgb(var(--{'win' if s > 50 else 'loss'}) / {min(.62, abs(s - 50) / 50):.2f})"
            tip = f"{f.name[a]} against {f.name[b]}\nAhead in {call.count('a')}, behind in {call.count('b')}, level in {call.count('=')}"
            cells += f'<td style="background:{tone}" data-tip="{escape(tip)}">{s:.0f}</td>'
        rows += f'<tr><th scope="row">{escape(f.name[a])}</th>{cells}</tr>'
    return f'<div class="card scroll"><table class="duel"><thead><tr><td></td>{head}</tr></thead><tbody>{rows}</tbody></table></div>'


def readings(f):
    """Every scored number with its interval. The table behind the charts."""
    out = ""
    for axis in f.axes:
        i, kinds = f.index(axis), roster.AXES[axis]
        rows = ""
        for k in f.ids:
            cells = ""
            for n, (part, unit) in enumerate(kinds):
                if f.found["parts"][k][i] is None:
                    cells += "<td>–</td>"
                    continue
                low, high = score.interval([row[n] for row in f.rows[k][i]])
                cells += f"<td>{roster.shown(f.found['parts'][k][i][n], unit)}" + (f"<small>{roster.shown(low, unit)} to {roster.shown(high, unit)}</small>" if high > low else "") + "</td>"
            rows += f'<tr><th scope="row">{escape(f.name[k])}</th>{cells}</tr>'
        head = "".join(f'<th scope="col">{PARTS[p]}</th>' for p, _ in kinds)
        out += f'<h3 style="margin-top:1.6rem">{NAMES[axis][0]}</h3><div class="card scroll"><table><thead><tr><td></td>{head}</tr></thead><tbody>{rows}</tbody></table></div>'
    return f"<details><summary>All scored readings with 95% intervals</summary>{out}</details>"


def extras(f):
    rows = ""
    bonus = roster.bonus(f.measured, f.ids)["values"]
    for k in f.ids:
        m, src = f.more[k], f.measured["code"][f.lang[k]]
        disk = [roster.shown(v, "MiB") for v in m["disk"]] if m["disk"] else ["–"] * 3
        rows += (f'<tr><th scope="row">{escape(f.name[k])}</th><td>{src["lines"]:,}</td><td>{src["tokens"]:,}</td><td>{roster.shown(bonus[k], "MiB")}</td><td>{roster.shown(m["still"], "ms")}</td>'
                 f'<td>{roster.shown(m["release"][0], "ms") if m["release"] else "no such step"}</td><td>{m["cores"]:.2f}</td>' + "".join(f"<td>{d}</td>" for d in disk) + "</tr>")
    heads = ("Lines of source", "Tokens", "Memory of a clean loop", "Loop with no change", "Optimized build", "Processors used", "App", "Runtime", "Toolchain and caches")
    return f'<div class="card scroll"><table><thead><tr><td></td>{"".join(f"<th scope=col>{h}</th>" for h in heads)}</tr></thead><tbody>{rows}</tbody></table></div>'


def findings(f):
    """What a reader should take home. Each line is true for these numbers or it isn't here."""
    out = []
    one, two = f.ids[:2]
    tie = f.range[two][1] >= f.range[one][0]
    enough = f.measured["rounds"] >= score.MIN_ROUNDS
    if not enough:
        out.append(f"<b>{escape(f.name[one])} has the highest score so far</b>, {f.score[one]:.1f}. {escape(f.name[two])} follows with {f.score[two]:.1f}. More rounds can still change that.")
    else:
        out.append(f"<b>{escape(f.name[one])} has the highest score</b>, {f.score[one]:.1f} (95% interval {f.range[one][0]:.1f} to {f.range[one][1]:.1f}). {escape(f.name[two])} follows with {f.score[two]:.1f}. "
                   + ("Their intervals overlap, so these numbers don't settle which of them is ahead." if tie else "Their intervals don't overlap."))
    held = [(a, f.found["holders"][f.index(a)]) for a in f.axes]
    clear = [f"{escape(f.name[k])} in {NAMES[a][0].lower()}" for a, k in held if k and f.sure(k, a)]
    open_ = [NAMES[a][0].lower() for a, k in held if not k or not f.sure(k, a)]
    if clear and enough:
        out.append(f"<b>{len(clear)} of {len(held)} metrics have a clear leader</b>: {listed(clear)}." + (f" In {listed(open_)} the first place is within the noise, so another run could change it." if open_ else ""))
    elif enough:
        out.append("<b>No metric has a clear leader.</b> In each of them the first place is within the noise, so another run could change it.")
    wide = max(f.axes, key=lambda a: f.spread(a)[-1][1])
    first, last = f.spread(wide)[0], f.spread(wide)[-1]
    out.append(f"<b>The widest gap is in {NAMES[wide][0].lower()}</b>: {escape(f.name[last[0]])} is at {times(last[1])} of {escape(f.name[first[0]])}.")
    kin = [(math.exp(abs(f.found["loads"][a][i] - f.found["loads"][b][i])), axis, *sorted((a, b), key=lambda k: f.found["loads"][k][i]))
           for axis in f.axes for i in [f.index(axis)] for a in f.ids for b in f.ids
           if a < b and f.lang[a] == f.lang[b] and f.found["call"](a, b)[i] != "="]
    if kin:
        gap, axis, a, b = max(kin)
        out.append(f"<b>The implementation can matter as much as the language</b>: in {NAMES[axis][0].lower()}, {escape(f.name[a])} is {times(gap)} better than {escape(f.name[b])}, from the same source code.")
    return f'<ul class="found">{"".join(f"<li>{line}</li>" for line in out)}</ul>'


def yardstick(measured):
    """How alike the machines were, from the same small piece of work on each of them."""
    parts = measured["parts"]
    if len(parts) < 2 or any("yardstick" not in part for part in parts.values()):
        return ""
    far, wide = (max(abs(both[n]) for both in numbers.strides(parts).values()) for n in range(len(numbers.YARDSTICK)))
    return f"Every machine also does the same fixed work in every round. In arithmetic, none of them was more than {far:.2%} away from the middle one. In random access to memory it was up to {wide:.0%}, and that changes from round to round on the same machine. "


def method(measured):
    link = f"{roster.REPO}/blob/main/docs/ARENA.md"
    rows = (("Programs", f"{len(bench.JOBS)} timed jobs and {len(bench.CHORES)} everyday chores, written once per language with its standard library first and its most used package second. Every answer is checked against an independent implementation."),
            ("Source size", "Tokens of the source without comments (o200k tokenizer), how far gzip shrinks it, and the tokens touched by eight change requests."),
            ("Development loop", "Change one number, then run everything a developer waits for: type and safety checks, the build, 24 unit tests with the language's own test tool, and the program until it has given 24 right answers. Once from a clean copy, ten more times after new edits, all added up. Languages without a compiler run the type checker their users run."),
            ("Startup", "From starting the process to its first tiny answer, and the memory it holds then."),
            ("Peak speed", "Each job is asked again for at least one second. The reading is the median of the second half, timed from outside the process, so a JIT gets its warm-up."),
            ("Memory", "The most each job needed beyond a program that just started."),
            ("Disk", "What the program and its toolchain add to the same empty Debian image."),
            ("Order", ("Every language had a machine of its own, all with the same processor and system. There, one run at a time: every round runs all of its implementations in a new shuffled order, and every second round runs it backwards. "
                       "A language is measured again when its programs change, so the dates differ: see <a href=\"#setup\">Versions</a>. " + yardstick(measured) + "How busy a shared machine was can still differ, so gaps of a few percent between languages mean little."
                       if measured.get("parts") else "One run at a time. Every round runs everybody in a new shuffled order, and every second round runs it backwards.")),
            ("Differences", f"The better median wins a metric, however small the gap. A leader is called clear only when it is ahead of every other language round by round, with the 95% interval of the median gap on one side and more than {score.BAND:.0%}."),
            ("Score", "In each metric two implementations split 100 points in proportion: the one that needs half as much gets 67, the other 33. The score of a pair is the average over six metrics. "
                      "Development loop, peak and memory count for more when the worse of the two is bad: next to nothing extra below the average of all languages, and in step with the number far above it. So a really bad result there decides the pair, whatever the other metrics say. The other three always count once. "
                      "An overall score is the average against every other language. Twice as good is worth the same in every metric, so a metric where languages differ little, such as source size, moves the score little."),
            ("Interval of a score", f"Bootstrap over rounds, {RESAMPLES} resamples, every one scored again."))
    return f'<dl class="words">{"".join(f"<dt>{a}</dt><dd>{b}</dd>" for a, b in rows)}</dl><p>The <a href="{link}" target="_blank" rel="noopener">full rules</a> are part of the repository, and so is the code that applies them.</p>'


def checks():
    """What stands between a mistake and the program, per language. No checker, no entry."""
    cards = sorted((json.loads(p.read_text()) for p in bench.HOME.glob("*/fighter.json")), key=lambda card: card["name"].lower())
    rows = "".join(f'<tr><th scope="row">{escape(card["name"])}</th><td>{escape(card["safety"]["types"])}</td><td>{escape(card["safety"]["memory"])}</td></tr>' for card in cards)
    return ('<p>To take part, a language must have its types checked before anything runs, by its compiler or by the checker its people really use. '
            'Before the first round, a type mistake and a read past the end of an array are put into every program. Both must be caught, or the language is out.</p>'
            f'<div class="card scroll"><table class="text"><thead><tr><th scope="col">Language</th><th scope="col">What checks types</th><th scope="col">What guards memory</th></tr></thead><tbody>{rows}</tbody></table></div>')


LIMITS = """<ul class="found">
<li>These are small programs. They say little about a large codebase, a server under load or a library you depend on.</li>
<li>One machine, one processor type. Another one can change the order, especially where intervals are close.</li>
<li>Source size, speed and memory all depend on who wrote the program. The entries follow common style and are open to improvement.</li>
<li>When a language's usual library is written in C, its library jobs measure that library. That is what its users get.</li>
<li>The weights are a choice. Six equal metrics suit nobody exactly, so read the columns you care about.</li>
</ul>"""


def setup(f):
    measured = f.measured
    part = {k: p for p in measured.get("parts", {}).values() for k in p["fighters"]}
    def day(k):
        mine = part.get(k, {"finished": measured["finished"], "ci_run": measured["machine"]["ci_run"]})
        date = escape(mine["finished"][:10])
        return f'<td class="left"><a href="{escape(mine["ci_run"])}" target="_blank" rel="noopener">{date}</a></td>' if mine["ci_run"] else f'<td class="left">{date}</td>'
    rows = "".join(f'<tr><th scope="row">{escape(f.name[k])}</th><td class="left">{escape(measured["fighters"][k]["version"])}</td><td class="left">{escape(", ".join(measured["fighters"][k]["packages"]) or "none")}</td>{day(k)}</tr>' for k in f.ids)
    out = f'<div class="card scroll"><table><thead><tr><td></td><th class="left" scope="col">Version</th><th class="left" scope="col">Packages</th><th class="left" scope="col">Measured</th></tr></thead><tbody>{rows}</tbody></table></div>'
    failed = {r["fighter"]: f"round {r['round'] + 1}: {r['error']}" for r in reversed(measured["runs"]) if "error" in r} | measured["absent"]
    if failed:
        lines = "".join(f"<li><b>{escape(f.name.get(k, k))}</b>: {escape(why)}</li>" for k, why in sorted(failed.items()))
        out += f'<h3 style="margin-top:1.6rem">Not measured</h3><p>One wrong answer, crash or timeout and an implementation has no numbers. A missing result is never a zero.</p><ul class="found">{lines}</ul>'
    return out


def frame(title, about, body, measured):
    css, js = (ASSETS / "report.css").read_text(), (ASSETS / "report.js").read_text()
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{escape(title)}</title>
<meta name="description" content="{escape(about)}">
<meta property="og:type" content="article">
<meta property="og:title" content="{escape(title)}">
<meta property="og:description" content="{escape(about)}">
<style>
{css}</style>
</head>
<body>
<header>
<div class="top"><span>CompilerBench</span><button type="button" id="theme">Light or dark</button></div>
{body}
</main>
<footer><p>Code and data: <a href="{roster.REPO}" target="_blank" rel="noopener">{roster.REPO.removeprefix("https://")}</a>. The same numbers as a fighting game: <a href="../index.html">the arena</a>.</p></footer>
<div id="tip" aria-hidden="true"></div>
<script>
{js}</script>
</body>
</html>
"""


def build(measured):
    f = Facts(measured)
    if len({f.lang[k] for k in f.ids}) < 2:
        entries = "".join(f'<tr><th scope="row">{escape(f.name[k])}</th><td class="left">{escape(c["how"])}</td></tr>' for k, c in sorted(f.cards.items(), key=lambda e: f.name[e[0]].lower()))
        return frame("CompilerBench results", "A benchmark of programming language implementations: speed, memory, startup, development loop, source size and disk.", f"""<h1>No results yet</h1>
<p class="lead">The programs and the rules are ready. Nobody has been measured yet, so there are no numbers here.</p>
</header>
<main>
<h2>Implementations</h2><p>These will be measured.</p>
<div class="card scroll"><table><tbody>{entries}</tbody></table></div>
<h2>Method</h2>{method(measured)}
<h2 id="checks">Checks</h2>{checks()}
<h2>Limits</h2>{LIMITS}""", measured)
    host, langs = measured["machine"], len({f.lang[k] for k in f.ids})
    date = measured["finished"][:10]
    title = f"CompilerBench: {len(f.ids)} implementations of {langs} languages, {date}"
    about = f"{f.name[f.ids[0]]} leads with {f.score[f.ids[0]]:.1f}. Speed, memory, startup, development loop, source size and disk, with 95% intervals from {measured['rounds']} rounds."
    where = f'<a href="{escape(host["ci_run"])}" target="_blank" rel="noopener">Public CI run</a>' if host["ci_run"] else "A contributor's computer"
    facts = (("Updated", date), ("Rounds", str(measured["rounds"])), ("Processor", f"{escape(host['cpu'])}, {host['cpus']} thread{'' if host['cpus'] == 1 else 's'}"), ("System", escape(host["system"] + (" in Docker" if host["image"] else ""))), ("Where", where),
             ("Raw data", '<a href="../data/numbers.json">numbers.json</a>'))
    peak = lambda k: roster.mean(f.found["parts"][k][f.index("peak")])
    hold = lambda k: roster.mean(f.found["parts"][k][f.index("memory")])
    size = lambda k: f.found["parts"][k][f.index("expressiveness")][0]
    warm = lambda k: f.found["parts"][k][f.index("dev-loop")][0]
    charts = "".join(f'<section class="card"><h3>{NAMES[a][0]}</h3><p>{NAMES[a][1]}. Times the best, logarithmic.</p>{dots(f, a)}</section>' for a in f.axes)
    start = lambda k: f.found["parts"][k][f.index("startup")][0]
    ship = lambda k: f.found["parts"][k][f.index("disk")][0]
    pairs = ((("Peak speed", "ms", peak), ("Memory", "MiB", hold)), (("Development loop", "ms", warm), ("Peak speed", "ms", peak)), (("Source", "tokens", size), ("Peak speed", "ms", peak)),
             (("Startup", "ms", start), ("Size to ship", "MiB", ship)) if "disk" in f.axes else (("Startup", "ms", start), ("Peak speed", "ms", peak)))
    trades = "".join(f'<section class="card"><h3>{a[0]} and {b[0][0].lower() + b[0][1:]}</h3><p>Lower left is better.</p>{scatter(f, a, b)}</section>' for a, b in pairs)
    away = "" if host["ci_run"] else '<p class="warn"><b>Not from CI.</b> These numbers come from a contributor\'s own computer. Treat them as a preview.</p>'
    if measured["rounds"] < score.MIN_ROUNDS:
        away += f'<p class="warn"><b>Trial numbers.</b> Only {measured["rounds"]} round{"" if measured["rounds"] == 1 else "s"} so far, too few for a 95% interval. Treat small gaps and close places as open.</p>'
    return frame(title, about, f"""<h1>How {langs} programming languages compare</h1>
<p class="lead">{len(f.ids)} implementations ran the same {len(bench.JOBS)} jobs on {"machines of the same kind" if measured.get("parts") else "the same machine"}. This page shows how fast they are, what they cost to run, and what they cost to develop with.</p>
<dl class="facts">{"".join(f"<div><dt>{a}</dt><dd>{b}</dd></div>" for a, b in facts)}</dl>{away}
</header>
<main>
<h2>Main findings</h2>{findings(f)}
<h2 id="standings">Overall</h2>{standings(f)}
<h2 id="metrics">Metric by metric</h2>
<p>Each dot is a median over {measured['rounds']} rounds, and the line through it is its 95% interval. Where you see no line, the interval is narrower than the dot or the reading can't vary. The number on the right is the value in its own unit.</p>
<div class="six">{charts}</div>
{readings(f)}
<h2 id="jobs">Job by job</h2>
<p>How many times the best result each implementation needed. 1.0 is the best in that column.</p>
{jobs(f)}
<h2 id="tradeoffs">Trade-offs</h2>
<p>Few implementations are good at everything. These charts show what is given up for what.</p>
<div class="two">{trades}</div>
<h2 id="pairs">Head to head</h2>
<p>The score of the row against the column. 50 is even. Blue rows are ahead, red rows are behind.</p>
{duels(f)}
<h2 id="extras">Also measured, not scored</h2>
{extras(f)}
<h2 id="method">Method</h2>{method(measured)}
<h2 id="checks">Checks</h2>{checks()}
<h2 id="limits">Limits</h2>{LIMITS}
<h2 id="setup">Versions</h2>{setup(f)}
<h2 id="again">Run it yourself</h2>
<pre>git clone {roster.REPO}
cd leaderboards
python3 arena.py verify
python3 arena.py fight --docker --out mine.json</pre>
<p class="note"><code>verify</code> works out every published answer again. <code>fight</code> needs Docker and runs the programs of all entries.</p>""", measured)
