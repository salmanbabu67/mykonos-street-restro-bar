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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Venue facts (phone, address, hours, links) live only in `src/lib/site.ts`; pages read them from there so one edit updates the whole site.
- The menu is data in `src/lib/menu-data.ts`, rendered as text; never ship menu images in place of it, so it stays searchable and filterable.
- Photos and videos are CDN pointers in `src/assets`, listed with their sizes in `src/lib/media.ts`; render them with `Picture` and `LoopVideo` from `src/components/site/Media.tsx` so lazy-loading and reduced-motion rules apply everywhere.
- Evening sections get the `night` class (defined in `src/styles.css`), which re-points the colour tokens to navy; do not hard-code dark colours.
- Table reservations go to WhatsApp only (`src/lib/reservation.ts`); Experiences enquiries are stored and emailed to the owner through `src/lib/enquiries.functions.ts`.
