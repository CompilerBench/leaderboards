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
# The pictures show the real game and no number, so new numbers never make them wrong.
# preview.jpg is wide, for every site. card.jpg is what X shows until somebody presses play.
WIDE, SQUARE = "images/preview.jpg", "images/card.jpg"
PICTURE = "Two cubes with boxing gloves in a ring at night, trading insults: Rust in red and Go in blue. Above them: CompilerBench. Programming languages fight it out. Every hit is a measured number."


def address():
    """Where this copy of the site lives. A fork has its own, and its links preview its own page."""
    owner, name = (os.environ.get("GITHUB_REPOSITORY") or roster.REPO.removeprefix("https://github.com/")).split("/")
    return f"https://{owner.lower()}.github.io/{name}/"


def tags(title, about, page="", kind="summary_large_image", type="website", card="?card", home=None):
    """Open Graph for most sites, and X's own for X. `card` is the page a player opens. `home` is the page this one is another view of."""
    site = address()
    named = {"description": about, "twitter:card": kind, "twitter:title": title, "twitter:description": about,
             "twitter:image": site + (SQUARE if kind == "player" else WIDE), "twitter:image:alt": PICTURE}
    if ACCOUNT:
        named["twitter:site"] = ACCOUNT
    if kind == "player":
        named |= {"twitter:player": site + card, "twitter:player:width": SIDE, "twitter:player:height": SIDE}
    graph = {"type": type, "site_name": "CompilerBench", "title": title, "description": about, "url": site + page, "image": site + WIDE,
             "image:type": "image/jpeg", "image:width": 1200, "image:height": 630, "image:alt": PICTURE}
    return "\n".join([*(f'<meta name="{k}" content="{escape(str(v))}">' for k, v in named.items()),
                      *(f'<meta property="og:{k}" content="{escape(str(v))}">' for k, v in graph.items()),
                      f'<link rel="canonical" href="{escape(site + (page if home is None else home))}">'])
