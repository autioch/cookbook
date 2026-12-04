# Backlog

The queue (owner): what to do next, in order, each item pointing at its requirements in
[spec/](../spec/README.md) by ID. Stages: [workflow.md § From idea to page](workflow.md#from-idea-to-page).
Delete an item when its PR merges or the owner has done it.

## Next — a buildable spec

In this order; each a PR of its own.

1. **Scenarios** — what the site is for. Three to five real situations, step by step — planning the week on Sunday
   evening, cooking from a phone with wet hands, a leftover in the fridge, a school morning — each
   naming the IDs it uses, in a file of the spec. A feature no scenario needs is questioned; a step
   no feature covers is a gap.
2. **Priorities**, by scenario: the first version serves the most important scenarios end to end,
   each next release one more. Every feature ID lands in a release. The feature set will still change; the releases are re-cut then.
   Proposed with the owners, the owner's wife decides.
3. **The recipe data model** — blocks scaling (RECIPE-18, -27), the shopping list (COOK-1),
   glasses beside grams (RECIPE-6), the timer (RECIPE-8) and the machine settings (MACH-2, -4).
   Decide against what `autioch/tinctures` already does:
   - **Units**: there a fixed list (`g`, `ml`, `szt`, `szczypta`, `kropla`, `naOko`), always grams
     or millilitres, a kitchen measure beside them as text; here `unit` is free text („łyżki”,
     „ząbki”). Summing and scaling need a fixed list; open: whether łyżka and szklanka are units
     here (the family cooks by them and has scales, Thermomix included), and Polish plural forms.
   - **Ranges and „ok.”** (`max`, `approx` there): none here.
   - **Steps**: there an object (text, a one-word label, a wait, the tools used); here a plain
     string. The timer and per-step machine settings need an object.
   - **Parts of the dish**: here sections of ingredients and steps; there one flat list (one method
     per file, a batch of another size is a log entry, not a version). Versions (RECIPE-24) decide
     which fits.
   - **Linked collections** there: Sprzęt (`tools` → equipment), Składniki (ingredient pages by
     the recipe's names), Porady (`advice` → articles), the log, sources by kind (own, family,
     site, book — RECIPE-26). The model for KIT, INGR, KNOW, RECIPE-17.
   - **Reusable code** there: scaling by one ingredient, kept in the URL (`Scale/scale.ts`); the
     shopping list summed per product and unit (`tools/Shopping/shopping.ts`); the week's plan
     (`tools/Plan`).
4. **Detail each area** — behaviour, acceptance criteria, what it does not do, open questions
   (spec § Conventions) — the first release's IDs first, then each release in turn.
5. **Sketches** of the first release's pages on a phone: the list with filters and the finder, the
   recipe page with its new controls, the menu for eleven sections. Agreed before code; the form
   (drawn, or a page on a deploy preview) decided with the first one.
6. **Testing the interactive parts**: one automated browser suite in CI for the finder, filters,
   scaling, the shopping list, the plan and the notes, written from the acceptance criteria;
   [development.md § Testing](standards/development.md#testing) updated to match.

## Owner

Steps only the owner can take, when they choose.

- **Try the Cookidoo import** with one recipe link (spec MACH-1), if you have an account.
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
