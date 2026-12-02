# Backlog

The one source of truth for future work (owner): every agreed idea, open decision and owner step.
**One group is "Now"** — the one the work is on; the rest wait in the order shown. Delete an item
when its PR merges or the owner has done it; a new idea is added once the owner agrees it.
Not yet agreed: [research/ideas.md](research/ideas.md).

## Her verdict

The owner's wife answered every question but one (versions of a dish: undecided). What she
**kept as it is**: the finder, the recipe page, ticking ingredients off, time and servings, heat,
the children's verdict, the draft mark, the notebook look, the name „Nasza kuchnia”, what's
always at home. Her **no** and **maybe** answers are below the stages; everything else is a yes.
The stages are the agent's proposal, smallest first, for the owner to confirm; each is a Feature
([workflow.md](workflow.md#feature)) with its own spec. Comparison rows: [research/comparison.md](research/comparison.md).

## Now — stage 1: the list and the page

What she reaches for most, on the data the site already has.

- **The list two ways** — A–Z and by meal, or A–Z and sweet/savoury (her words); one switch.
- **Filters above the list, apart from the finder** (her pick) — szybkie (≤ 30 min, from
  `time.total`: 8 of 26 today), łatwe do odgrzania, dobre do przechowania i mrożenia, do
  przygotowania wcześniej; the family tags what the data can't tell.
- **A typed product box in the finder** (her pick over groups) — the 90 checkboxes go.
- **Search by name.**
- **Two prints** — the ingredients as a shopping list, or the whole recipe.
- **Keep the screen on** — one button on a recipe (Wake Lock).
- **Send a recipe from the phone** — the browser's share sheet.
- **Storage and freezing** — a line per recipe, sourced: [research/storage.md](research/storage.md)
  (18 of 26 covered).
- **Glasses beside grams** — the glass's size always named („szklanka 250 ml”, her condition):
  [research/measures.md](research/measures.md).
- **Footer: both of them** (her pick; later maybe Asia and her recipes — a recipe's author then).

## Stage 2: cooking with it

- **Scale a recipe** — by servings or by pieces („15 naleśników zamiast 30”, as Cookidoo does);
  tinctures' `scale.ts`, units with fixed names.
- **Shopping list from several recipes**, then **a week's plan** of dinners, one list for both,
  and **the plan in the phone's calendar** (tinctures' calendar file).
- **A timer in a step** („gotuj 10 minut” → start).
- **Chcemy spróbować** — the recipes waiting to be cooked (she loses good ideas otherwise).
- **Her own note on a recipe** — kept on her device.
- **Dark theme** (her pick).

## Stage 3: more in a recipe

- **Substitutions**, **where to buy an unusual ingredient**, **what can go wrong** — short tips
  after the steps, never a wall of text (her words).
- **Difficulty** — she flags it as hard to define: a rule first (e.g. steps and techniques), then
  the tag.
- **Links to a sub-recipe** (the sauce), **related recipes** under it, **what goes with what**.
- **A milder version for children**, as a note.
- **Tags**: wegetariańskie, na szybko, dla gości, z piekarnika, na zapas, do szkoły; kit tags:
  air fryer, slow cooker, multicooker.
- **Photos** of the family's own dishes; **the family's log** (when, for whom, what changed).

## Stage 4: new sections

- **Narzędzia** — tin and pot converter, kitchen measures, the shopping list and week plan.
- **Baza wiedzy** — freezing, substitutions, techniques, glossary, what went wrong.
- **Składniki** — a page per ingredient and its recipes; **Zużyj resztę** and **Co zrobić z
  resztek** (cooked rice, stale bread) work from it.
- **Sprzęt** — Thermomix, Lidlomix, oven, tins.
- **Śniadaniówki** — what keeps till noon without a fridge, what to make the evening before, a
  week's plan, the „do szkoły” tag; no composed boxes (her call: „nie jesteśmy dietetykami”).
- **Labels to print** — jam jars, freezer boxes.

## Stage 5: kitchen machines

- **Cookidoo import** — try one recipe link with her account first (D1); nothing to build if it
  works.
- **Thermomix and Lidlomix versions** of a recipe — settings per step.
- **Bring!** — share a recipe link into the app; test once.
- **Her machine-recipe sites into the comparison**: Cookidoo, Przepisownia.

## How recipes get in

**Now: she sends them to the owner** (text, a photo of the notebook, a link), the agent writes the
file ([research/cms.md](research/cms.md) § 1). **Her goal: „Wklej cokolwiek” on our own site**, so
nobody is bothered. That is server code calling a language model: a Netlify Function, an API key
and a cost per recipe, which ends the [trust model](standards/security.md#trust-model) —
**owner to decide**, after an Investigate of the cost and the safer shape (e.g. the paste reaches
the agent as a PR, never the site).

## Her maybes and noes

- **Maybe**: where a dish comes from (one line), what's in season, „Co dziś na obiad?” (her twist:
  by one main ingredient — dynia, kalafior), a photo of the handwritten original, a printed
  notebook as a gift, a list of what can go in a lunch box by groups, what our children like.
- **Home page**: recommended recipes rather than „Ostatnio dodane” (her note).
- **Versions of one dish**: undecided — revisit once a real case comes up.
- **Her own ideas**: after the first version („po pierwszej wersji będę wiedziała, czego mi
  brakuje”).

## Later

- **The drafts cooked and corrected** — all 26 recipes are web drafts (`status: szkic`,
  [sources.md](sources.md)); the family corrects amounts and estimated servings and adds heat and
  the children's verdict once cooked.

## Owner

Steps only the owner can take, when they choose.

- **Confirm the stages above**, or reorder them.
- **Try the Cookidoo import** with one recipe link (stage 5, D1), if you have an account.
- **Paste the recipes the agent couldn't use** from your list:
  - Ervegan, [twarożek z nerkowców](https://ervegan.com/2015/01/idealny-twarozek-z-orzechow-nerkowca/):
    the site blocks bots (captcha). It becomes the second version of Ser z nerkowców.
  - Joe Monster, [kurczak jak z KFC](https://joemonster.org/art/37126/Jak_w_domu_zrobic_kurczaka_dokladnie_takiego_jak_z_KFC):
    the site blocks bots (403).
  - Winiary, [sorbety i lody](https://www.winiary.pl/porady/sorbety-i-lody-domowe-idealne-na-lato/):
    an article with four recipes, most without amounts (the sorbet has no fruit weight). Which one,
    and a page with amounts?
  - Wikipedia, [Arancini](https://pl.wikipedia.org/wiki/Arancini): a description with no amounts.
    A recipe page for it is needed.
  - Magiczny Składnik, [frytki](https://magicznyskladnik.pl/magazyn/jak-smazyc-frytki-test-10-odmian-ziemniakow-i-7-metod-smazenia/):
    a test of methods, with no potato amounts. Material for the knowledge base, not a recipe.
  - Skipped: the second Joe Monster link is a joke article, not a recipe; the surimi salad link
    was in the list twice and became one recipe.
- **Repo settings** as on `tinctures`: Dependabot security updates on; the npm auto-triage preset
  for development alerts.
- **Netlify**: confirm the build settings in the UI are empty (`netlify.toml` holds them) and HTTPS
  is forced on `kuchnia.jakub.page`. Turn off the Netlify Drawer on deploy previews (Project
  configuration → Build & deploy → Deploy Previews): it injects `/.netlify/scripts/` into preview
  pages, which the CSP blocks; production must have none (architecture.md § Hosting).
