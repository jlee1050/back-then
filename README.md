# Memoria

Memoria: pick a room from your childhood, pin a sticky note for what you can't quite remember, and people from your hometown and years help you find it.
Core loop: **post → routed by hometown + years → answer → "That's it" → Found.**

## Live demo
https://memoria-zeta-brown.vercel.app

## Run locally
```
npm install
npm run dev        # http://localhost:5173
npm run typecheck
```

## Ownership (3 people, minimal merge conflicts)
| Person | Folder | Owns |
|---|---|---|
| A | `src/features/rooms/` | 3D room selection (`RoomSelect3D`), room art, slots (`rooms.ts`), `RoomView`, `tokens.css` |
| B | `src/features/items/` | `ItemSprite` (ghost/object + post-it), ghost-to-object animation, `AddItem`, `ItemDetail`, voice recorder |
| C | `src/features/community/` | `Setup`, `Inbox`, `Answer`, `Found`, captions/transcripts, share, a11y audit, research + slides |

`src/shared/` (types, store, mock, tokens) is a **shared contract**: change it only in a small PR that all three approve. Never edit another person's feature folder; ask in chat or open a PR.

## Git rules
- `main` is always demo-able. Work on `a/...`, `b/...`, `c/...` branches; PRs under ~30 minutes of work; squash-merge.
- Rebase on `main` before opening a PR. Design freeze at about 3:30 PM, bug fixes only after.

## Adding zones later (no rewrite)
Zones are optional on `Slot` (`zone?: 'window' | 'shelf' | 'radio'`). Set zones in `rooms.ts`, then filter free slots by item type in `AddItem`. Nothing else changes.

## Accessibility checklist (every screen)
- [ ] Voice notes: live captions + editable transcript; **tap-to-record**, never hold-to-talk
- [ ] List view equals the 3D/illustrated view (3D scene is `aria-hidden`, buttons below it are the real controls)
- [ ] Status = word + icon, not colour; contrast 4.5:1; tap targets 48px; text scale setting; reduce motion
- [ ] Alt text on every ghost/object (`Item.altText`)

## Product rules
Public places only, no home addresses or private names, Report button, asker picks ONE answer (others tap "I remember this too"), launch/seed in one hometown community.

## GenAI disclosure (last slide)
Automatic captions use speech-to-text, not generative AI. List any AI used for code or assets.
