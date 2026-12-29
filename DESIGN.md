# Design

**Idea:** every fragrance has a color, and the color comes from what it smells of. Citrus is yellow, flowers are pink, woods are tan. The app itself is black on white, so the scents do all the coloring.

## Color

The nine note groups each own one color family in `src/domain/palette.ts`. `scripts/merge-research.ts` works out each scent's two most telling groups:

1. Add up its notes by group, giving the middle layer slightly more weight.
2. Divide by how common each group is across the catalog. Without this, almost everything would come out woody, because almost everything contains woods and musk.
3. The strongest group colors the background. The second colors the liquid, so the bottle never disappears into its own background.

| Token | Hex | Use |
|---|---|---|
| Paper | `#ffffff` | Page background |
| Mist | `#f5f2f8` | Quiet areas |
| Line, edge | `#e2dce8`, `#85788f` | Dividers, control borders |
| Ink | `#1d1226` | Text, main buttons, all text on color |
| Soft | `#5f5369` | Secondary text, on white only |
| Leaf, alarm, pop | `#0b6b4a`, `#b3261e`, `#c4125a` | Success, errors, rare emphasis |

`tests/unit/contrast.test.ts` checks text at 4.5:1 or better on white, and ink at 7:1 or better on all nine scent colors.

## Type

- **Bodoni Moda 800** for names, scores and headlines, set big and tight. Perfume labels have used these letters for a century. At this weight they read as a poster, not a wedding invitation.
- **Familjen Grotesk** for everything you tap or read. Nothing is smaller than 13px.
- Sentence case everywhere.

## Signature: the takeover

Two whole colors meet down the middle of the screen, a bottle in each. The one you tap takes over. It appears on the landing page, while ranking, and in matchups.

## Shape and motion

- 28px corners on big panels, 14px on small ones, pills for buttons. No shadows and no gradients in the interface.
- Motion only answers a tap or brings in a new choice. With reduced motion on, choices change without movement.

## Bottles

Drawn in code in `src/domain/bottles/`, to resemble the real bottle in the app's flat style. Well-known shapes are drawn one by one with the pieces in `kit.ts`. The rest are built by `described.ts` from facts such as body, cap and label. Printed names are plain bars, so no logo is copied.

## What changed and why

The first version was a dark brown cabinet with an amber lamp. It was tidy, but every screen looked the same, bottles were small, and dark brown with gold is what every perfume site already does.
