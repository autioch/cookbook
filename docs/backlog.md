# Backlog

The build queue (owner): what to build next, in order, each item pointing at its requirements in
[spec/](../spec/README.md) by ID. Empty while the spec is written; owner steps below. Delete an item
when its PR merges or the owner has done it.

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
