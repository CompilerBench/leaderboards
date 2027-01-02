"""How a language looks and what it says. None of it touches a result.

Everything comes from two files in the language's own folder: logo.svg and look.json.
They hold data and never code, so a check can say exactly what is wrong with them.
"""
from __future__ import annotations
import json
from pathlib import Path
import re
from xml.etree import ElementTree

from engine import bench

ASSETS = bench.ROOT / "engine/assets"
STYLES = {"entrance": "entrances", "victory": "victories", "defeat": "defeats"}
MOST_MOVES = 6
MOST_BYTES = 40_000
MOST_TAGS = 3  # for one question
MUST_TAG = ("runs", "built", "memory", "style")  # Everybody has an answer to these. Leave out any other that doesn't fit.
FIELDS = {"color", "tile", "paint", "tags", "skins", "moves", "shapes", "lines", "rivals", *STYLES}
SVG = "{http://www.w3.org/2000/svg}"
PATH = r"[Mm][-+0-9.eEMmLlHhVvCcSsQqTtAaZz ,\n]+"

# What a part of a fighter's gear needs. The same rules draw it for everybody, so there is no code to add.
PARTS = {"horn": {"points", "thick"}, "cone": {"at", "wide", "tall"}, "ball": {"at", "wide", "tall"}, "band": {"at", "tall"}, "bar": {"at", "wide", "tall"},
         "tank": {"at", "wide", "tall"}, "panel": {"at", "path"}, "cloth": {"pins", "long"}}
CHOICES = {"side": {"back", "front"}, "paint": {"own", "dark", "glow"}, "move": {"flap", "slide", "burn"}}
EXTRAS = {"part", "side", "out", "pair", "paint", "color", "move", "lean", "deep", "folds", "size", "flare", "wind"}


def need(ok, message):
    if not ok:
        raise ValueError(message)


def listed(names):
    return ", ".join(sorted(names))


def check_color(where, value):
    need(isinstance(value, str) and re.fullmatch(r"#[0-9a-f]{6}", value), f"{where} must be a colour like #c83c1c: {value!r}")
    return value


def check_text(where, value, most):
    need(isinstance(value, str) and 0 < len(value.strip()) and len(value) <= most, f"{where} needs 1 to {most} characters: {value!r}")
    need(not re.search(r"\d", value), f"{where} has a digit. Numbers come from measurements: {value!r}")
    return value


# ---- the logo

def read_logo(path, where):
    """A plain SVG on a 24 by 24 grid: a title that says whose mark it is, and paths. One colour or several."""
    text = path.read_text()
    need(len(text) <= MOST_BYTES, f"{where}: keep it under {MOST_BYTES // 1000} kB")
    need("<!" not in text and "<?" not in text, f"{where}: no comments, doctypes or processing instructions")
    try:
        root = ElementTree.fromstring(text)
    except ElementTree.ParseError as problem:
        raise ValueError(f"{where}: not valid SVG: {problem}") from None
    need(root.tag == f"{SVG}svg" and set(root.attrib) == {"viewBox"}, f"{where}: start with <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"> and nothing more")
    need(root.get("viewBox") == "0 0 24 24", f"{where}: the viewBox must be 0 0 24 24")
    title, parts = "", []
    for node in root:
        if node.tag == f"{SVG}title":
            title = (node.text or "").strip()
            continue
        need(node.tag == f"{SVG}path" and set(node.attrib) == {"d", "fill"} and not len(node), f"{where}: only <title> and <path fill=\"#rrggbb\" d=\"…\"/> are allowed")
        need(re.fullmatch(PATH, node.get("d")), f"{where}: a path has something in it that is not a drawing")
        parts.append([check_color(f"{where}: fill", node.get("fill")), node.get("d")])
    need(title, f"{where}: add a <title> that says whose mark it is")
    need(parts, f"{where}: there is no path in it")
    return parts


def outline(parts):
    """All the pieces as one path. The first m of a path counts from the corner, wherever it ends up."""
    return "".join(f"M0 0{d}" if d[0] == "m" else d for _, d in parts) if len(parts) > 1 else parts[0][1]


def mark(folder, name, tile, where):
    path = folder / name
    if not path.is_file():
        return None
    need(tile, f"{where}: tile is missing. It is the colour behind {name}")
    parts = read_logo(path, f"{path.parent.name}/{name}")
    return {"tile": check_color(f"{where}: tile", tile), "ink": parts[-1][0], "path": outline(parts), **({"parts": parts} if len(parts) > 1 else {})}


# ---- what they wear, throw and say

def check_gear(who, gear, pieces):
    """Turns the name of a piece, or a list of parts, into the parts."""
    if isinstance(gear, str):
        need(gear in pieces, f"{who} wears {gear!r}, which is not in engine/assets/gear.json. There is {listed(pieces)}")
        return pieces[gear]
    for part in gear:
        kind = part.get("part")
        need(kind in PARTS, f"{who} wears an unknown part {kind!r}. There is {listed(PARTS)}")
        missing, unknown = PARTS[kind] - set(part), set(part) - PARTS[kind] - EXTRAS
        need(not missing, f"{who}: a {kind} needs {listed(missing)}")
        need(not unknown, f"{who}: a {kind} has no {listed(unknown)}")
        for key, allowed in CHOICES.items():
            need(key not in part or part[key] in allowed, f"{who}: {key} must be one of {listed(allowed)}")
    return gear


def check_moves(where, moves, effects):
    """Special moves. Which one is thrown is drawn by lot, and never says anything about a stat.

    The words in script and fx are checked by web/tests/motion.test.ts."""
    need(len(moves) <= MOST_MOVES, f"{where}: {len(moves)} moves. {MOST_MOVES} is the most anybody gets")
    out = {}
    for ident, move in moves.items():
        fields = {"name", "feature", "icon", "script", "fx"}
        need(isinstance(move, dict) and set(move) == fields, f"{where}: {ident} needs exactly {listed(fields)}")
        for key, most in (("name", 20), ("feature", 40)):
            check_text(f"{where}: the {key} of {ident}", move[key], most)
        icon = effects["icons"].get(move["icon"], move["icon"])
        need(re.fullmatch(PATH, icon), f"{where}: {ident} uses the icon {move['icon']!r}. There is {listed(effects['icons'])}, or bring your own path")
        need(isinstance(move["fx"], list) and move["fx"] and all(isinstance(line, str) for line in move["fx"]), f"{where}: the fx of {ident} must be a list with at least one line")
        need(isinstance(move["script"], str) and move["script"], f"{where}: the script of {ident} is empty")
        out[ident] = {**move, "icon": icon}
    return out


def check_lines(where, moods, given):
    """Contributors write these lines, so say exactly what is wrong with one."""
    need(isinstance(given, dict), f"{where} must list lines by mood")
    for mood, lines in given.items():
        need(mood in moods, f"{where} uses an unknown mood: {mood}. There is {listed(moods)}")
        need(isinstance(lines, list) and lines, f"{where} {mood} must be a list of lines")
        for line in lines:
            check_text(f"{where} {mood}", line, 64)
            need(not re.search(r"[{}]", re.sub(r"\{(me|them)\}", "", line)), f"{where} {mood} may only use {{me}} and {{them}}: {line!r}")
    return given


def bare(tag):
    """The tag itself. "llvm dev" is one that only its dev builds have, and "hosted rust" says what the compiler is written in."""
    return "hosted" if tag.startswith("hosted ") else tag.removesuffix(" dev")


def check_tags(where, given, known):
    """{question: tags} from the fixed list in engine/assets/tags.json."""
    need(isinstance(given, dict) and set(given) <= set(TAGS), f"{where}: tags answers {listed(TAGS)}, and nothing else")
    for question, tags in given.items():
        need(isinstance(tags, list) and 0 < len(tags) <= MOST_TAGS and all(isinstance(tag, str) for tag in tags), f"{where}: {question} needs a list of 1 to {MOST_TAGS} tags")
        for tag in tags:
            need(tag != "hosted", f"{where}: say what the compiler is written in, such as \"hosted rust\"")
            if tag.startswith("hosted "):
                need(tag[7:] in known, f"{where}: {tag[7:]} is not a fighter, so {tag!r} can't link to it. Leave compiler out")
            need(bare(tag) in TAGS[question], f"{where}: there is no tag {tag!r} for {question}. There is {listed(TAGS[question])}")
        need(len({bare(tag) for tag in tags}) == len(tags), f"{where}: {question} has the same tag twice")
    return given


def tagged(where, shared, skins, kits, known):
    """The tags of every skin: its own answers, and the language's for the rest. Everybody answers MUST_TAG."""
    shared = check_tags(where, shared, known)
    given = {kit: {**shared, **check_tags(f"{where}: the skin {kit}", skins.get(kit, {}).get("tags", {}), known)} for kit in kits}
    if not any(given.values()):
        return {}
    out = {}
    for kit, answers in given.items():
        need(set(answers) >= set(MUST_TAG), f"{where}: the tags of {kit} don't answer {listed(set(MUST_TAG) - set(answers))}")
        every = [tag for question in TAGS for tag in answers.get(question, [])]
        dev = [tag.removesuffix(" dev") for tag in every if tag.endswith(" dev")]
        made = next((tag[7:] for tag in every if tag.startswith("hosted ")), None)
        out[kit] = {"tags": [bare(tag) for tag in every], **({"dev": dev} if dev else {}), **({"made": made} if made else {})}
    return out


def check_rivals(where, lang, rivals, show, known):
    """What two languages say only to each other. Whoever's folder it is in opens the conversation, and then they take turns."""
    out = {}
    for other, talk in rivals.items():
        here = f"{where}: rivals {other}"
        need(other != lang and other in {*known, *show["soon"]}, f"{here} is not a fighter. Add it to soon in engine/assets/showtime.json if it is on its way")
        need(set(talk) <= {"meet", "me", "them"}, f"{here} may only have meet, me and them")
        meet = talk.get("meet", [])
        need(len(meet) % 2 == 0, f"{here}: every line under meet needs an answer")
        sides = {lang: {}, other: {}}
        for who, ident, said in (("me", lang, meet[::2]), ("them", other, meet[1::2])):
            sides[ident] = {**({"meet": said} if said else {}), **talk.get(who, {})}
            check_lines(f"{here} {who}", {*show["anyone"], "meet"}, sides[ident])
        out["+".join(sorted(sides))] = sides
    return out


def check_balloons(balloons, show):
    styles = balloons["styles"]
    need(set(balloons["moods"]) == set(show["anyone"]), "balloons.json: moods must name every mood in showtime.json, and no other")
    for where, names in [*balloons["moods"].items(), *((rule["when"], [rule["style"]]) for rule in balloons["content"])]:
        need(names and not set(names) - set(styles), f"balloons.json: {where} needs styles from the list under styles: {names}")
    return {key: balloons[key] for key in ("styles", "moods", "content")}


# ---- one language

def read(folder, known=None):
    """Everything in one folder, checked and ready for the page."""
    folder = Path(folder)
    lang, where = folder.name, f"{folder.name}/look.json"
    path = folder / "look.json"
    need(not path.is_file() or path.stat().st_size <= MOST_BYTES, f"{where}: keep it under {MOST_BYTES // 1000} kB")
    try:
        given = json.loads(path.read_text()) if path.is_file() else {}
    except json.JSONDecodeError as problem:
        raise ValueError(f"{where}: {problem}") from None
    need(isinstance(given, dict) and set(given) <= FIELDS, f"{where} has no {listed(set(given) - FIELDS)}. There is {listed(FIELDS)}")
    kits = json.loads((folder / "fighter.json").read_text())["skins"]
    logo = mark(folder, "logo.svg", given.get("tile"), where)
    paint = given.get("paint", "tile")
    need(paint in ("tile", "ink"), f"{where}: paint must be tile or ink. It is the part a visitor's own colour goes on")
    skins = {}
    for kit, skin in given.get("skins", {}).items():
        need(kit in kits, f"{where}: there is no skin called {kit}. fighter.json has {listed(kits)}")
        need(set(skin) <= {"color", "gear", "tile", "tags"}, f"{where}: the skin {kit} may only have color, gear, tile and tags")
        if set(skin) == {"tags"}:
            continue  # it runs differently and looks the same
        badge = mark(folder, f"logo-{kit}.svg", skin.get("tile"), f"{where}: the skin {kit}")
        skins[kit] = {"color": check_color(f"{where}: the color of {kit}", skin.get("color")), "wears": check_gear(f"{where}: {kit}", skin.get("gear", []), GEAR),
                      **({"badge": {key: badge[key] for key in ("tile", "ink", "path")}} if badge else {})}
    strays = {p.name for p in folder.glob("*.svg")} - {"logo.svg", *(f"logo-{kit}.svg" for kit, skin in skins.items() if "badge" in skin)}
    need(not strays, f"{lang}: nobody uses {listed(strays)}")
    styles = {key: given[key] for key in STYLES if key in given}
    for key, name in styles.items():
        need(name in SHOWTIME[STYLES[key]], f"{where}: unknown {key} {name!r}. There is {listed(SHOWTIME[STYLES[key]])}")
    shapes = given.get("shapes", {})
    need(all(isinstance(d, str) and re.fullmatch(PATH, d) for d in shapes.values()), f"{where}: shapes must be SVG paths")
    return {"color": check_color(f"{where}: color", given["color"]) if "color" in given else None, "logo": {**logo, "paint": paint} if logo else None, "skins": skins,
            "tags": tagged(where, given.get("tags", {}), given.get("skins", {}), kits, known or everybody()),
            "moves": {"moves": check_moves(where, given.get("moves", {}), EFFECTS), **({"shapes": shapes} if shapes else {})},
            "show": {**styles, **check_lines(f"{where}: lines", SHOWTIME["anyone"], given.get("lines", {}))},
            "rivals": check_rivals(where, lang, given.get("rivals", {}), SHOWTIME, known or everybody())}


def everybody():
    return sorted(p.parent.name for p in bench.HOME.glob("*/fighter.json"))


def load():
    looks = {lang: read(bench.HOME / lang) for lang in everybody()}
    owner = {}
    for lang, look in looks.items():
        for pair in look["rivals"]:
            need(pair not in owner, f"{lang}/look.json: {owner.get(pair)}/look.json already has lines for {pair}. Add yours there")
            owner[pair] = lang
    return looks


EFFECTS = json.loads((ASSETS / "effects.json").read_text())
GEAR = json.loads((ASSETS / "gear.json").read_text())["pieces"]
TAGS = json.loads((ASSETS / "tags.json").read_text())
SHOWTIME = json.loads((ASSETS / "showtime.json").read_text())
for mood, lines in SHOWTIME["anyone"].items():
    check_lines("showtime.json: anyone", {mood}, {mood: lines})
BALLOONS = check_balloons(json.loads((ASSETS / "balloons.json").read_text()), SHOWTIME)
