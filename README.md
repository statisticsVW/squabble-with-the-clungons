# Squabble with the Clungons

Tonight's dinner is catered to a refined pallet. You are the pallet.

The other guests are clungons, who are the opposite of a fact. Over five courses they insist that an olive is a shy egg and that soup is weather that came indoors. You answer with facts, on a grid that also keeps the score.

![A wooden pallet in a top hat and monocle argues with Dame Ladle, a blue clungon wearing a soup tureen, beside a four by four grid of facts and garbles](docs/play.png)

## Play

Download [`squabble.html`](squabble.html) and open it in a browser. That one file is the whole game, with nothing to install. It works on phones and with a keyboard. Without an internet connection, it falls back to plainer fonts.

## How to squabble

Each course is seven exchanges. You take a square, then the clungon takes one. The row is how you say it, and the column is what you bring.

| Move | Worth |
|---|---|
| A fact on a square | 1 |
| Fruit, which hangs low in the bottom row | 2 extra |
| A clungon's sore spot: one column, hinted at in their opening line | 1 extra for each of your facts there |
| A line of argument: three in a row, any direction | 3 extra |
| Two lines in parallel | 4 extra |
| Putting a pin in a square, then circling back to it | 1 extra for each exchange you wait |

- **Forget a pin** and it's worth nothing.
- **Think outside the box** once per dinner to turn any garble into a fact.
- **Win a course** for 10 extra magnimity, which is your final score.
- **Garble it** scrambles the text. Play a whole course that way for 5 more.

Clungons score from squares, fruit and lines too, and most have a habit worth planning around. One of them reinvents the wheel.

To win more squabbles, read the [strategy guide](STRATEGY.md), which has spoilers.

How many squabbles you win decides what you're made into. There are six endings, and a result you can copy and share.

![The ending screen: the pallet has become The Insufferable Grand Piano, with a portrait, five small score grids and a button to copy the result](docs/end.png)

## Change it

The game is plain JavaScript with no dependencies. You need [Node.js](https://nodejs.org) only for these scripts.

| File | What's in it |
|---|---|
| `src/engine.js` | The rules, scoring and how clungons choose a square |
| `src/cast.js` | The menu, the clungons and every line of dialogue |
| `src/art.js` | The characters and dishes, drawn as SVG |
| `src/page.html` | The layout and controls |

```sh
node build.mjs   # combine src/ into squabble.html
node test.mjs    # check the rules
node sim.mjs     # play thousands of courses to check the balance
```

Edit the files in `src/`, not `squabble.html`, which the build overwrites.
