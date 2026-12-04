# Nasza kuchnia — business requirements

What the site must do. Business requirements only; the engineering docs
([docs/standards/](../docs/standards/)) say how. This file is the overview; each area's
requirements are in its own file (§ Requirements).

## Purpose

A family cookbook: the recipes the family cooks or wants to cook, written down so that any day
someone can pick one — the handwritten recipe notebook as a site. Dinners, soups, breakfasts,
desserts, snacks for guests, school lunch boxes. Name: **Nasza kuchnia**, at `kuchnia.jakub.page`.

The product is what this spec lists; anything else is out of scope until added here.

## Users

- **The family**, adults and children, and **friends** a recipe is shared with.
- **In the kitchen, on a phone, with wet hands**; on a tablet; at a desk planning the week.
- **The owners**: the owner's wife runs the site day to day and has the final word on what it
  becomes; recipes reach it through the owners (§ How recipes get in).

## Principles

1. **The recipe first.** Nothing between a recipe's title and its ingredients that the cook does
   not need on the day. Tips and notes come after the steps and stay short — never a wall of text.
2. **The family's recipes.** Every amount and step is the family's own, or a draft from the web,
   rewritten in the site's own words, marked „Do sprawdzenia” with its sources named until the
   family cooks and corrects it.
3. **A notebook, not a magazine.** No ads, shop, affiliate links, brands, health or diet claims,
   calorie counts or nutrition advice.
4. **Facts are sourced.** Food safety, storage times, history and measures name their source, or
   say plainly that it is how the family does it; a fact with neither is left out.
5. **Private.** Nothing a visitor ticks, types or saves leaves their device. No accounts, tracking
   or cookies. The site is not listed by search engines; it is found by its address.
6. **Complete on arrival.** Every page reads and prints without its interactive parts; they only
   add to it.
7. **Polish.** Every word a visitor sees, and every address, is Polish.
8. **For every reader.** Text that grows with the browser's settings, high contrast, a word on
   every control, usable by keyboard and screen reader, from a 320 px wide phone up.

## Constraints

- **A static site**: every page is prepared in advance; interactive parts run in the visitor's
  browser, only where needed. No server, no accounts.
- **Current browsers only**: the latest Chrome, Edge, Firefox and Safari, on computers and phones.
- **Fast on a phone on mobile data**: a page opens in a moment, with nothing to install.
- **Free to run**: hosting within a free plan; no paid service the site depends on.

## The look

A family notebook: light paper, ink-blue headings and controls, a red margin line, a large, clear
typeface; a dark version for the evening. A colour or an icon never carries meaning without a word
beside it.

## Site map

| Page          | Holds                                                                                    | Area       |
| ------------- | ---------------------------------------------------------------------------------------- | ---------- |
| Strona główna | What the site is, the way into the list, recommended recipes                             | SITE       |
| Przepisy      | Every recipe: orders, filters, search, „Co mam w domu?”                                  | LIST       |
| A recipe      | The recipe itself                                                                        | RECIPE     |
| Narzędzia     | Converters, the shopping list, the week's plan                                           | TOOL, COOK |
| Baza wiedzy   | Freezing, substitutions, techniques, Słowniczek, what can go wrong, safety, why it works | KNOW       |
| Składniki     | A page per ingredient and the recipes that use it                                        | INGR       |
| Sprzęt        | The family's kitchen kit and what it is used for                                         | KIT        |
| Śniadaniówki  | School lunch boxes                                                                       | LUNCH      |
| O stronie     | Whose recipes, where the drafts come from                                                | SITE       |
| Prywatność    | What the host sees of a visit; that nothing is collected                                 | SITE       |

## Requirements

| Area                   | File                                   | Covers                                                                                         |
| ---------------------- | -------------------------------------- | ---------------------------------------------------------------------------------------------- |
| RECIPE                 | [recipe-page.md](recipe-page.md)       | The recipe page: facts, ingredients, steps, tips, scaling, timer, screen on, notes, two prints |
| LIST                   | [recipe-list.md](recipe-list.md)       | Finding a recipe: two orders, „Co mam w domu?”, filters, search, leftovers, „Chcemy spróbować” |
| COOK                   | [cooking.md](cooking.md)               | The shopping list, the week's plan, the calendar, labels                                       |
| TOOL                   | [tools.md](tools.md)                   | Another tin or pot, kitchen measures                                                           |
| KNOW, INGR, KIT, LUNCH | [sections.md](sections.md)             | Baza wiedzy, Składniki, Sprzęt, Śniadaniówki                                                   |
| MACH                   | [machines.md](machines.md)             | Thermomix, Lidlomix, other kit, Cookidoo, shopping-list apps                                   |
| SITE                   | [site.md](site.md)                     | Home page, light and dark look, whose site, O stronie, Prywatność, menu                        |
| SCEN                   | [scenarios.md](scenarios.md)           | The situations the site must help in, and the requirements that serve each                     |
| CONTENT                | [recipe-content.md](recipe-content.md) | What a recipe holds, drafts and sources                                                        |

## Success

The owner's wife adds recipes, and the family browses and cooks from the site.

## How recipes get in

A recipe reaches the owners in any form — typed, a photo of a notebook page, a link — and the
agent adds it, rewritten in the site's own words, its sources named. Adding recipes on the site
itself is out of scope.

## Out of scope

- Accounts, comments, ratings, newsletters, ads, a shop, affiliate links.
- Nutrition: calories, diets and diet tags (wegetariańskie, wegańskie…), health claims, composed
  lunch boxes.
- Video; other languages.
- Working without an internet connection.
- Adding or editing recipes on the site itself.

## Open issues

- **Versions of one dish** (RECIPE-24): one page with a section per version, or separate pages
  linked to each other; decided when a real case comes up.
- **Difficulty** (RECIPE-2): needs a rule for what makes a recipe easy or hard.
- **The list's second order** (LIST-2): by meal, or sweet / savoury.
- **Possible, not in scope:** where a dish comes from (one line); one suggested
  recipe by a main ingredient (dynia, kalafior); a photo of the handwritten original; chosen
  recipes printed as a notebook; a list of what can go in a lunch box, by groups; what the children
  like; the meals on the home page.
- **Copying** (SITE): whether and how the site says its recipes are not to be taken — research
  first, then a decision.

## Conventions

- **IDs**: an area's prefix and a number (`LIST-3`). An ID is never reused; a dropped requirement
  is struck out, not renumbered.
- **An area file** lists its features by ID, then, as each is detailed: the behaviour in plain
  terms, acceptance criteria a person can check on the page, what it does not do, open questions.
- **No attribution, history or plans**: a requirement says what the site does; who asked and
  when is in git.
- **No implementation**: no file names, data formats, libraries or layouts in pixels.
- **Terms**: the [glossary](glossary.md) gives each word one meaning; the spec, the site and every
  conversation use them as defined there.
- **Language**: English; words the visitor reads are quoted in Polish, as the page shows them.

## References

Input, not requirements: [comparison with 18 recipe sites](../docs/research/comparison.md),
[kitchen measures](../docs/research/measures.md), [storage and freezing](../docs/research/storage.md),
[ways to add recipes](../docs/research/cms.md), [sources of the draft recipes](../docs/sources.md).
