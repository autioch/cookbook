# Nasza kuchnia — product specification

The one place for what the site must do: business requirements only, no implementation. This file
is the overview; each feature area has its own file, linked from § Feature areas. What the site does
today is a proof of concept: it stays live while this spec is written, and it is rebuilt to the
spec afterwards.

**Status:** overview agreed in outline; detail files are written one area at a time.

## How to read and extend this spec

- **Decisions are attributed:** `(owner)` is the owner, `(wife)` is the owner's wife, who runs
  the site and has the final word on what it becomes. Unmarked points are the agent's proposal.
- **Every requirement has an ID** — the area's prefix and a number (`LIST-3`, `RECIPE-7`) — so a
  conversation, a plan or a PR can point at it. An ID is never reused; a dropped requirement is
  struck out, not renumbered.
- **A detail file** has, per feature: the purpose and who it is for; the behaviour, in plain terms;
  acceptance criteria a person can check on the page; what it does not do; open questions.
- **No implementation:** no file names, data formats, libraries or layouts in pixels. The engineering
  docs ([docs/standards/](../docs/standards/)) turn a requirement into code.
- **Language:** this spec is in English; everything a visitor reads is Polish, and Polish words in
  this spec are quoted as the page will show them („Drukuj przepis”).

## What it is

**A family cookbook** (owner): the recipes the family cooks or wants to cook, written down so
that any day someone can pick one — the handwritten recipe notebook, made a site. Dinners, soups,
breakfasts, desserts, snacks for guests, school lunch boxes. Name: **Nasza kuchnia** (wife), at
`kuchnia.jakub.page`.

**The whole product is what this spec lists** (owner). Nothing outside it is planned; a new idea
is added here first.

## Who it is for

- **The family**, adults and children, and **friends** they share a recipe with.
- **In the kitchen, on a phone, with wet hands**; on a tablet; at a desk planning the week.
- **Every reader**: normal text sizes that grow with the browser's settings, high contrast, a word
  on every control, everything usable by keyboard and screen reader, from a 320 px wide phone up.

**Who runs it:** the owner's wife decides what goes on the site and what it becomes. Recipes reach
the site through the owner and the agent (§ How recipes get in).

## Principles

These hold on every page.

1. **The recipe first.** Nothing between a recipe's title and its ingredients that the cook does
   not need on the day: no story. Tips and notes come after the steps, and stay short — never a
   wall of text (wife).
2. **The family's recipes.** Every amount and step is the family's own, or a draft the family
   asked for: found on the web, rewritten in the site's own words, never copied, marked „Do
   sprawdzenia” with its sources named until the family cooks and corrects it.
3. **A notebook, not a magazine.** No ads, no shop, no affiliate links, no brands, no health or
   diet claims, no calorie counts. The site is not a dietitian (wife: „nie jesteśmy dietetykami”).
4. **Facts are sourced.** Anything about food safety, storage times, history or measures names
   the source it comes from; without a source, it is left out.
5. **Private.** Nothing a visitor ticks, types or saves leaves their device. No accounts, no
   tracking, no cookies to consent to.
6. **Works without waiting.** Every page is complete on arrival; interactive parts add to it, and
   the page still reads and prints without them.
7. **Polish only.** Every word a visitor sees is Polish; addresses are Polish words.
8. **Light and dark** (wife): a light look first, a dark one for the evening.

## The look

A family notebook (wife: kept as it is): light paper, ink-blue headings and controls, a red
margin line, a large, clear typeface. Calm and plain; no decoration that carries meaning on its
own (a colour or an icon always has a word beside it).

## Site map

| Page             | Holds                                                              | Area       |
| ---------------- | ------------------------------------------------------------------ | ---------- |
| Strona główna    | What the site is, the way into the list, recommended recipes       | SITE       |
| Przepisy         | Every recipe: sort, filter, search, „Co mam w domu?”               | LIST       |
| A recipe         | The recipe itself                                                  | RECIPE     |
| Chcemy spróbować | Recipes waiting to be cooked (may be a filter on Przepisy instead) | LIST       |
| Narzędzia        | Converters, shopping list, the week's plan                         | COOK, TOOL |
| Baza wiedzy      | Freezing, substitutions, techniques, glossary, what can go wrong   | KNOW       |
| Składniki        | A page per ingredient and the recipes that use it                  | INGR       |
| Sprzęt           | The family's kitchen kit and what it is used for                   | KIT        |
| Śniadaniówki     | School lunch boxes                                                 | LUNCH      |
| O stronie        | Whose recipes, where the drafts come from                          | SITE       |
| Prywatność       | What the host sees of a visit; that nothing is collected           | SITE       |

## Feature areas

The requirements live in one file per area, each feature with its ID; **PoC** there marks what the
proof of concept already shows.

| Area                   | File                                   | In a sentence                                                                                  |
| ---------------------- | -------------------------------------- | ---------------------------------------------------------------------------------------------- |
| RECIPE                 | [recipe-page.md](recipe-page.md)       | The recipe page: facts, ingredients, steps, tips, scaling, timer, screen on, notes, two prints |
| LIST                   | [recipe-list.md](recipe-list.md)       | Finding a recipe: two orders, „Co mam w domu?”, filters, search, leftovers, „Chcemy spróbować” |
| COOK                   | [cooking.md](cooking.md)               | Planning and shopping: shopping list, the week's plan, the calendar, labels                    |
| TOOL                   | [tools.md](tools.md)                   | Kitchen tools: another tin or pot, kitchen measures                                            |
| KNOW, INGR, KIT, LUNCH | [sections.md](sections.md)             | Baza wiedzy, Składniki, Sprzęt, Śniadaniówki                                                   |
| MACH                   | [machines.md](machines.md)             | Thermomix, Lidlomix, Cookidoo, shopping-list apps                                              |
| SITE                   | [site.md](site.md)                     | Home page, look and dark look, whose site, O stronie, Prywatność, menu                         |
| CONTENT                | [recipe-content.md](recipe-content.md) | What a recipe holds, drafts and sources, how recipes arrive                                    |

## How recipes get in

**The wife sends a recipe to the owner** — typed, a photo of a notebook page, a link — and the agent
adds it, rewritten in the site's own words, its sources named (owner). Adding recipes herself, on
the site, is an exception to decide later (owner); it is out of this spec until then.

## Out of scope

- Accounts, comments, ratings, newsletters, ads, a shop, affiliate links.
- Nutrition: calories, diets, health claims, composed lunch boxes (wife).
- Video.
- Recipes in another language.
- Adding or editing recipes on the site itself (owner: later, separately).

## Undecided

- **Versions of one dish** — one page with a section per version, or separate pages linked to each
  other (wife: decide when a real case comes up).
- **Difficulty** — the wife wants it and calls it hard to define: a rule is needed before any
  recipe gets one.
- **Maybe** (wife): where a dish comes from (one line); what's in season; „Co dziś na obiad?” — by
  one main ingredient rather than at random (wife); a photo of the handwritten original; chosen
  recipes printed as a notebook, a gift; a list of what can go in a lunch box, by groups; what the
  children like.
- **The wife's own ideas** — after the first version (wife: „po pierwszej wersji będę wiedziała,
  czego mi brakuje”).

## Research behind it

Input, not requirements: [comparison with 18 recipe sites](../docs/research/comparison.md),
[kitchen measures](../docs/research/measures.md), [storage and freezing](../docs/research/storage.md),
[ways to add recipes](../docs/research/cms.md), [sources of the draft recipes](../docs/sources.md).
