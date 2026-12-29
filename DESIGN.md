# Design

**Idea:** a wooden cabinet with a lamp inside it. Bottles stand on real shelf edges, light pools behind them, and whatever you choose is what gets lit.

## Type

- **Bodoni Moda** for names, scores and big questions. High-contrast Didone letters are what perfume labels have used for a century. Never below 18px, because its thin strokes disappear.
- **Familjen Grotesk** for everything you tap or read. Plain, slightly quirky, clear at small sizes. Body is 16px, the smallest text is 13px.
- Sentence case everywhere. No spaced-out capital labels.

## Palette

| Name | Hex | Use |
|---|---|---|
| Cabinet | `#1c110f` | Page background |
| Alcove | `#2a1a16` | Raised areas, inputs |
| Plank | `#4a2f25` | Shelf edges, borders |
| Linen | `#f6e9d6` | Main text |
| Smoke | `#c9b09a` | Secondary text |
| Lamp | `#ffb84d` | The one action color, and "loved" |
| Patina | `#8fcdb8` | "Fine", ownership, success |
| Rosewood | `#f0917f` | "Didn't like", errors, deletion |

Text pairs are checked for at least 4.5:1 contrast by `tests/unit/contrast.test.ts`.

## Space and shape

- 4px base. Steps: 4, 8, 12, 16, 24, 32, 48, 72.
- Corners: 4px for tags and inputs, 999px for main buttons only. Shelves have square ends.
- Tap targets are at least 44px.
- Lists sit on hairlines or planks, not inside floating cards.

## Signature: the lamp

One warm glow, used only to mean "this one". It sits behind the bottle you pick in a matchup, your number one, and the active tab. The background has no decorative gradient.

## The cabinet

Matchups happen in two compartments of a cabinet, with a post between them and one shelf below. The cabinet stays still between questions and only the bottles change.

## Motion

- Picking a bottle: it rises and its lamp comes on while the other dims, then the next one slides in. 260ms.
- Nothing else moves on its own. With reduced motion on, choices change by brightness only.

## Bottles

Drawn in code by `src/domain/bottle.ts`. The slug picks a silhouette, shoulder, cap, liquid color and fill level, so each fragrance always gets the same bottle. Shapes are abstract and carry no logos or lettering.

## Design rounds

**Round 1.** The share image's lamp had hard square edges and a dark centre. Bottles hovered above shelves and looked small. Matchups floated in empty space on two broken shelves. Dark caps vanished. The phone list started too low. Fixed with a drawn lamp, tighter bottle crops, the cabinet, lighter caps and a shorter header. New visitors now see familiar names first.

**Round 2.** The whole matchup faded out between pairs, so now only the bottles move. Desktop landing bottles were squeezed. The share preview had no visible edge.

**Still could be better.** Bottles in the same colour family can look alike in long lists. Landing on a large desktop is sparse.
