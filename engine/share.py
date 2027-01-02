"""What a link to the site looks like when somebody shares it: the tags that other sites read to preview a page."""
from __future__ import annotations
from html import escape
import os

from engine import roster

# The kind of card X shows for a link to the game. "player" plays the game inside the post.
# "summary_large_image" shows the wide picture as a link.
GAME = "player"
# The X account the card is credited to, as `@name`. Empty: no credit.
ACCOUNT = ""
SIDE = 480  # X gives a player a box of this shape
# These two show the real game and no number, so new numbers never make them wrong.
# preview.jpg is wide, for every site. card.jpg is what X shows until somebody presses play.
WIDE, SQUARE = "images/preview.jpg", "images/card.jpg"
# web/pictures.mjs takes two pictures of every language when the site is built. Without them, its links show the pictures above.
# The wide one has its radar and its grades, so it is taken again with every new number. Sites may keep an old copy.
FIGHTER = "images/fighters/{}-{}.jpg"
ICON = '<link rel="icon" href="{0}images/icon.png" sizes="180x180" type="image/png">\n<link rel="icon" href="{0}images/icon.svg" sizes="any" type="image/svg+xml">\n<link rel="apple-touch-icon" href="{0}images/icon.png">'  # {0} leads to the start of the site
PICTURE = "Two cubes with boxing gloves in a ring at night, trading insults: Rust in red and Go in blue. Above them: CompilerBench. Programming languages fight it out. Every hit is a measured number."


def address():
    """Where this copy of the site lives. A fork has its own, and its links preview its own page."""
    owner, name = (os.environ.get("GITHUB_REPOSITORY") or roster.REPO.removeprefix("https://github.com/")).split("/")
    return f"https://{owner.lower()}.github.io/{name}/"


def pictures(lang=None, name=None, rated=False):
    """(wide, square, what is on them) for a language, or for the whole game. `rated`: say that the wide one shows its grades."""
    wide, square = (FIGHTER.format(lang, shape) for shape in ("wide", "square"))
    if lang and all((roster.bench.ROOT / "docs" / p).exists() for p in (wide, square)):
        beside = f"{name}, and a radar chart with its six grades" if rated else name
        return wide, square, f"The {name} fighter: a cube with boxing gloves and the {name} logo, alone in the ring. Next to it: {beside}. Think yours hits harder?"
    return WIDE, SQUARE, PICTURE


def tags(title, about, page="", kind="summary_large_image", type="website", card="?card", home=None, star=(None, None)):
    """Open Graph for most sites, and X's own for X. `card` is the page a player opens. `home` is the page this one is another view of. `star` is the language it is about: its id, its name and whether it has numbers."""
    site = address()
    wide, square, picture = pictures(*star)
    named = {"description": about, "twitter:card": kind, "twitter:title": title, "twitter:description": about,
             "twitter:image": site + (square if kind == "player" else wide), "twitter:image:alt": picture}
    if ACCOUNT:
        named["twitter:site"] = ACCOUNT
    if kind == "player":
        named |= {"twitter:player": site + card, "twitter:player:width": SIDE, "twitter:player:height": SIDE}
    graph = {"type": type, "site_name": "CompilerBench", "title": title, "description": about, "url": site + page, "image": site + wide,
             "image:type": "image/jpeg", "image:width": 1200, "image:height": 630, "image:alt": picture}
    return "\n".join([*(f'<meta name="{k}" content="{escape(str(v))}">' for k, v in named.items()),
                      *(f'<meta property="og:{k}" content="{escape(str(v))}">' for k, v in graph.items()),
                      f'<link rel="canonical" href="{escape(site + (page if home is None else home))}">'])
