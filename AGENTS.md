<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- All site copy, navigation, dish data and image imports live in `src/content/site.ts`; section components only render it. Why: copy and placeholder imagery will be replaced with confirmed content and must change in one place.
- Page sections live in `src/components/site/`, one component per section, composed in `src/routes/index.tsx`. Why: keeps the one-page site easy to reorder and extend.
- Colours and fonts are tokens in `src/styles.css` (`brand`, `brand-deep`, `charcoal`, `charcoal-soft`, `ink`, `paper`, `mist`, `--font-*`); components never hard-code colours. Why: the brand guideline palette must stay centralised.
- Small text on `brand` fields uses `ink`, never `paper`; `paper` on `brand` is for large display type only. Why: white on the brand orange-red is 3.95:1, below the 4.5:1 needed for body text.
- The official logo is `brand.logo` in `src/content/site.ts`, cut unaltered from the brand guidelines PDF and rendered by `Wordmark` with the `logo` prop; `public/favicon.png` is its symbol. The primary logo has black lettering, so it only sits on light backgrounds, never recoloured, stretched or rotated, and never narrower than 120px. Why: the brand guidelines allow only the approved versions.
- Light and dark mode: page surfaces use the semantic tokens (`background`, `foreground`, `card`, `muted-foreground`, `border`), which change per mode in `src/styles.css`; the brand tokens are identical in both modes. Why: brand fields and charcoal blocks must look the same in either mode, while plain surfaces flip.
- Theme logic lives in `src/lib/theme.ts` (saved choice wins, else system setting) and the class is set by its boot script in `<head>`; components never read storage for it and show mode-specific UI with `dark:` classes. Why: avoids a flash of the wrong mode and hydration mismatches.
- In dark mode the header logo sits on a white plate (`Wordmark`). Why: its black lettering is only approved on light backgrounds.
- There is no public light/dark switch; the mode follows the visitor's system setting. Why: the owner asked for the toggle to be removed from the public site.
- The Google review destination is the single value `googleReview.url` in `src/content/site.ts`, passed through `reviewLink` (`src/lib/review.ts`); with no valid https address the button renders without a link. Why: the button must never lead to a guessed or broken page.
