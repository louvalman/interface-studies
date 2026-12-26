# CLAUDE.md

This repo is Interface Studies: interface components built in code and kept as
self-contained studies, so the decisions behind each one stay legible and it
survives being copied out on its own. A study is an argument about a handful of
decisions — a type scale, a border treatment, how a thing behaves when you
reach for it — worked out at the size where they can be seen. Several are
designed here from nothing; several take a technique noticed in someone else's
work and do something of their own with it.

Read these rules before adding to or editing anything in this repo.

## Folder structure

Every study lives in its own folder, named `YYYY-MM-slug`:

```
2026-09-inked-plate-card/
├── ref.png          reference documentation, if there is any
├── notes.md         the decisions the build captures, and why
├── component.html   the markup for the component, and nothing else
├── component.css    self-contained, BEM-namespaced styles
├── demo.html        the page that shows the component off
└── preview.html     one instance, no chrome — the landing page's thumbnail
```

`component.js` is allowed as a seventh file, but only under the conditions in
**JavaScript** below.

`component.react.jsx` is allowed beside them, and it is not written by hand:
it is generated from the three component files and is the one place in a
study a framework may appear. See **A React adapter, generated** below.

`ref.png` is the one that may be missing, and four folders go without it.
Two are original designs with nothing to reference, and two started from a
page that was never captured — the detail reveal from a post, the mode dial
from a product page — so each `Inspiration:` link is the record. Where a
reference exists it is a working record rather than part of the study, so a
folder can also go without it deliberately:
`2026-09-raster-pulse`'s carried a whole brand and is gitignored and purged,
leaving five files. The `Inspiration:` line at the bottom of a `notes.md` is
where provenance lives either way.

`_template/` holds a stubbed, commented copy of these files — all but
`ref.png`, which a study adds only when there is a reference to keep. The
template used to carry a grey placeholder, and copying it is how two studies
ended up holding a crossed-out box that looked like a record of something.
Copy the template when starting a new study, and run
`node tools/demo-chrome/build.js <folder>` once its page script is filled
in.

## notes.md

The first line declares the type:

```
type: card
```

Valid types: `card`, `button`, `layout`, `aesthetic`, `navigation`.

Below that, the component in its own terms: a short opening paragraph saying
what it is and what it does, then 2–5 bullets naming the *specific* decisions
the build captures.

Type scale. Spacing rhythm. Border treatment. Hover behaviour. Name the actual
decision, not a general impression — "48px/16px type pair with the label at 11px
uppercase, letter-spaced 0.08em" is useful; "clean and modern typography" is
not.

### Inspiration goes at the bottom

Where a study started is a footnote, not its subject. So the last line of the
file is an `Inspiration:` line — a URL for something seen elsewhere,
`Inspiration: none — original design` for a build of your own — with at most a
sentence or two after it if there is something worth saying about what was
taken.

It sits at the bottom because the file opens on the component, not on a
lineage. A reader who wants to know where the idea came from can go looking;
a reader who wants to know what the thing *is* should not have to read past a
paragraph of provenance to find out.

Do not write the disclaimer. Earlier versions of these files opened with a
paragraph of "this is an extraction, not a copy" and then an inventory of what
was left behind — the brand, the copy, the photography, the product name. That
is the repo's standing rule (below), stated once there; restating it per study
argues with a charge nobody made, and it spends the top of the file on the
reference instead of on the build. Name a specific departure only where it is
itself a decision — a construction that was changed on purpose, a mechanism the
reference has that this one does not — and name it in a bullet, where the other
decisions are.

## Where a study is inspired by someone else's work

Most of what follows is about building a component well, and applies whatever
gave you the idea. This section is the exception: it covers only the studies
that took something from an interface seen elsewhere, and it is the standing
rule for them, stated once here and not restated per study.

Take the handful of decisions that make the thing work and leave its content
and its branding — the copy, the logo, the product name, the photography are
not what is being captured. A version that is 80% visually faithful but
isolates the right four decisions is correct. A pixel-perfect clone carrying
someone else's brand is not.

The bar is higher than swapping the palette. If the item set, the lockup, the
silhouette and the sample copy all still map one-to-one onto the reference,
what has been built is the reference in different colours — the decisions were
copied along with everything else, which is the failure this rule exists to
prevent. Take the construction and then have an opinion of your own with it:
change what the component is *for*, what it is made of, or how it behaves, and
let the borrowed part be the technique rather than the object.

## The author's photographs are not the code's

A study may show photographs of the author's own, as `2026-11-glass-grades`
does from its `photos/` folder. The code is MIT, and a picture sitting in an
MIT repo reads as MIT unless something says otherwise, so four things say
otherwise, and a study that adds photographs adds all four:

- **Each file.** Creator, copyright and usage terms in its own metadata, in
  EXIF, IPTC and XMP, and `plus:DataMining` set to prohibited, which is the
  machine-readable opt-out from text and data mining that EU copyright law
  asks of a rights holder. exiftool writes them without touching the image
  data: measured, the decoded pixels hash the same before and after.
  Location, camera serials and the rest come off first.
- **The folder.** A `README.md` beside the files, which GitHub renders under
  the file list, so a reader who browses to them meets the terms before a
  download.
- **The repo.** The root README's licence section names the folder.
- **The page.** A credit under the pictures, the way one sits under a
  photograph in print: "© 2026 Louis Dyrhauge. All rights reserved.", in
  both languages, a size down from the picker's label. It replaced a
  two-sentence line under the first state that restated the terms and read
  as a stray paragraph. Without script the picker is not offered, and the
  Decisions block says the same. `tdm-reservation` goes in the head.

The Figma file has terms of its own. Free Community files are published
under CC BY 4.0, which licenses everything in them to anyone who credits the
author, and a Creative Commons licence cannot be taken back from a copy that
has already been made. So a photograph goes into the file only when the
author is content for it to be reused with credit. Four are, on the glass
grades page: the storm across its boards, and the focaccia, the leaves and
the harbour in its riff, a showcase board that fades from one picture to the
next. The other four are not in the file. A copy goes in without metadata,
because the repo's terms are the wrong ones for it, and only as much of it as
is shown: the harbour is the 3:2 band the riff shows, not the whole frame.
The riff carries a credit, "Photos © 2026 Louis Dyrhauge", without "All
rights reserved", which the file's licence would contradict, so a video
exported from it carries the credit too.

The riff video on the Community listing is not that export. It came from a
later layout that is not in the file, it predates the credit, and it still
shows a photograph that has since left the repo and the file. The author is
keeping it for now. Replacing it means rebuilding that layout in the file and
exporting from there.

Three of the file's photographs were missed once, because the riff fades
them in on its timeline and the canvas at rest shows only the storm: the
notes said the storm was the only one. Check a file for photographs by its
image fills, not by looking at it.

None of this stops a copy: a page that shows a photograph has already sent
it. What it does is make the terms plain wherever the file goes, and give a
takedown something to stand on.

## `type:` scopes the output

| type | what gets built |
|---|---|
| `card` | just that component |
| `button` | just that component |
| `layout` | the arrangement, with tiles finished enough to prove it holds |
| `aesthetic` | a token block plus 2–3 sample elements that demonstrate it |
| `navigation` | just that component |

Don't build more than the type calls for. The scope is about what a study is
*about*, not about how finished it is allowed to look.

`layout` used to end "and it gets a grey box" — no styling opinions past the
grid. That was the wrong line to draw. A grid is a set of relationships between
things of different weights, and grey boxes have no weight: a bento whose tiles
are all the same flat rectangle proves the tracks resolve and nothing else.
Whether the arrangement *works* — whether the tile meant to lead actually leads,
whether the reflow keeps at one column the hierarchy it had at four — cannot be
seen until the tiles have enough treatment to have a hierarchy at all. So a
`layout` study styles its tiles, and styles them properly.

What the type still scopes is the subject. The tiles are one set in one system
— a shared palette, a shared type scale, one border treatment — and they are
there to be arranged. If one of them is the thing you look at and the grid
around it is the thing you look past, what has been built is a `card` study with
a grid behind it, and it should be filed as one.

## component.css

- **Self-contained.** It must work when copied alone into an unrelated project
  and dropped next to code that knows nothing about this repo.
- **BEM-namespaced to the folder slug.** In
  `2026-09-brutalist-price-card/`, the root class is
  `.brutalist-price-card`, with `.brutalist-price-card__price` and
  `.brutalist-price-card--featured` beneath it.
- **No global selectors.** No `body`, no `*`, no element selectors outside the
  component's own scope, no resets, no normalize.
- **No `@import`, no CDN links, no external font loading.** The component
  declares the font family it wants; loading it is the demo page's job.
- **Every tunable value goes in a local custom property block** at the top of
  the root class:

  ```css
  .brutalist-price-card {
    --brutalist-price-card-bg: #f4f1ea;
    --brutalist-price-card-border: 2px solid #111;
    --brutalist-price-card-pad: 1.5rem;
    --brutalist-price-card-price-size: 3rem;

    background: var(--brutalist-price-card-bg);
    border: var(--brutalist-price-card-border);
    padding: var(--brutalist-price-card-pad);
  }
  ```

  The test: can someone re-theme this by overriding variables from outside,
  without opening the file and editing its internals? If a colour, size,
  radius, or duration is hardcoded further down, the answer is no.

## A component has to survive a phone

Two rules, and they hold for every study regardless of `type:`.

**Narrow containers.** A component may say what width it wants, but never
insist on it. Any element that sets a width carries `max-width: 100%` beside
it, so a 320px column squeezes the component instead of pushing a horizontal
scrollbar across the whole page. Aspect ratios and proportional radii do the
rest — a fitted component is the same component, only smaller.

The demo page has to pass the squeeze down. A grid cell sized to its content is
as wide as its content whatever the track did, and an implicit `auto` column
takes its max-content width and overflows quite happily, so a cell holding a
component needs both `max-width: 100%` and a column that may shrink
(`grid-template-columns: minmax(0, 1fr)`, or `min-width: 0` on a flex item).
`_template/demo.html` carries the pair.

**No hover to spend.** Hover, focus and transitions are still CSS, and hover is
still where a pointer behaviour belongs — but a behaviour that exists *only*
on `:hover` does not exist on a touch device. Give `(hover: none)` a way to
reach the same state: `:active` for the length of a press, or `:focus-within`
where the state should hold. This is a media query in `component.css`, not a
reason to reach for `component.js`.

The index carries the touch half of this itself. Card thumbnails were already
driven by the message contract; quick look runs the preview with pointer events
on so the component's own `:hover` does the work, and on a coarse pointer —
where that hover will never fire — it sends the same `preview` message the
cards use instead. The preview needs no extra code for it: whatever it already
does with `active` is what quick look gets.

The check: narrow the window to 320px. Nothing scrolls sideways, and everything
the component does is still reachable without a pointer.

## Contrast has a floor, and a way to spend it

The floor is WCAG 2.2 AA, in both themes: **4.5:1** for text, **3:1** for large
text — 24px, or 18.66px at 700 — and for the parts of a control or a graphic
that carry its meaning. Both themes, because a token set that clears one can
fail the other, and the check is cheap either way.

Decoration carrying no text needs no ratio at all, and a logotype or a disabled
control is exempt in WCAG's own terms. Those are not departures; they are
outside the rule.

### Where it may be spent

Aesthetics sometimes wants a tone the ratio will not allow, and the honest
answer is not to pretend otherwise. Muted text below 4.5:1 is allowed, under
three conditions, all of them:

1. **It is not the only place the thing is said, or it says nothing a reader
   has to act on.** A kicker, an ornamental repeat, a caption whose content is
   carried at full contrast a line above. Never a control, never a state, never
   a value that is the point of the tile, never the sole statement of anything.
2. **Never below 3:1.** Below that it is not muted, it is gone. It is the same
   number the standard already uses for large text and for controls, which
   makes it a line with a reason behind it rather than one picked to fit.
3. **It is written down.** A departure is a decision, so it goes in that
   folder's `notes.md` naming the element, its measured ratio, and what the
   design wanted — the same rule a ground departure follows. A departure nobody
   recorded is indistinguishable from an oversight, and next year so is its
   author's memory of it.

### The measurement, because the method changes the answer

Compare the computed colour against the computed background. That is the pair
an author actually controls, and it is the number to quote.

It has a blind spot: it cannot see through `backdrop-filter` or a background
image, and where those are in play the figure has to be judged rather than
computed. Sampling rendered pixels sounds like the fix and is not — a tight box
around two characters is mostly glyph, and the sampler decides the antialiasing
is the background. Measured both ways, the bento plate's 10px label reads
3.48:1 by computed colour and 2.9:1 by pixels: the same verdict, a different
number, and only the first tells you which token to move.

Know also what the ratio does not model. It ignores weight, and it ignores size
below the large-text cut, so a 10px mono label at 4.74:1 passes while being
harder to read than a 36px title at 5.30:1 that also passes. APCA, drafted for
WCAG 3, models both and is not a standard yet — so it is not what this repo
checks against, and the gap between the two is a reason to leave headroom
rather than to sit on the line.

### The trap worth knowing before choosing a palette

A mid-tone coloured plate with light text has a *ceiling*, and it is lower than
it looks. Cream `#f3ecda` on the bento's petrol `#2f6a63` measures 5.30:1 at
full opacity — 0.8 above the floor. Every muted tone on that plate therefore
fails by construction, and no amount of tuning the alpha recovers it: clearing
4.5:1 needs 0.89 opacity, which is not muting. The decision that foreclosed it
was choosing the plate, several steps earlier.

So check the ceiling when the palette is chosen, not when the type goes on. A
surface that needs muted text on it needs to be dark enough, or light enough,
to have somewhere to mute into.

## component.html

Only the markup for the component. No `<html>`, no `<head>`, no wrapper divs
that exist for page layout, no `<link>` tags. This file is the contract — it
is the exact markup `component.css` expects, and what gets copied out.

## demo.html

All page-level context lives here, and only here:

- background and centering
- the page's own colour tokens, in a `:root` block and a second one for the
  other theme — see **Two themes** below
- font loading (`<link>` to a font service is fine *here*)
- a link to `component.css`
- an `<h1>` naming the study, with the type and a one-sentence lede
- 2–3 states of the component: default, hover, and a content variant
- `notes.md`, rendered — see below
- where the study has a React adapter, a second closed `<details>` under the
  decisions offering it — see **A React adapter, generated**
- a `<main>` from the intro to the end of the decisions, with the switches and
  the back link before it, so a screen reader can jump past them to the study.
  Where `.demo` is a grid, `.demo__main` repeats its gap
- the arrival: `data-reveal` on the page's own blocks, the motion in its
  `<style>` and a script of its own — see **The demo page arrives** below
- the companion Figma file's Community listing and the study's own folder on
  GitHub, as the kicker's last two items, kept together — see **A card links
  the Figma file, and so does its demo page**
- the chrome — the Sound, language and theme switches, the head script that
  sets the theme and the crossfade — generated from `tools/demo-chrome/`
  between `demo-chrome:` markers, with the page's own Danish and hooks in a
  `<script data-demo-page>` beside it; see **The demo page's chrome is
  generated**
- the back link to the index, the page's own and in its own palette, which
  on a phone joins the switches' line — see **The back link is on the
  switches' line on a phone**

demo.html links `component.css`; it never redefines it. If the demo needs a
style, that style belongs in a `<style>` block scoped to the demo page's own
scaffolding — never a rule that reaches into the component's classes.

Its `<title>` is the study's name, not the folder slug — the tab, the bookmark
and the history entry are read by a person. The language script writes it from
the page's own `<h1>` so the name is one string rather than two, and the tag in
the markup is the no-script fallback.

It also carries `og:` tags, because a demo page is the link that gets pasted
somewhere. Title and description come from the page's own `<h1>` and lede;
`og:image` is `../og.png`, the index's card, from the same place up a level
that the favicon and the back link already come from. A folder copied out
loses the picture and keeps the words.

`og:url` and `<link rel="canonical">` are the exception to that, and they are
absolute because there is no relative way to say which URL a page is. Each
demo names its own — `…pages.dev/<slug>/demo.html` — so a page that is
syndicated or scraped points home rather than competing with itself. A copied
folder carries the pointer too, which is the cost: it is a page saying where
it came from, and that is the honest reading of a copy anyway.

### The demo page renders notes.md

The decisions are the study. A page that shows five states and names none
of them is a gallery, and the one artefact worth lifting stays in a file the
site never opens. So every demo carries a `Decisions` block: the `type:`, the
opening paragraph, one entry per decision bullet, and the `Inspiration:` line
last — the same shape and the same order `notes.md` has, so the two read side
by side.

It is a `<details>`, closed. The states are what the page is for; the decisions
are what you open when you want to know why one of them is the way it is. A
`<details>` rather than a scripted panel, because disclosure is what the
element already is — keyboard, screen reader and find-in-page included — and no
demo page should need script for it.

Kept in step with `notes.md` by hand, like the language table and
`preview.html`'s markup. There is no build step to read the file, and fetching
it fails over `file://`, where each document gets an opaque origin. Edit the
one, edit the other.

The decision prose stays in the language `notes.md` was written in. It is a
record, not page copy — and unlike a component's sample copy, which a study
may carry in both languages (see **A component's sample copy can follow the
language**), it is not translated at all. Only the labels around it (`Decisions`, `Type`,
`Inspiration`) carry `data-i18n`.

A `notes.md` that has grown past the contract's 2–5 bullets renders the bullets
in its first group — the decisions the build captures — and links the file for
the rest.

The inspiration row sits below the decisions, beside that link, and not in the
meta list at the top. The block opens on what the component is; where it came
from is the last thing in it, for the same reason it is the last line of
`notes.md`.

### The demo page arrives, and what is below the fold waits

Every demo arrives the way the index does, from its own copy: the kicker,
the heading and the lede a beat apart, then each block rising into place,
and whatever the first screen does not reach held until it is scrolled to.
`data-reveal` marks the page's own blocks — the intro's three lines, a
group's head, a state, a stage, the decisions — the motion is a block in the
page's `<style>`, and a script of its own at the foot of the page decides
what is held. `_template/` carries all three. The mechanics are the index's,
and so are the reasons for them; see **The page arrives once** below.

Three things differ, and each is about the component being inside the block:

- **`data-reveal` never goes on a component's root.** A component rises
  inside the block that holds it, so no rule names a component class or
  moves one directly.
- **The component waits with its block.** `[data-reveal].is-held *` pauses
  every animation under a held block, `!important` and naming no class,
  which is the construction `preview.html`'s pause already uses. An entrance
  a component makes on load is therefore made where it is seen: measured, the
  inked plate's sixth state sits at 0ms of its draw for as long as it is
  below the fold and starts from 0 when it is reached. Transitions are not
  held, as in the preview.
- **Blocks, not rows.** There is no `"each"` here: a grid that reflows to one
  column on a phone is a tall block whose lower half would arrive unseen. So
  every state is its own block, and a batch reached together steps in
  document order — a row of three side by side arrives as a row, the same
  three stacked arrive one at a time. A state holding a list of specimens
  marks its caption and each specimen instead, as the shader's does.

Slots are reading order, and the script writes them. The first screen is
re-slotted only where a block is still in its delay, since moving one that
has started would snap it back to its first frame; without the script the
intro runs 0 to 2 and everything else lands at 3. Nothing on the first
screen starts later than slot 8, so a tall monitor does not keep its
twentieth block waiting.

Checked on all nine pages at 1440, 390 and 320: after a walk down the page
nothing is held or left faded, nothing overflows sideways, and no block sits
inside another. Reduced motion and no JavaScript leave every block where it
was. The glass toolbar was the one worth looking at: an ancestor below
opacity 1 is a backdrop root, but each stage paints its own lit ground inside
the block that fades, so mid-fade the glass is still glass, the same rim and
refraction at 0.68 as at 1.

## preview.html

The thumbnail the landing page iframes. One instance of the component, centred
on the same background `demo.html` uses, with no captions, no state labels and
no second copy. It links `component.css` and never redefines it — the same
contract as `demo.html`.

It exists because the index shows the *component*, not the reference image, and
`demo.html` is the wrong shape for that: its captions and side-by-side states
are illegible at thumbnail size.

Keep its markup in step with `component.html`. If the two drift, the index is
advertising something the component no longer is.

### The preview message contract

A thumbnail iframe has pointer events off — the card behind it is the link — so
the component's own `:hover` can never fire there. Instead the index sends the
preview a message when its card is hovered, focused, or scrolled into the read
position:

```js
// index -> preview
{ source: 'interface-studies', type: 'preview', active: true | false }
{ source: 'interface-studies', type: 'preview:variant', index: n }
{ source: 'interface-studies', type: 'preview:scale', scale: n }
{ source: 'interface-studies', type: 'preview:theme', theme: 'light' | 'dark' }
{ source: 'interface-studies', type: 'preview:lang', lang: 'en' | 'da' }
{ source: 'interface-studies', type: 'preview:pause', paused: true | false,
  reason: 'gesture' | 'offscreen' | 'drift' | '' }

// preview -> index, once its listener is live
{ source: 'interface-studies', type: 'preview:ready',
  variants: [{ id, label }] }        // variants optional
```

`preview.html` owns the mapping, in a small script at the end of the file: it
decides what `active` means for its component, usually by toggling the modifier
the component already has for its open state. The index stays generic and never
names a component class — which is what keeps the rule below intact.

`variants` is the second half of it. A preview may report a list of the states
worth seeing — themes, modifiers, compositions — and quick look draws a dot per
entry and asks for one by index. Only the preview knows what a variant is; the
index receives labels and nothing else. The first entry is the resting state,
and it is what the card thumbnail shows.

Two variants is the minimum worth drawing dots for; below that the row hides
itself. Beware toggling a variant's element with the `hidden` attribute — if
`component.css` gives that element a `display`, the author rule beats the UA
`[hidden]` rule and it will not hide. Add and remove the node instead.

`preview:theme` says which theme the index is in. It arrives twice over, and
deliberately: as `?theme=` on the src the frame is loaded with, so a thumbnail
is never painted on the wrong ground and then corrected, and as this message if
the index is switched while the frame is already on screen — reloading a live
thumbnail to change one colour would drop its animation and flash the skeleton
back. The index rewrites `data-src` rather than `src`, so the two places that
load a preview (the rail on approach, quick look on open) never learn about any
of this.

Three times over, in fact, and the third is the one that was missing. Between
the two above sits the case neither covers: a document that is loading at the
moment the switch happens. Its src was written before the switch, so it carries
the old theme, and the message that would correct it lands in a document that
has not parsed its listener yet — dropped, and the card stays on the old ground
for as long as it stays loaded, which at the current unload margin is the rest
of the session. Toggling during the page's own first pass strands the whole
rail that way; toggling later strands whichever card the drift happened to be
loading, which is why it read as *some* cards rather than all of them. So the
theme joins the scale and the pause as state the index re-states on
`preview:ready` — the one moment a preview is known to be listening — from
`<html>`'s own attribute, where the theme module has already resolved the
stored choice, the query string and the system preference into one answer. Both
`preview:ready` handlers do it: the rail's and quick look's.

Every preview takes it, and takes it the same way: `--preview-ground` is
`#f3f2ef` on a light rail and `#191b1e` on a dark one, two literals repeated in
every folder. That ground is the rail's rather than the component's — it is
repeated across the folders precisely so the rail reads as one set of cards,
which is an argument about the index and not about any study — so it follows
the index into dark rather than staying lit under it. A card that kept the
paper while the others went dark would read as a different kind of thing rather
than as that study's card.

Nothing is painted on top of it. The ground is the two literals and the
component standing on them — no grid, no stage, no wash, whatever the folder's
own `demo.html` does. A card with a surface under it in a row of cards with
none reads as a different kind of card before it reads as that study, which
defeats the thing the shared ground is for. `2026-09-inked-plate-card` keeps
its plotter grid on the demo page and `2026-09-liquid-glass-toolbar` keeps its
cross-lit stage there; neither comes to the rail.

`demo.html`'s ground is a separate decision and always was — that page may be
ink in both themes while its thumbnail is neither, and it may stage the
component however the study wants. The component itself is never touched by any
of it in either file.

**A card has to work in both themes, and that is the preview's job to see to.**
The ground moves under every study whether or not the study asked, so every
thumbnail is going to be drawn on `#191b1e` at some point and has to be worth
looking at there. Not merely legible — a card that survives dark by being a
white plate on it is fine, because that is what the component is; a card whose
type has gone to a grey smear is not a card. The check is both themes, every
variant the preview reports, at the rail's scale as well as at full size, and
it is the last thing to do before a study is finished.

What it takes depends on where the component's colours live, and there are two
shapes of answer. A component that stands on its own surface needs nothing: it
sits as a lit plate on the dark ground, the same way it does on a dark
`demo.html`, and that is the intended result rather than an oversight to
correct. A component whose type sits on the *ground* — which an `aesthetic`
study's sample block does by construction — inherits an ink colour that can
only be right in one of the two, and something has to move it.

The move is the component's own re-theming channel, from outside, never a rule
written against a component class. `2026-09-drawn-gradients` is the worked
example: left at the paper ink on a dark rail its three labels were invisible
and its read-out was a grey smear, so its preview hands
`--drawn-gradients-base`, `--drawn-gradients-ink` and `-ink-soft` in per theme
— and hands in the values the component's own `--night` surface already
declares, so the preview invents no colour of its own.

Where the study has a whole dark version of the component rather than a
corrected palette, it declares it as a modifier in `component.css`, as a
decision of the study, and the preview applies the modifier. That is worth
separating from the correction above: `2026-09-detail-reveal-card` carries a
dark card because a dark card is one of the things it is, not because the rail
went dark. Answering the ground is the preview's job; having two versions is
the study's.

A preview holding two of them may rest on whichever the rail is *not* — the
dark card on a light rail, the light card on a dark one — and that folder does.
It is an edge decision rather than a theme one: its light card is #f2f1ef
against the light ground's #f3f2ef, 0.30 OK ΔE, so the card had no edge there at
all. Rest it on the opposite tone and the separation is the widest in the set,
using only what the study already had.

Rotate the resting variant to the front of the reported list rather than merely
applying it. Quick look takes index 0 as what is showing — it opens on that dot
and prints that label — so applying one variant while reporting another first
leaves the overlay naming the wrong card. Re-rest on `preview:theme` too, and
only when the preview is at rest: a card quick look has stepped somewhere has
been asked for that variant, and re-resting underneath it takes it away.

The inversion is also what caught the last surface still painting its own
ground. That preview darkened the page under its dark card, which never showed
on the rail while the light card was the resting one — so it outlived the sweep
that took the plotter grid off the inked plate's thumbnail. Resting on the dark
card would have put it on the rail. A variant's own tone is not an exception to
the ground: the ground is the rail's in every variant, and a study whose plate
needs a backdrop needs a different plate.

None of this reaches `component.css` from the preview, and none of it is a
`prefers-color-scheme` query. The theme the card sits *in* is the index's,
which can be dark under a light desktop and light under a dark one, so
`[data-theme]` is the only thing to answer — the same attribute the ground
reads.

The bill for this lands on a component whose edge is carried by the ground
rather than by its own fill, and it is paid rather than worked around: the
inked plate's porcelain surface is #e8ebe4 with the grid no longer stopping at
it, so the edge is a four percent step and nothing else. Adding a border in the
preview to make up the difference would be the thumbnail reaching into the
component, which is the rule this whole contract keeps. A study in that
position picks a resting variant that does not need the help — see that
folder's `notes.md`.

`preview:lang` says which language the index is in, `'en'` or `'da'`. It
arrives as `?lang=` on the src, as this message on a switch, and again on
`preview:ready`, for the same three reasons the theme does. A preview that has
not translated its sample copy ignores it; one that has re-words its component
in place — see **A component's sample copy can follow the language**.

`preview:key` is the fifth, and it goes the other way — preview to index. An
iframe is its own document: keys pressed inside it fire against that document
and never reach the index. Quick look runs the preview with pointer events
live, which is the whole point of it, so a click on the component moves focus
into the frame — and from there `Escape` stopped closing the overlay, because
the handler that closes it is on the index's document. The preview hands that
one key back:

```js
// preview -> index
{ source: 'interface-studies', type: 'preview:key', key: 'Escape' }
```

Escape and nothing else. Arrow keys are the component's — it may hold a field
with a caret in it — and a preview that relays them would have the overlay
change variant while someone is typing.

`preview:scale` is the third message and the only one about pixels rather than
state: how much the preview's own pixels are being shrunk on screen. A card
lays the preview out at `--preview-w` and shows it at `--preview-scale`, and
quick look measures its own factor against the viewport, so a preview laying
out at 480px inside a 336px card is rasterised at 0.7 of the device ratio it
can read for itself. Anything a component sizes in device pixels — a hairline,
a mask's antialiasing ramp — is that much narrower than it asked for, and below
one device pixel it stops being antialiased at all. The factor cannot be
measured from inside the frame: over `file://` the parent is behind an opaque
origin. It arrives with `preview:ready` and again whenever it changes, and what
a preview does with it is the folder's business — usually restating one tunable
against it, inline, so it beats the stylesheet's own media queries. That is a
custom property being set from outside, which is what the property block is
for; it is still not a rule written against a component class.

**Hand a token in on the component's own element, never on a wrapper around
it.** The property block sits on the root class, so the component declares
every tunable on the very element the value has to reach — and a declaration
on an element beats one inherited from an ancestor, whatever the specificity
of the rule that set it. A value written on a stage or a stand-in parent is
therefore shadowed by the component's own default and does nothing at all,
silently, while reading exactly like it works. `2026-09-shader-token-field`
put `--shader-token-field-width: 25rem` on its `.stage` and shipped at the
component's own 30rem, which is precisely the 480px the preview is laid out
at: the one card on the rail with no ground beside it, from a line that
looked applied. Inline on the root is the channel every other handoff here
already uses — `--buffer-scale`, `--run`, `2026-09-drawn-gradients`' per-theme
colours — and it is the one to copy. The test is the same one the property
block itself is held to, and it is worth actually running: read the value
back off the component with `getComputedStyle` and see whether it is the one
you handed in.

`preview:pause` is the sixth, and it is the only one a preview may not ignore.
A same-origin iframe shares the index's main thread, so a thumbnail that keeps
animating while the rail is being dragged is animating against the drag, on the
thread the drag needs — and a live component is the whole of what this index
shows, so every card on screen would be doing it at once.

What it holds is the rail moving, not the card being off the mark. A preview
runs while its card is on screen and the rail is still, and stops while the rail
travels — under a hand, in a step, or on the drift. Off screen it is stopped
too, since nothing is being shown. It is sent `true` when the rail starts
moving and when its card leaves the scrollport; `false` when the rail lands,
when the card comes back into view, and on load once its settling-in grace is
up.

Holding a card off the mark was the earlier rule and it was too broad: a
component's resting state is a state, and a preview frozen at its first frame
shows the component stopped rather than at rest. What keeps a card from
performing early is `active`, which is the read mark's, and it is untouched by
any of this.

**`reason` says which of the three it is**, because they are not the same thing
to a preview that does work of its own on a timer. A gesture must not hitch and
an off-screen card is work for nobody; the drift is the steady state, with the
card on screen and being looked at. `wantPaused` always tested the three
separately and threw the answer away at the boundary, so naming them costs
nothing. It is additive: a preview that reads `paused` and ignores `reason`
behaves exactly as it did before the field existed, which is what every folder
but two does, and an absent reason reads as held — the cautious way round.

What it does **not** license is animating through the drift. That is a
per-frame cost and it is what the recalc numbers above rule out. The reason
only ever governs work a preview does on its own clock; `data-preview-paused`
is set for all three.

The cache `syncPause` keeps is therefore keyed on the reason and not on the
boolean, and that is the part worth not getting wrong. A card held for the
drift that a finger then grabs stays `paused: true` throughout, so a cache
keyed on the boolean would never post the change — and a preview that swaps
through the drift would go on swapping through the gesture, which is the one
thing the pause exists to prevent.

At the mark means arrived, not nearest. Nearest flips at the halfway point
between two cards, which is the right answer for the counter and the progress
bar and the wrong one for whether a component should start performing — a card
half in is not being read. `ON_MARK` is how close counts, as a fraction of a
card; snap lands exactly, so it only has to absorb the last pixels of a settle.

The drift needs the sign as well as the distance. It never rests, so it cannot
wait for rest — but nearest flips half a card *before* the card reaches the
mark, so a drifting rail had every card start performing on its way in: the
pulse ran while the card was still coming onto the screen. `activeIndex` reports
the signed distance for this, and while the drift is running a card counts as
arrived once it is at the mark or past it. It then keeps performing as it
travels off, until the next card arrives in its turn — which is the cost of the
drift never resting, and the right way round: a card that has been read leaving
is better than one being read before it is there. Measured over 26 seconds of
drift: 89 samples of a card performing before the mark, worst half a card early,
against none.

The pause is not the only thing holding a card, and cannot be. A component
whose performance is a transition rather than an animation —
`2026-09-liquid-glass-toolbar`, which has nine transitions and no keyframes at
all — is not touched by `animation-play-state`, so nothing stops it once it has
been told to perform. What holds it is never being told: the mark starts a
card, `hush()` stops the one being left at the moment the rail starts moving
rather than when it arrives, and `settleWork` re-reads the position before
handing off, because `sync` is coalesced onto a frame and the read position it
would otherwise use is the one the gesture started from. Measured by stepping
the rail eight times and sampling through each step: 47 samples of a visible
card performing off the mark, worst a full card and a fifth away, against none
— and every card told to perform sitting exactly on it. The preview stamps `data-preview-paused` on its own root, and the one
rule that goes with it stops every animation in the document:

```css
:root[data-preview-paused] *,
:root[data-preview-paused] *::before,
:root[data-preview-paused] *::after {
  animation-play-state: paused !important;
}
```

Global, and in `preview.html`'s own style block rather than in `component.css`
— it has to reach the component without naming one of its classes, which is
the same rule the rest of the file keeps. Transitions are deliberately left
out: stopping those mid-gesture makes states snap instead of settle, and they
are not what costs.

Measured across the rail on a throttled phone profile, the same two-card drag
runs 446 style recalcs with the pause defeated and 175 with it working. One
study accounted for nearly all of it — `2026-09-raster-pulse`,
whose 289 dots are past Chromium's composited-animation budget and so fall back
to the main thread — but the message is the contract's rather than that
folder's, because the next study to animate three hundred things would do the
same.

Pausing is not `active: false`. That puts a preview in its resting state, and a
resting state still animates; sending it to all five changed nothing measurable.
Nor is it unloading: the document stays, so the animations pick up where they
were instead of starting over, which is what a card that has been dropped and
re-loaded does.

### A preview may step its own variants, and the pause is what it has to get right

`2026-09-inked-plate-card` and `2026-09-detail-reveal-card` do: the thumbnail
walks three of the variants it reports on a timer of its own and settles back to
the first. It is the same argument the demo wave makes about the rail, one card
down. A thumbnail standing on one variant says the component *is* that variant,
and where the study is that a surface and a drawing are a pair, or that a panel
holds whatever the card is for, one of them cannot make the case.

The rotation is the preview's, never the index's. The index does not ask a rail
card for a variant and does not learn that any of this is happening — which is
what keeps it from naming a component class, the rule the whole contract exists
for. The block is optional in exactly the way the rest of the file is.

Seven rules. The first three are each kept somewhere else here; the four about
the pause are this block's own, and every one of them was found by measuring
rather than by reading.

**A reader outranks it, for good.** The first `preview:variant` to arrive ends
the rotation for the life of that document. This is the same file quick look
loads, and a card that goes on rotating under the overlay's dots takes away the
variant the reader picked — the failure the re-resting rule already names. The
overlay gets there first in practice (its autoplay steps at 4000ms, and neither
of these moves before 6500), but the guard is the rule and the arithmetic is
only a comfort.

**Reduced motion silences it.** Content that changes on its own, unasked, is the
whole of what the preference is about — `driftsUnasked` for the drift and
`demoable` for the wave make the same test.

**The ground picks the group, where the ground decides which variants have an
edge.** The inked plate's six surfaces include two with no edge on one of the
two grounds — porcelain at 2.62 OK ΔE from the paper, graphite at 1.95 from the
ink — so its trio is acid, ochre and graphite on paper and acid, ochre and chalk
on ink. Both carry the envelope, so the drawings are the same three either way.
The detail reveal already inverted for this reason and now does it for a group
of three rather than for one card: its light base card is 0.30 ΔE from the paper
and its light map 1.01, so the cycle stays in the tone facing away from the rail.
Both rotate that group to the front of the reported list, for the reason the
re-resting rule gives — quick look takes index 0 as what is showing.

**The drift does not hold it; a gesture and being off screen do.** This is what
`reason` is for, and the case for it is measured rather than argued. At 13
times the rate either preview swaps at — 100 swap events in 25 seconds against
none, three runs a condition — a variant swap moves no part of the drift's
frame distribution: median 16.7ms either way at 1x and 33.3ms either way at 4x,
p95 identical, frames over 50ms 36.3 against 33.0 at 4x where the runs
themselves span 31 to 46. At the natural rate it is not there at all. The work
is real and small — about nine style recalcs a swap — and one swap a card every
6.5 seconds never reaches the frame budget. What the recalc numbers higher up
*do* rule out is animating through the drift, which is a per-frame cost and a
different question: the card stays frozen either way.

**The clock runs through a hold; only the swap waits.** A card held for a
gesture or off screen still counts the time, and a step that comes due while it
is held is taken when it is let go, after a short settle: one swap, not the
several the hold was worth. The settle is there because a card otherwise swaps
on the frame the rail is handing off on, and because a preview that came due
while it was still loading would change before its resting state had been seen
at all.

**A release must not restart a running clock**, and this is the silent one. A
card is let go of far more often than every 6.5 seconds — under the drift it
changes hands every time the read mark moves — so rescheduling on every release
resets the timer before it can ever fire. Measured with the naive version, the
inked plate stepped 4 times in 70 seconds rather than 8, which reads exactly
like the hold it was supposed to have stopped being. So a release reschedules
only when a step is due or when no timer is pending.

**A swap that lands frozen must not land blank.** The inked plate's swap *is*
an animation, and a paused animation sits at its first frame — which for that
component is `stroke-dashoffset: 1` on every path, an empty plate: measured, 0
of 13 lines drawn. Since a drift swap is frozen by definition, the drawing is
handed in finished instead, through the component's own draw tokens, a
zero-duration animation being complete at time 0 with `both` filling to the end
value whatever the play state is. 13 of 13 drawn, measured. The re-ink at the
read mark is untouched, because `--live` drives it from a different token. The
detail reveal needs none of this: its one animation is an ambient ping whose
first frame is a visible ring, and everything else about its swap is a
transition.

What it comes to, on the live rail over 70 seconds: the inked plate steps 8
times against 5 before the reason existed, the detail reveal 6 against 3. Both
are now at their own ceiling, which is how long the card is on screen — 56
seconds of that 70 for the one, 40 for the other. Off screen still holds, and
should: the only way past that ceiling is animating for nobody.

The two periods are deliberately different — 6500 and 7500. Two cards on one
period restyle on the same frame every time, which is the argument
`DEMO_STAGGER` already makes one level up.

The block is optional. A preview that ignores the messages still renders; it
just sits still, and quick look shows it without dots. A preview opened on its own does nothing, because the script only
posts back when it is framed. This is the one place a study folder may carry
script without meeting the JavaScript bar below — it is thumbnail scaffolding,
not component behaviour, and it never goes in `component.js`.

## Two themes, and every page carries its own copy

`index.css` declares every colour it uses as a token in `:root`, and the dark
theme is that same list re-declared under `:root[data-theme="dark"]`. There is
no rule that exists in one theme and not the other, no second stylesheet, and
no `prefers-color-scheme` query — a colour hardcoded past the token block is a
colour that will be wrong in one of the two.

The attribute is the only thing the stylesheet reads, which is what keeps the
dark palette to one block: the two inputs are resolved in script instead, where
they become one answer. The stored choice, or the system's when there is none.
Six inline lines in `<head>` do it before the first paint — a theme that
arrives with the stylesheet instead flashes a frame of the other one — and the
page's own script does it again on load, then keeps listening while nothing is
stored, so an OS switch made with the page open still moves it. Choosing
stores; a stored choice then outranks the OS in both directions.

Without JavaScript a page keeps whatever its bare `:root` holds. On the index
that is the light theme, and the index already needs script for its previews,
its rail order and its counts; on a demo page it is the ground the folder
authored, which is the right thing to fall back to.

A demo page does the same: its own tokens in its own two blocks, and its
own copy of the toggle, the head script and the crossfade, generated into
the page from `tools/demo-chrome/` rather than copied out by hand, so
every copy is the same copy. Still no shared module and no shared
stylesheet at runtime: the folder has to survive being copied out, which
is the same reason its Danish table is its own.

Which theme a folder's bare `:root` holds is the folder's business.
`2026-09-inked-plate-card` is ink by authorship — the plotter ground is that
study's own staging, not a default it inherited — so its `:root` carries the
dark theme and it declares `:root[data-theme="light"]` instead. The attribute
selects either way.

So is the ground itself, but there is a default and `_template/` carries it:
`#f3f2ef` light, `#121316` dark, which is what eight of the ten studies use. A
study may depart from it — the inked plate's ink, the liquid-glass toolbar's
warm stone for the cross-lit stage it needs — and a departure is a decision that
says so in that folder's `notes.md`. What is not allowed is a third thing: the
template sat on `#ddd9d0` / `#161512` for a while, neither the default nor a
departure and with nothing written down, so every study was born on a ground no
study used.

`component.css` is not in it, in any folder. A component owns its colours in
both themes and no demo rule may reach into them, so on a dark page it sits as
a lit plate — which is exactly what it does on the index cards. A study that
wants a dark variant of the component declares one as a modifier, in its own
file, as a decision of the study.

`preview.html` is told, rather than left out. The index cannot reach into a
framed document — over `file://` it is behind an opaque origin — so the theme
rides on the src and over `preview:theme`. Every preview moves its shared
ground with it and nothing else; see **The preview message contract**.

The chip that sits *on* a thumbnail is the part of the index that has to know:
quick look is painted against the preview rather than against the page, so it
inverts with the chrome rather than with the plate it covers.

The choice travels in the link, the way the language does: the index appends
`?theme=` to the link that opens a demo, the demo's back link hands it back,
and `localStorage` is the secondary channel. Only an explicit choice travels —
a theme resolved from the system is not a choice, and the other end would
resolve it the same way anyway.

The index's ground is flat in both themes: `--paper` and nothing over it. It
carried a fractal-noise grain over two corner washes for a while, and the pair
is the background half the portfolios of the moment share. The index is a
mount for studies that each bring a material of their own, and a textured page
was one more material, the only one that was not a study. Dropping the wash
also dropped the grain's second job — dithering the rings an 8-bit gradient
leaves across two thousand dark pixels — since with no gradient there is
nothing to band.

The grain was also, unnoticed, the light card's edge: `--paper` sat 0.6 OK ΔE
from `--well`, and the frame read because the texture stopped at it. So the
light page moved rather than the well, which is pinned to every folder's
`--preview-ground`: `#fdfcfa`, 3.02 from the well against dark's 3.43, and the
frames read as recesses in it. `--surface` went to `#ffffff` to stay above the
page, and `--chip-bg` in light became a recess too, a 4.5% ink tint, because
paper-white at 0.72 on a flat page is no fill at all. Every text token clears
the floor by more than it did: `--muted` 5.78 on the page.

If a ground ever wants texture or light again, the wash is the part to argue
for, and it brings the banding back with it: dither that with noise at one
code value, not with a visible film.

## The demo page's chrome is written once and generated into every page

The switches at the top of a demo page — Sound where the study makes a
noise, then EN/DA, then the theme — are the same control on every page, and
for a while they were ten copies kept by hand. Copies drift, and these had:
the separator read a different token on one page, the language chip blurred
on two, page code had grown inside the chrome's script on three, and the
fixes the index had already taken — a validated language, an address kept
in step with a choice — had reached none of them, because reaching them was
ten edits. So the chrome has one source, `tools/demo-chrome/`, and
`build.js` writes it into each `demo.html` between marker comments, as
committed output.

**Generated copies, not a shared file, and that difference is the whole
point.** A `../demo-chrome.js` that every page loaded would be one file to
edit and one thing every folder depended on: copy a folder out and its
switches are gone; delete the root and every page loses them. A generated
copy is still the page's own copy, written into its own file, so the folder
keeps working when it is copied out, when the index is deleted, and when
`tools/` is deleted. Only the editing is shared. It is the sweep this repo
already allowed for contracts every page has to meet, made mechanical, and
it passes the same test: afterwards, every folder holds its own copy.

**Generated, never edited.** Six regions are the chrome's:

- `head`: the script that sets the theme before the first paint;
- `css`: the cluster, the switches and their touch sizes;
- `crossfade`: last in the page's `<style>`;
- `controls`: the markup;
- `sound-mirror`: where a page has one;
- `script`: the foot script.

Each opens on a `demo-chrome:` marker that says it is generated and closes
on its `/demo-chrome:` twin. Edit `tools/demo-chrome/`, run
`node tools/demo-chrome/build.js`, and commit both. A hand edit between the
markers is a second source of truth until the next run overwrites it. The
generator throws rather than write a page it cannot account for, and writes
nothing at all if any page fails. That covers a missing or doubled region,
chrome markup or a chrome selector outside the regions, a missing token or
face, a page script that does not parse or does not say what its sound does,
and a generated script that does not parse. It proves on every run that
nothing outside the markers moved and that a second run changes nothing.
`--check` writes nothing, and exits 1 when a page is out of date and 2 when
one fails a check.

**The page's part sits beside the chrome, not inside it.** Just before the
generated script, a page carries `<script data-demo-page>`, which sets
`window.demoPage`:

- `da`: its Danish for every key on the page. This is the table that used
  to sit inside the chrome's script, moved as it was.
- `applied`: an optional hook that runs after every language switch, for
  copy a table cannot reach. The mode dial's status line is the case.
- `sound`: on a page that has the Sound switch.

The switches' own strings are the chrome's, and a page table may not repeat
them. Page code that is not chrome, such as the shader's lightbox or the
inked plate's Draw again, is a script of its own after the chrome's, never
inside it.

**The chrome reads six of the page's tokens and nothing else:**
`--demo-gutter`, `--demo-fg`, `--demo-dim`, `--demo-accent`,
`--demo-chip` and `--demo-line`. A page that wants its switches to look
different moves its own tokens, not the chrome's rules. The one chrome
selector a page may write is `.demo__controls`, for where the cluster sits
on that page, after the chrome's region. No page does at present: the mode
dial gave the cluster a line of its own below 30rem while a labelled back
link could not share one with three switches, and gave it back when the
back link became a chevron there.

**The address follows a choice, as the index's does.** Only en and da, and
dark and light, are read from a query or from storage. A click rewrites
`?lang=` and `?theme=` with `replaceState`, so a reload, or the inked
plate's Draw again, keeps what was chosen rather than the query the page
was opened with. Only a choice travels in the back link, EN included. A
default is not a choice, and is not stored.

**The browser's Back and Forward turn that round.** On the way in the address
is the newest thing said about the language and the theme. On the way back it
is the oldest: it says what was chosen when that page was left. A theme picked
on a study was undone by Back, and stored over, and the same the other way by
Forward. So a page the browser brought back (`back_forward`, or a `pageshow`
that is `persisted`, which is how Safari returns one) takes the stored choice
and puts its address in step. The index and the generated chrome both do it.

Checked against the pages as they were, on all ten at 1440, 390 and 320:
720 combinations of width, system theme, query and storage, with every
translated string, label, title, back link and pressed state read back, and
nothing different but the language group's label in Danish, the default no
longer stored, the first frame when storage is blocked, and struck tones'
new switch. Every chip now
blurs; over a flat ground that differs from no blur by at most six levels in
a channel, inside the chip, and only the inked plate's grid shows it.

### The Sound switch

A page carries one only when its study makes a sound. It declares it as
`+sound` on its controls marker and says what the switch does in
`window.demoPage.sound`. The rest of the contract:

- **Off on every load.** It is never stored and never carried in a link. A
  page that makes a noise is asked each time.
- **It makes no sound itself.** It opens the way for the component's
  sound, and the component makes it.
- **It is hidden without JavaScript or Web Audio**, and on an arm-switch
  page until a switch is there to arm. A switch that cannot do anything is
  not offered.
- **It says its word.** "Sound" is its name, `aria-pressed` its state.
  Nothing else up there says there is a sound to switch on.
- **It reaches the component in one of two ways, and both use a channel
  the component already has.** A *token* (`{ roots, token, value }`) is set
  inline on each component's own root and taken off again, as the mode
  dial's click level is. *Arm switches* (`{ arms }`) are pressed rather than
  reached past, inside the page switch's own click, which is the gesture the
  audio policy wants. The page switch then reads as on while any of them is
  armed, so the two never disagree. That is struck tones' shape: each
  faceplate builds its AudioContext in the click on its own switch, and the
  page switch makes one for all four.
- **Local mirrors are allowed.** A copy of the switch beside the state
  whose subject is its sound, written by the generator into a
  `sound-mirror` region so it cannot drift from the original. Every copy is
  the one switch.
- **The index and the previews stay silent.** No preview carries the
  switch, and none sets a component's level. A rail of cards that makes a
  noise unasked is the index performing over the reader.

### The back link is on the switches' line on a phone

Below 30rem every demo page has one line at its top: the back link at the
gutter and the switches at the other end. The back link there is its chevron
alone, in a circle the size of the theme switch, 1.85rem and 2.25rem where
the switches have grown for a finger, placed from the same `top` and the
same gutter the cluster is placed from. Its words stay in the link, clipped
to a pixel, so it is still named "All studies" to a screen reader. On the
index that corner holds the site mark, on the same line as the same cluster,
so the trip between the two keeps its top line.

It was four arrangements across ten pages, and none of them was a decision
about a phone. Six pages had the link 1.6px under the cluster on a touch
screen. Three had it on the cluster's line, overlapping it at 320 in Danish
by 1.8 to 7.8px. The mode dial moved the cluster to a line of its own to
make room. And on all of them a finger got `min-height: 2.75rem`, meant as a
44px target, on the content box: the padding and the border went on top of
it, and the link drew 62px tall beside 36px switches.

**The chevron on every page, not only where the words do not fit.** With
its words the link clears a two-switch cluster down to about 21rem, and
does not clear one with the Sound switch until about 26rem: on one line at
390, glass grades' two are 3px into each other. So a breakpoint per page
would have it a pill on the bento and a chevron on glass grades on the same
phone, and a control that changes shape between two pages of one site reads
as a fault. Width decides the arrangement and `(hover: none)` decides the
size, as everywhere else here.

**The target is still 44px**, through `::after` on the link, and on a touch
screen at every width, where the labelled pill is 2.25rem on its border
box. The inset is `calc(-0.25rem - 1px)`, not `-0.25rem`: an inset is
measured from the padding box, so past a 1px border the plain figure is a
42px target.

**It is the page's rule, not the chrome's.** `.demo__back` is each page's
own, in its own palette and its own letter-spacing, and the block is the
same on every page by hand; `_template/` carries it. With the link out of
the flow each page starts its content from `body`'s top padding instead:
5.6rem, and 6.4rem on a touch screen, which is 2.5rem under the line either
way. On a touch phone the kicker starts at 102.4px on every page, where it
had been anywhere from 115 to 174.

The inked plate takes Draw again along. Its `.demo__bar` is what is placed,
and both controls in it are their glyphs: left behind, Draw again was a row
of its own between the line and the heading, which is the arrangement this
replaces.

From 30rem up nothing moved. The link is the labelled pill where each page
had it, with a pointer the size it was.

Checked on the ten pages and the template at 320, 360, 375, 390, 430, 480,
481, 768 and 1440, in both languages, with touch and with a pointer: 396
combinations. Nothing scrolls sideways. Below 30rem the link is round, the
theme switch's size, centred on it and on the content's left edge, never
nearer the cluster than 19.7px, which is 320 with three switches in English.

## JavaScript

Vanilla HTML and CSS by default, and the default is not a formality: a
component that needs no script cannot break in one. Hover, focus and state
transitions are CSS and stay CSS.

Add JavaScript when it carries its weight, which is either of two things. The
study depends on the interaction — a disclosure, a carousel, a drag. Or it
materially changes how the thing looks and feels and CSS genuinely cannot do
it.

That second half used to be missing, and it cost something real. A grid cannot
tween a re-pack — track counts are not interpolable and neither is a tile's
placement — so the bento study softened its own layout changes with a dip that
moved nothing, which is a poor answer to the question that study is about. The
View Transitions API does move them, and it needs script.

The bar is *CSS cannot do this and the difference is worth a file*, not *this
would be easier in JS*. Ease is not a reason. A thing CSS does badly is.

When JS is needed it goes in a plain `component.js` — no framework, no build
step, no dependency — and **the component still works without it**. Script
enhances; it does not constitute. A study whose markup only makes sense once
its script has run has put the component in the wrong file. `component.html`
never carries a `<script>` tag either: `demo.html` and `preview.html` load
`component.js` the same way they load `component.css`, and a folder copied out
takes both.

"No framework" is about the component, and it holds: nothing a study's own
pages load may need one. A generated React adapter is not an exception to it,
because the component is not in it — see the next section.

### View-transition pseudo-elements are the exception to "no global selectors"

They attach to the document root and cannot be scoped by nesting, so the rule
above cannot be met literally. It can be met in substance. A study that wants
them declares `view-transition-class` on its own elements and selects
`::view-transition-group(.slug-thing)`, which matches nothing but this
component's own elements — which is what the no-global rule is for.

Never `::view-transition-group(*)`. That is every transition on the page,
including ones this component knows nothing about, and it is the exact failure
the rule exists to prevent.

One thing does not survive the boundary: those pseudo-elements inherit from
`:root`, not from the component, so a `var(--slug-…)` written in one resolves
against a root that has never heard of it. A study that wants its transition
tunable publishes the value onto `:root` from its own script for the length of
the transition, and the rule carries a literal fallback for when no script
ran.

**A transition takes the page's clicks unless it is told not to.** The
pseudo-element tree is laid over the whole viewport and takes every hit test
for as long as it runs, so a click anywhere lands on the root and does nothing.
`2026-09-bento-grid`'s ladder re-packs for 460ms of every 1200ms, which left its
demo page's back link, theme switch and other boards dead more than a third of
the time. `pointer-events: none` on `::view-transition` is the obvious answer,
and on its own it changed nothing, measured: while the root is captured,
nothing under the overlay can be hit either. It takes both — the overlay
passing hits through, and the root left out of the capture with
`view-transition-name: none` — and a study that animates only its own elements
loses nothing by the second: the page stops being cross-faded on every
transition, which it never had a reason to be.

Neither `::view-transition` nor the root has a class form, so neither can be
scoped the way the groups are. They are scoped by time instead: the study's
script marks the root with a `data-<slug>-…` attribute for the length of its
own transitions — the window it already publishes its duration in — and both
rules key off it, so they match nothing while anything else on the page is
transitioning.

**Only the newest transition cleans up.** A document runs one at a time: a
second skips the first, whose `finished` settles while the second is on
screen. The bento's cleanup then took the names and the mark off the change
that was running, so a tile tapped inside another's 460ms jumped, over a page
that took no clicks.

## A React adapter, generated

A study may carry `component.react.jsx`: the component as a standalone React
component, for dropping into an app or into a Figma code layer. It is allowed
because it is an adapter rather than the component. The component is still
`component.html`, `component.css` and `component.js`, and the adapter is
something that carries those three into a React tree. It is optional and
per-study — not in `_template/`, and never a sweep. A study gets one when
someone wants to take it somewhere.

**Generated, never edited.** `tools/react/<slug>.js` at the repo root builds
it: the CSS and the markup are embedded verbatim, and `component.js` is embedded
with only its boot swapped for a returned `setup()`, because React mounts after
the script's own document scan has already run. Change the study, run the
generator, commit both. A hand edit is a second source of truth until the next
run overwrites it. The generator asserts the shape of the script it edits and
throws instead of emitting an adapter that never boots.

**It imports `react` and nothing else.** An import only one host can resolve
makes the file not standalone, so nothing Figma-specific goes in. The prop
list is exported as a plain `properties` object — type, label, range and
default for every prop — and a code layer's panel, or any other host's, is
built from that.

**Props reach the component the way everything from outside already does:**
written onto the component's own root as the custom properties and modifier
classes `component.css` defines. The property block is the prop list, which
is the test the block was always held to, now with a panel attached. The
adapter never styles the component. It plays the part `demo.html` plays —
it loads the fonts, with `loadFonts={false}` for an app that loads its own —
and hands over tokens. Where a modifier carries its own values, props that
would write over them are gated. A modifier axis becomes one prop that picks
the class — the shader's `palette` and `form` — and since each palette carries
its own colours and band and each form its own scale, warp and relief, the
eleven token props only land when `tune` is on; untuned, every combination is
the one on the demo page.

**The folder still survives being copied out.** The adapter is
self-contained, so a copied folder keeps a working one; what it loses is the
means to regenerate it. `tools/` is the one directory outside the study
folders that knows about them. It holds these generators and the demo
chrome's, and that is allowed because nothing loads from it: no page, no
preview, no adapter at runtime. Delete it and every study, the index and
every generated adapter keep working. "No build step" is a rule
about what the site serves, and the site serves nothing built — the adapter
is committed output. One generator per study, and they share nothing: which
tokens become props and how each lands is the part worth writing by hand,
and it is the first thing a shared generator would abstract away.

The demo chrome is one generator for every page, and that is not a
contradiction. An adapter is the part of a study worth writing by hand,
while the chrome is identical by contract, and having it identical is
what it is for.

**A host that unmounts is new, and it found a bug.** Nothing on the site ever
removes a component, so nothing ever tested one being removed. The shader's
loop ran on after its root left the document — measured at 360 frame requests
a second after unmounting three instances, with React's StrictMode double
mount leaving two more running unseen. Pausing on the way out did not help:
`getComputedStyle` on a detached element returns empty strings, every token
falls back to its default, and `--run` reads as 1 again. `component.js` now
stops when `root.isConnected` goes false. Any study with a loop or an
observer needs the same guard before it gets an adapter, and the fix belongs
in `component.js`, not in the adapter, because any host can remove it.

**The check.** Bundle it into a React page under StrictMode, mount several
instances, change a prop, unmount. Read the tokens back off the root with
`getComputedStyle` rather than trusting that they were set, count WebGL
contexts and frame requests, and narrow to 320px. For the shader, that meant
one shared context for every instance, warp handed in and taken back out
again, and 0 frames a second after unmount.

## Folders are independent

Never edit or refactor across folders. Never extract a shared stylesheet, a
shared token file, or a shared anything. Two studies that solve the same
problem the same way should contain the same code twice — the duplication is
intentional, because each folder has to survive being copied out on its own.
`tools/` is not an exception. It holds two kinds of generator, and
nothing loads from either: a study's React adapter, one generator per
study, and the demo pages' chrome, one generator for every page — see **A
React adapter, generated** and **The demo page's chrome is generated**.

When asked to add a study, touch that folder and nothing else — with the
single exception below.

Two things legitimately sweep every folder, and both are the same shape. One is
an identity change — the site was renamed, and each `demo.html` carries its own
copy of the back link's strings. The other is a page contract every demo has to
meet, which is how the language switch arrived, how the theme switch did, how
the page arrival did, how the `<main>` did, how the Figma link did, how the
GitHub link did and how the back link came onto the switches' line on a phone:
each folder gets its own copy, written into its own file, in its own palette.

Neither is a refactor. The test is what the folder owns afterwards: a sweep
that leaves every folder holding its own copy is a sweep; one that leaves them
sharing a file is the thing this rule forbids. Adding a contract like that is a
decision about the whole repo — make it deliberately, write it down here, and
put it in `_template/` so the next study is born with it.

The chrome is the contract that is now written once: changing it is an
edit in `tools/demo-chrome/` and a run of the tool, and every folder
still holds its own copy afterwards, so it is a sweep, not the thing
this rule forbids.

## The landing page

`index.html`, `index.css` and `index.js` at the repo root are the index: a
carousel of every study, each card linking to that folder's `demo.html`.
This is site chrome, not a study — it has its own class names and its own
stylesheet, and it never links a `component.css` or reaches into a study's
classes. A study folder must keep working with the index deleted.

Each card iframes that folder's `preview.html` — so the index shows the live
component, not `ref.png`. A reference image is a record of what the build was
based on rather than something the site shows, which is why one can be
withheld — see the folder structure above — without any page changing.

### The rail leads the first screen

The page is a showcase, and for a while it opened on a statement about the
work instead of the work: a mark on a line of its own, a 64px headline, a
four-line lede and a meta row put the first card at y=627 of an 802px laptop
window, with 27% of it showing. The fold was measured line by line — the
lede's fourth line costing 28px of it — while the masthead's height was taken
as given, and the height was the thing to question.

Two moves answer it. **The site mark sits on the controls' line**, the bar the
page always had room for, rather than above the headline as a label saying the
site's name a second time. `--bar-top` is the cluster's inset and `--bar-h`
its height, and the mark takes both, so the two centre on each other without
either being positioned against the other. Below 23.25rem the two no longer fit
side by side, and the name steps out of sight while the mark stays on the line
alone; the name is still read out. It took its own line under the cluster for
a while, 63px of a 700px phone's first screen. The cluster stays in the corner
at every width for the reasons given beside that rule in `index.css`.

**From 64rem the masthead is a band**: the headline at the left on three lines,
and beside it the lede and the Figma button, above a full-width rail. It was a
column one card wide beside the rail for a while, and that is worth knowing
before trying it again. It put 95% of the first card on screen at 1470x802, and
it cramped the masthead into 308px: the headline on three lines, the lede five,
and the Figma file a mono value in a meta row nobody's eye went to. The band
gives the headline two lines and the lede a readable measure, and it pays for
the height with the rail's head, which went from two rows and a row of filter
chips to one slim line.

**The band stands on the rail's columns.** The headline spans the first two
cards and the lede starts where the third card does, two cards wide, from the
same `--card-w` and `--rail-gap` the track lays the cards out with — so the
masthead's edge is a card's edge at every width and in both card sizes:
x=720 at 1470, 824 at 1920. The two halves used to be shares of the page,
centred on each other, which put the lede at an x nothing else used, 156px
from the headline at 1470 and further at 1920, with neither tops nor bottoms
meeting. They are top-aligned now: the lede starts on the headline's line and
runs on under it. Where the window is too narrow for two cards and a lede,
below about 1100px, the lede keeps 24rem and the headline's column gives way,
so the band holds without the card edge.

**The headline is a sentence about what the site is.** "A working
collection of components, exploring interaction and aesthetics." It was the
second half alone for a while, which said what the work was about and not
what it was. At twice the length it is set at 40px rather than 52, so it is
three lines in the band's two-card column rather than four; at four, the
first card's title went to y=851 on a 1470x802 laptop, under the fold. On a
390 phone it is four lines, and the title is 67px lower than it was — already
under the fold there before. `og.html` sets it at 60px and 24ch for the same
reason.

**The masthead had a field rule for a day, and it came out.** The site mark's
dots drawn as a line between the masthead and the rail, sized along a wave
with an accent peak drifting through them. Quietened once, it still did not
work: a third thing between the lede and the cards that neither belonged to
the masthead nor introduced the rail, and the gap it sat in was doing the
job better empty. The masthead's bottom padding went back to what it was.

**Its spacing is one scale, smallest inside and largest at the edge**: 20px
from the lede to its button, 40px from the mark's line to the headline, 56px
from the masthead to the rail. It was the other way round, 47px above the
headline and 24px between the Figma button and the rail's own row of pills,
so the button read as one of the rail's controls and the top felt cramped
exactly where it should have ended. A one-block version was tried on a branch
and dropped: stacking the lede under a one-line headline aligned everything to
one edge, but it put the headline 20px under the mark and left the button
floating mid-page, aligned only to the headline's full stop.

**A shorter window gets a narrower card**, 288px rather than 336 below 60rem of
height, so a card's title is on screen with its thumbnail and not a scroll
under it: the frame is 4:5 off the card's width, and at 336px the title sat
under the fold of a 1470x802 laptop. 288 keeps `--preview-scale` an exact 0.6.
It answers to height because the fold does, and a tall screen keeps the wider
card, which is also what lets a wide rail keep looping. Measured with the
arrival finished: the first card's title clears the fold by 25px at 1470x802
in both languages, at y=777, and has room to spare from 900px of height up.
The spacing scale above cost 43px of that against the band before it, most of
it the gap above the rail; the phone's first title went from y=754 to 778 at
390x844, still above the fold. It does not
at 1280x720, nor at 1024x768 in Danish, nor on a phone, where the masthead
stacks above the rail; the original masthead showed 27% of the card at 1470,
title nowhere.

The masthead no longer carries a date. "Latest 2026 · 09" was written from the
newest card, and while every study was from one month it said nothing the cards
did not.

A touch release is the platform's, end to end — its momentum, its snap, its
deceleration curve. Nothing in `index.js` animates the landing.

Four attempts got here, and each failed for a reason that only made sense once
the next one failed too. Driving `scrollLeft` from rAF is a main-thread scroll
update per frame: two or three visible hitches in every landing on a phone.
Handing it to `scrollTo({behavior:'smooth'})` is smooth but its duration is the
browser's, nothing exposes it, and over one card it is finished before it reads
as motion. Translating the row instead is smooth and the duration is ours — but
the fling is still running underneath, so the two distances add up, the rail
travels much too far, and committing the real scroll snaps it back. And a fling
cannot reliably be cancelled from script: the write meant to stop it is a no-op
when it asks for the position the scroll is already at.

What was wrong sat upstream of all of it. `scroll-snap-stop: always` makes a
fling stop at the next card rather than running through several — but only if
snap is on when the browser *plans* the fling, and snap was off for the whole
gesture so that a finger landing on a drifting rail is not yanked to the nearest
card. It was off at exactly the moment it needed to be on.

It only has to be off while the rail is **still**. Mandatory snap applies at the
end of a scroll, not during one, so giving the class back on the first
`touchmove` yanks nothing — the scroll is live by then — and the fling that
follows is planned with snap and snap-stop in hand. One swipe, one study,
landing on the mark, and not a line of it on this thread.

`endTouch` then only picks which of two things is true. A flick: hands off
entirely, `landFlung` waits for `scrollend` and the platform does the rest. A
slow drag: there is no fling to fight, and snap on its own would return a short
drag to the card it started on — right for a stray touch, wrong for the
deliberate short drag this rail is mostly used with — so `landWalked` scrolls it
one card on, smoothly, as the only thing moving. `FLICK_SPEED` over the last two
`touchmove` samples is the whole of the distinction; the full velocity sampling
this replaced ran on every scroll event of a gesture to feed arithmetic that
decided the target, and that arithmetic is what used to land cards off the mark.

A press that never moved takes the same walked path, because snap is still held
off and giving it back to a rail standing between two cards is the yank.

`gesturing()` counts the landing as the rail still moving, so the read mark does
not start a card until it has arrived.

What ends the landing is `scrollend`, and a backstop timer behind it in case
none comes. The backstop alone was a second of dead air: the card was on the
mark, visibly stopped, and nothing had started — the animation is told to run by
`settleWork`, which the landing has to finish first. So a quiet poll sits beside
`scrollend` and ends it as soon as the rail has stopped moving, about 90ms.

Quiet is not enough on its own to go on. `scrollLeft` quantises to whole pixels,
so the tail of an ease-out sits on one of them for longer than those two ticks
while the scroll is still live, and ending the landing there would start the
previews under a rail that is still moving. The poll therefore wants the rail
quiet *and* on a snap position: landed, not merely slow. Anything else waits out
the backstop, which is what it is for.

**On testing this.** A throttled Chromium reported the rAF version as flawless —
every frame 16.7ms, nothing dropped — on code that stuttered plainly on an
iPhone. It has no touch scrolling and no momentum, so the fling path cannot be
exercised in it at all, and with snap live a synthetic `scrollLeft` write is
undone before it counts. What a harness here can check is the rail's own
decision — which branch, how many cards — and not how a platform lands it. Where
the question is how something feels on a phone, the phone is the instrument, and
a green harness is not evidence. Note also that Chrome on iOS is WebKit: "tested
in Chrome" means two different engines depending on the device.

### What stops the drift, and what only holds it

The rail drifts on its own until a reader takes it, and the two are different
things. `driftStop(byUser)` is final — only the play control brings it back —
while `driftHold`/`driftRelease` is the rail deferring to someone who is there
and picking up again when they are not. Reading a gesture as the first when it
was the second is how the carousel ends up dead on a page nobody has touched.

Both of those went wrong the same way, by taking a proxy for the thing.

**A wheel is only the rail's if it is sideways.** Any wheel over the track used
to stop the drift for good, and a vertical wheel over the track scrolls the page
past it and leaves `scrollLeft` exactly where it was — measured. So scrolling
down the page to reach the rail killed the carousel on the way. On a 1440x810
laptop the track's box is 86% of the fold, which makes that the ordinary way to
arrive rather than an edge case: the drift was off before the rail had been
looked at. Predominantly horizontal, or shift held, is the rail being taken;
anything else is the page moving past it, and the pointer being there already
holds the drift and lets go again on the way out.

**A pointer holds the rail by moving, not by being there.** Presence was the
proxy, and at 86% of the fold "on the rail" is indistinguishable from "on the
page": a cursor parked mid-screen held the drift for as long as the tab stayed
open. So movement holds it and stillness lets it go, after `POINTER_IDLE`. Any
move re-holds at once, which is what keeps the rail from travelling out from
under a reader — they need only have moved within that window, not be moving
now. Measured on a 1440x810 viewport: parked, the rail is held for the first
2.5s and drifting again by 6.5s; nudged every 700ms, it stays put throughout.

**Except over a card, where it holds for as long as the pointer is there.** The
idle release carried a fifty-word note out from under someone reading it, and
motion has no business continuing under a hover — the owner's call, and the
right one. So the idle rule now covers only the track's gaps and gutters, where
a parked cursor is furniture; a card under a mouse or a pen holds the drift
until the pointer leaves it. A card that drifts in under a still pointer counts
as hovered too: it lifts under the cursor and the rail stops with it there. A
finger's gesture stays with the touch handlers.

**A pointer moving is not the same as a pointermove.** A browser dispatches one
of its own when the content under a stationary cursor changes, so `:hover` can
land on whatever is under it now — and a drifting rail changes that every frame.
Taken at face value, the rail's own motion reads as a reader being there and
holds the drift, which leaves the carousel still except for a frame or two after
each idle release. The synthetic move carries the coordinates the pointer
already had, so comparing them is the whole of the distinction. A headless
harness will not show this: its cursor is virtual and it does not do the
hover recalculation, so the guard has to be reasoned about rather than measured.

**Reduced motion decides whether the rail sets off, not whether it can.** These
were one test, `driftable()`, and folding them together meant a reader with the
preference set got no drift *and* no control — the play button was hidden along
with the thing it starts, so there was no way in at all. Content that moves by
itself is what the preference is about, so the rail does not; a reader who
presses play has asked for this one, and leaving that open is what the
preference is for rather than something it forbids. `driftable()` is now
`loopable()` alone and `driftsUnasked()` carries the preference: it gates the
boot timer and the resize restart, and nothing else. The control is offered
from the first paint in that case, because it is never going to appear on its
own.

The play label lost its "again" with it. Under reduced motion the rail has never
set off, so "Start the carousel again" was wrong in exactly the state where the
control matters most, and the word carried nothing a reader needed in the other.

The rail loops, and so drifts, while the row can cover the viewport with a card
to spare: `client <= (ring - 2) * step`, which with twelve in the ring — ten
studies and two forthcoming slots — and a 336px card is 3640px, ten steps of
336 and the 28px gap. The 288px card a short window gets lowers that ceiling,
to 3160px, which is one reason it is keyed to height: the wide screens that
would reach it are tall ones, and keep the 336px card. Past that it is finite
and the drift control hides itself — the one case documented under
`loopable()`, and the ceiling rises by a card with every study added. A wider
screen than that needs a wider card, and the pair to keep in step is `--card-w`
and `--preview-scale`.

**The loop never writes the scroll while the browser is scrolling.** A card that
leaves one end is given the other end's `order`, and what keeps the screen still
is a runway: a blank item in front of the first card, `--rail-runway`, that grows
or shrinks by the card's width in the same breath. It used to be `scrollLeft`,
pulled back by a card, and a few quick flicks sent the rail round the whole set
many times over. A browser plans a glide to a fixed `scrollLeft`, so a rail
pulled back under one is a card further from the target, crosses the seam again
on the next frame, and is pulled back again. Simulated, a glide of three cards
travelled thirty-one. A swipe that lands mid-glide met the same write once: the
gesture put the old position back, and forty quick swipes jumped fifteen times,
by up to five cards. With the runway those are three cards and none.

The runway is 60 cards and is put back to that when it has changed by half,
which is the one scroll write the loop has left. It happens while `index.js` is
itself what moves the rail, or once the rail has been quiet for 250ms, and never
from a scroll event (`recycle`'s `live`). At that same quiet moment a rail
standing between two cards is walked onto one, since a wheel could leave it
there. It has to be an item of the row and not padding: padding wider than the
track makes the track that wide. Not checked on a Mac's own trackpad momentum or
on an iPhone, which are what it has to hold on; what stood in for them is
a glide that keeps to its target, real touch events in Chromium, and wheel
events in Chromium and WebKitGTK.

**When the control is missing, those are the two reasons**, and they are worth
telling apart before looking anywhere else: the row is too short to loop, or
reduced motion is set. Everything else about the drift is about when it stops,
not whether it exists.

**Tab gets the row in the file's order.** The loop reorders cards with flex
`order`, and Tab follows the DOM, so on a rotated rail the next card by Tab
was wherever the ring had put it: from 06 to 07 the rail jumped seven cards
backwards, 07 at x=-1391 while 01 sat at 9. Keyboard focus arriving in a card
now puts the ring back in the file's order and holds the recycle off for as
long as focus stays in the row (`keyHold`), so the rail is finite exactly
while it is being read by Tab: the next card is the one beside this one, and
the last leads out of the row rather than round it, which is what keeps Tab
from looping forever. The card that took focus keeps its place on screen, or
comes to the mark if it had been off it; only its neighbours change. Focus
leaving the row, or going back to the track itself, lets go, and the recycle
puts the loop back without moving anything on screen. Keyboard only, because
keyboard focus has already stopped the drift for good, and a drifting rail
needs the recycle. Checked by focusing every card in file order on a rotated
rail, both ways — not with real Tab presses, which a hidden automation tab
does not receive. Later checked with real Tab presses in a rendering headless
browser: 01 to 08 in order at 1920 and 1470, and out to the footer after the
last. A card Tab lands on is also brought fully into view (`bringIntoView`):
the browser's own focus scroll is "if needed", and a card with a sliver
showing does not count, so at 1920 Tab stopped on a card with 2px of it on
screen.

The pointer path still steps itself, through `stepTo`, and keeps the old
arithmetic. There is nothing native to defer to there: the drag is scripted from
`pointermove`, there is no momentum, and restoring the runway mid-step has to
move both ends of the animation underneath it. A hand that arrives during a step
stops it (`stepStop`): with both writing the scroll, six quick drags travelled
10.3 cards to go 6.

**A press counts from where the rail is going, not from where it is.** Counted
from the scroll, one that landed during a step only bought back what was left
of it, and five quick presses on Next moved three cards. A held arrow key is
the exception and steps every 240ms: its repeats come thirty times a second,
and under reduced motion, where a step is a jump, they ran 35 cards in two.

Cards run their preview in place, via the message contract above. The quick-look
overlay iframes the same `preview.html` again at full logical size with pointer
events *on*, so there the component's real `:hover` does the work and no message
is involved. Both routes load the same file — there is no second thumbnail to
keep in step.

**Quick look is always on the card.** Its chip sits in the thumbnail's corner
as a glyph at rest and widens to say "Quick look" when the card is hovered or
focused, by opening a grid track from `0fr` to `1fr`. It comes after the card's
body in the markup and is placed from the card, `var(--card-w) * 1.25` down,
so Tab reaches the study's title first and a screen reader meets the name of
the thing before an action on it. It
was at opacity 0 until
then, and the variants it opens onto — five to seven a study — were behind a
control nobody had a reason to look for. On a coarse pointer it says its words
from the start.

**"Open study" leads quick look's links by size, not by a box.** It is the
accent at 17px on its own line; under it, 16px down, "Open in Figma" and
"Open on GitHub" sit side by side at 13px in the text's own grey, turning
to the ink on hover. All three were one row of identical accent links for a
while, which made the way into the study the same weight as the two ways out
of the site and, on a narrow panel, split the Figma and GitHub pair across two
lines. An outlined accent pill was tried for "Open study" and sat badly beside
two text links; a filled one would have read as the Figma file's button. Every
link keeps a 24px target whatever its size.

**On a phone held upright, quick look gives the room to the component.** The
stacked panel used to narrow itself to the scaled preview, and on a 375x667
phone that put it on its 288px floor: the note ran seven lines, the preview
fell to 0.43, smaller than the card that opened it, and "Open study", Figma
and GitHub were all below the panel's edge. Below 30rem now the panel keeps
the full width the overlay gives it, the variant dots sit 4px apart so seven
32px dots and the pause fit one row (6px wrapped them, 3px over), the note is
three lines, and on a phone under 45rem tall it is not shown at all — it is
the note on the card just tapped. The links stay at the panel's foot, sticky,
for a panel that still has to scroll. Measured in a rendering headless
browser with touch: 0.61 at 375x667 and 0.57 at 320x700 in Danish, 0.74 at
390x844 with the note, every link inside the panel; 320x568 still scrolls, at
0.43, with the links held in view.

**The variant dots are controls, and are drawn as ones.** Inactive dots are
`--muted`, 5.68:1 in light and 5.13:1 in dark on the panel; they were the
hairline, about 1.6:1 and 2.2:1, under the 3:1 a control's mark owes. The
current dot is the ink, so it is the current one even while the countdown
marker is travelling to the next; it used to share the others' colour.

**In landscape from 48rem, quick look sits side by side**: the preview on the
left at the panel's full height, and the title, the variants, the note and the
links in a 20rem column beside it. Stacked, the bar above and the footer below
took the height a 4:5 preview needs, so a 1440x810 laptop showed it at 0.75 in
a panel 360px wide — "full size" smaller than the card that opened it. Side by
side, the same laptop shows it at 1:1, the size its hover states were drawn
at, and a phone on its side goes from a scrolling stack to 0.60 with nothing
hidden. `fitStage` works the scale out from the room the overlay has less that
column, and the stage is sized from the scale, so nothing measures itself.
Portrait stays stacked: a 768x1024 tablet ran at 0.81 side by side and has
room for 0.99 stacked.

**Quick look plays the variants until a reader takes one, and then stops for
good.** It steps through them every `AUTOPLAY_MS` on opening, which is how a
pointer that never reaches the dots learns there are variants at all. It used
to start again after every pick: `showVariant()` ended by queueing the next
step, so the variant someone had just chosen moved on four seconds later, and
only a pointer resting on the preview held it. A keyboard never did, and a
finger's tap is an enter and a leave in the same moment. Now a dot, an arrow
key, focus moved inside the panel or a click into the component turns
`autoplay` off until the overlay closes. That is the rule a preview's own
rotation keeps, one level up: a reader outranks it, for good. The pointer's
hold is still there and still lets go, because it is a different thing — a
reader looking, not a reader choosing.

The focus rule looks away once. `open()` puts focus on the close button
itself, and counted as a reader, that would stop every overlay before it had
played a step. A click into the component is read off this window losing focus
to the frame, since nothing inside an iframe reaches this document.

The button in front of the dots is the way back, and the pause WCAG 2.2.2 asks
of anything that moves by itself for more than five seconds. It is the drift
button's pair: the same two glyphs, the label written from state in `index.js`,
and under reduced motion it starts on play, so the variants wait to be asked
rather than being unavailable. The button and the dots are one group, and where
the panel is too narrow for the label beside them the label takes its own line,
rather than the sixth dot wrapping under the first five.

The visible label is not a live region. It follows every step, and as one it
had a screen reader say a new variant name every four seconds for as long as
the overlay stayed open. `.lightbox__announce` is: it sits off screen, and only
a pick writes to it.

`og.png` at the root is the social card: a 1200x630 render of the masthead,
kept as a file because no scraper runs the page, and as a PNG because none of
them will rasterise an SVG. Slack, Discord and iMessage resolve a relative path
against the page they fetched; Facebook and LinkedIn want an absolute one. The
host is `interface-studies.pages.dev`, so the index's `og:image` carries it and
`og:url` and `<link rel="canonical">` name the page. Those three are the only
places the host is written down — move the site and they are what moves.

`og.html` is what that PNG is a photograph of. It is not a page anyone visits
and nothing links to it; it exists so that changing the card is an edit rather
than a rebuild-by-eye, which is what the first two versions were. Its head
carries the render command. The masthead's copy is in it by hand — the h1 and the
lede — so a headline change means editing `index.html`, then `og.html`, then
re-rendering, and skipping the last two leaves a link that pastes as one page
and opens as another.

It has no meta row, and that is deliberate. The masthead carried the newest
study's date for a while, read off the cards at runtime, and baked into a PNG
a date is wrong from the next study onward — so is a count. The card carried three facts that
do not move instead, Exploring, Stack and Each study, and not moving was all
they had going for them: one repeated the headline, one only made sense to
someone who had read these rules, and the stack stopped being the whole story
once studies began getting React adapters. So below the rule is the lede and
nothing else, broken by hand at its comma, since a fixed-size image has no
width to reflow into. The domain is not on it either: every unfurl prints it
under the card already.

**The rail's head states a count, not a position.** It read "Study 04 / 08"
off the read mark for a while, and nothing said which card that was, with the
drift moving and the gutter fading, so the counted card's number chip was
filled to tie the two together. That made two things changing by themselves
on a rail that already drifts, to say what the progress rule under the cards
and the cards' own numbers already said. Both went: the head says "10 studies",
unpadded, in both views and in the same place, "1 study" when the filter
leaves one, and no card is painted for being at the mark. `.is-active` still
marks it, for the preview that plays on touch. Lifting or outlining the card
itself was tried once too, and made the row look misaligned rather than
focused.

The left gutter is empty at rest: the track is masked clear up to a rail gap
short of the first card and fades in across the gap, because a looping rail
always has a card before the first, and that card is the last forthcoming slot,
whose dashed edge read as a card that had failed to draw. Drifting cards leave
by fading. The mask takes the track's own focus ring with it, so the ring is
drawn round `.rail` instead. It has not been measured on a phone; a masked
scroller is the arrangement the filter's chip row used, and a phone is the test.

Closing quick look puts the page back where it was instantly, whatever html's
own `scroll-behavior`: smooth scrolling had turned that restore into a visible
scroll on every close.

**Quick look closes over 320ms, and everything can happen in them.** Opening
another study finishes the first close at once, because the scroll and the focus
to go back to are read off the page and a locked page has neither. A second
Escape does nothing: it used to start a second timer, which shut whatever was
opened next. And the frame is put into the page afresh for each document,
never navigated: a frame navigated in place adds to the browser's history, and
four quick looks put seven steps between a reader and Back.

The rail ends on its own rule: `.rail__progress` is both the scroll position
and the line under the cards, so its track is always drawn and only the fill is
conditional. The fill is the whole track scaled from its left end, so moving it
is a transform rather than a width relaid out on every step. The footer has no
`border-top` of its own — it used to, 98px below
the progress track, which was the page drawing the same line twice with nothing
in between.

The preview iframe renders at a fixed logical viewport (`--preview-w` /
`--preview-h`) and is scaled down to the card by `--preview-scale`. That factor
must equal `--card-w / --preview-w` exactly, at every breakpoint, or the
thumbnail will not fill its frame.

`--well` is the second cross-file invariant, and it is the same shape: it must
equal the `--preview-ground` every folder declares — `#f3f2ef` light, `#191b1e`
dark — because this stylesheet cannot reach into a framed document to ask. The
card frame and its loading skeleton are painted in it, so the skeleton dissolves
into the thumbnail rather than stepping to it. It was `--surface` until it was
measured: in dark the two are the same value and nothing showed, but in light
`--surface` was `#fbfaf8` against that `#f3f2ef` ground, so every card sat 2.4
OKL light for the length of its skeleton and dropped the moment its preview
landed. `--surface` keeps the work where being the page's raised surface is the
point — the quick-look panel, the rail buttons.

The index is bilingual (EN/DA). Every translatable string in `index.html`
carries a `data-i18n` key — or `data-i18n-aria` / `data-i18n-title` for the
attribute — and `index.js` holds the Danish table; English is the markup itself,
so it needs no entry. A new study's card copy needs its keys adding there
too, or it stays English when the page is switched. Quick look shows variant labels
in whatever language the preview reports them, since those strings belong to the
folder.

A `demo.html` carries its own strings, as `window.demoPage.da` in a
script of its own, and its own generated copy of the selector and the
applier. There is no shared module at runtime, because the folder has
to survive being copied out. The index appends `?lang=` to the link that
opens a demo, and the demo's back link hands the choice back;
`localStorage` is the secondary channel, because over `file://` each
document gets its own opaque origin and does not share it. A switch keeps
the address in step, as the index does. `_template/` carries the page
script to fill in. Translate the page's own prose, and the component's
sample copy where the study carries it in both languages — see below.
Class-name hints stay as they are.

**A component's sample copy can follow the language, and the goal is that every
study's does.** It used to be a rule that sample copy stays as written, and a
study written in Danish showed Danish on the English page: two reviewers took
the inked plate's "Bølgelængder" and "Samdrift på tværs af teams." for strings
someone forgot to translate. Now English is the markup's and a study may carry
a Danish set beside it. The demo page marks each sample string with a
`data-i18n` key under `sample.*` and puts the Danish in its own table, like
the rest of its prose. The preview takes the language the way it takes the
theme — `?lang=` on its src, `preview:lang` if the index is switched with it on
screen, and re-stated on `preview:ready` — and re-words the component without
redrawing it; the variant names it reports to quick look follow too. The index
writes `theme` and `lang` into a preview's src one parameter at a time, so
neither overwrites the other. The inked plate is the first study to do it, and
the mode dial was born with it; the others keep their copy as written until
each is given its Danish, one folder at a time, and `_template/` carries both
halves for a new study. The Figma file's copy of a study is not reached by any
of this.

**The applier reads and writes `innerHTML`, not `textContent`, and the
generated applier does, so every folder's copy does.** A demo page's prose
wants markup the sentence needs — a `<code>` around a token name, a
`<strong>` numbering a step — and `textContent` cannot carry it in either
direction. It is the capture that makes this a trap rather than a
limitation: the English fallback is read off the node at boot, so with
`textContent` it is captured already flattened and the first `apply()` on
load strips markup that was in the markup, before anything has been
translated and whatever language the reader is in.
`2026-09-shader-token-field`'s own `<code>--settle</code>` had been going
that way unnoticed.

It is safe here in the way `innerHTML` usually is not, and the reason is worth
stating so nobody has to re-derive it: every string it sets is a literal in the
page or in the table beside it. Nothing from a URL, a field or a fetch reaches
that line. A translation table fed from any of those would be the problem, and
this assignment would only be where it surfaced.

The card list is hand-maintained in `index.html`. Adding a study means
adding one `<article class="piece">` block to it, pointing at the new folder's
`demo.html` and `preview.html`, and carrying a `data-date` — `index.js` sorts
the rail by that, newest first, so where the block is pasted does not matter.
For a while it did: mandatory snap held the card that was first before the
sort, so a block pasted anywhere but first booted the rail a card off, and
`order()` now returns the row to its start after moving it. Leave the
`piece__no` em dash alone too: the number is written from the card's position
once the rail is sorted. Both used to be typed in, and both were a
second source of truth for something already stated once — a card added at the
front invalidated every number below it, and two sessions adding one at the
same time left the order to whichever way the merge fell. Without a `data-date`
a card falls back to the month in its folder name, which sorts it behind
anything dated in that month.

The card is an `<article>` with a stretched link on the title rather than an
`<a>` wrapping everything, because the quick-look button lives inside the card
and an anchor may not contain a button. Everything the overlay shows is read
back out of that block, so no title, note or path is written twice. That is the
only file outside the study folder that a new study may touch.

### Earlier versions of the index are archived, not kept in step

When the index changes enough that its old design is worth pointing at — from
a study, from the Figma file, from a later version saying what it changed — the
old version is kept in `archive/YYYY-MM-index/`, and the commit it came from is
tagged `index-YYYY-MM`. The first is `archive/2026-09-index/`, main at
`db496b6` before the first-screen, type and quick-look passes.

An archive holds three things copied from that commit, `index.html`,
`index.css` and `index.js`, and a `DESIGN.md` beside them recording the system
in the DESIGN.md format: tokens in the frontmatter, then overview, colours,
type, layout, depth, shapes, components, and what superseded it. The copy is
changed in exactly two ways: its paths gain `../../` so it still frames the
live studies from two folders down, and its head drops the canonical link and
the social card and says `noindex`, so it is never offered as the site's page.

After that it is not edited. It is a record, and a record kept in step with
the present is no longer a record of anything; a fix belongs in the live index.
It frames the studies as they are now rather than as they were, which its
`DESIGN.md` says. Nothing links to it and nothing loads from it, so deleting
`archive/` breaks no page — the same test `tools/` passes — and the study
rules do not reach it, since it is not a study.

### Figma is on the page as a file and as a profile, and they are not the same link

The button in the masthead is the companion file on Figma Community, and so is
the link closing the footer's band. The word "Figma" among the handles on the
footer's bottom line is the profile, and is named "Figma profile" so a screen
reader does not hear it as a second copy of the file a few stops earlier. One
is where this set is also drawn; the other is that the person has an account,
which is what the handles are for.

**It is a button, and the masthead's only one.** It began as a value in a meta
row of mono facts, set like a fact, and read as one: the file is one of the
three things the site counts as success, and a mono 13px value under the lede
was where the eye went last. So it is filled, in the accent, which on this page
means "this leaves the site", 44px tall on every pointer, beside the lede where
the band puts it above the fold at every width. `--on-accent` is its text,
5.00:1 on the light fill and 7.23 on the dark, and `--accent-hover` its hover.

**The Figma mark is beside it now.** It was kept out of the meta row because a
brand glyph would have made one fact a different kind of object from the facts
around it. A button is a different kind of object, and the mark says where it
goes before the words do. The band's link carries it too, because that is the
same file; the footer's handles are words, so no glyph on the page stands for
the profile.

**The page closes on it too, but not with the same button.** The footer opens
on a band that mirrors the masthead's: "Take the set with you, in Figma." over a drawing
of what the file holds, and beside the drawing a sentence and a link, "Get
the file on Figma Community ↗", set as the footer sets its links. Someone who
has read down past the rail has seen the studies, and the end of a page is
where a next step is looked for; the footer used to end on credits, with
nothing asked. It carried a copy of the masthead's filled button for a while,
same pill and same words, and the pair at the top and the bottom of a short
page read as a template rather than as an ask — so `.figma-btn` is the
masthead's alone, and a hairline under the band hands over to the rest of the footer. The link carries the
Figma mark in front of its label, and the heading names Figma: a round-four
review found the band's one ask had become its quietest element, set exactly
like the GitHub link below it, under a heading that did not say which half of
the set it meant.

**And it draws what the file holds rather than only naming it.** Under the
band's title is the shape every study's page in the file shares, built in the
page's own hairlines: a Start here frame, the study's name over a row of the
component, and then the four chapters top to bottom, each a row of its boards
outlined left to right. The third critique's point was that the page asked
for the file twice and never showed it. A picture of the file would be the
file as it was on the day it was taken; the drawing is the page shape, which
**A study's page in the file reads as a document** fixes, so it stays true
while the file changes. Outlines, not fills: filled grey blocks read as a
loading skeleton. The chapter names are the file's and stay in English in
both languages; the element is one `role="img"` with a translated description,
so a screen reader hears what it shows rather than five labels. If the
chapters change in the file, they change here. From 64rem the title takes a row of its own and the
sentence and the button sit beside the drawing, centred on it, on the third
card's edge like the masthead's lede; centred on the whole left column they
had sat level with the title over an empty column.

It says "Open the Figma file" rather than naming the listing, because that is
the action; the Community listing is where it lands, for the reasons under **A
card links the Figma file** below.

### A study's page in the file reads as a document

Each study has a page in the Figma file once it is drawn there, and every page
has the same shape, so someone moving between studies knows where to look
before they have read anything. The shape belongs to the page, not to the
study. What a study builds, which boards it needs, what they show and how they
sit inside a chapter, and how its demo page is laid out, all stay its own
decisions; this only says which chapter a board goes in.

A page opens on a `Start here` frame: the study's name, a kicker
(`2026-09 · CARD · STUDY`), a summary taken from the opening of `notes.md`,
links to the demo, the Community listing and the page's `Play it` board, a row
showing the component itself,
and a contents list whose titles link to the chapters. The row holds instances
where the study has a variant set, so it follows the component; where it clones
a board instead — the colourways, the bento board — it is a copy, and is redone
when that board is.

Four chapters follow, each a Figma section, read top to bottom and each chapter
left to right:

| chapter | holds |
|---|---|
| `01 · The idea` | `Notes — notes.md` and `Component — component.html + .css`, side by side |
| `02 · The design` | the boards that explain the study — its drawings, colourways, materials; the variant set, where the study has nothing else to show there |
| `03 · In use` | a `Play it — …` board first, beside the riff where the study has one; then the `Motion — …` board, `Preview — preview.html`, and a React or controls board where there is one |
| `04 · The build` | the variant set, the masters or parts, and `Tokens — component.css` last |

The chapter names are the same on every page, and that is the point of them:
`What it draws` and `At work` read better on one page and worse across eight.
What differs is the lede under each heading, written for that study, and a
`FILES —` line naming the folder's files the chapter covers, which is how the
page maps onto the repo. Each section carries a `↑ Contents` link back to
`Start here`, and a variant set gets its rows and columns labelled from its own
variant properties, so a reader can tell the axes apart without opening the
properties panel.

Sections share one width, 3264, with 160 between them and 80 between boards,
and nothing sits on the page outside them. A new study's page is built in this
shape from the start, and a board added later goes into the chapter it belongs
to rather than under the last one. A board that fits no chapter is usually a
board that wants rethinking, not a page that wants a fifth.

### The file moves too, and its motion is a copy

Each study's page in the Figma file has a `Motion — …` board, in its `In use`
chapter, that plays what the study does as keyframes: the durations, delays and
curves read off its `component.css` and `component.js`, not judged by eye from
the demo. Where a board departs from the code, its lede says so — the raster
field rebuilt as 289 dots, the bento narrowing a rung at a time, the shader's
field left to the animated shader fill it already runs on, the struck tones'
screen lit by a copy of its trace under a travelling mask where the shader
works the heat out per column.

**A board holds a detached copy, so it does not follow the component.** Figma
keys a layer, not an instance's sublayer, and nearly everything a study moves
is a sublayer — a line in the plate, the panel in the card. So each board
detaches its copy and animates that, and an edit to the component never reaches
it. The bento is the one exception: it moves whole tiles, which are instance
roots, so its seven stay linked.

A board is therefore kept in step by hand, like the kicker's type: when a
study's motion or its markup changes, its board is redone, or the file plays a
component the repo no longer is. Two things are worth knowing before redoing
one. A colour track writes a literal paint, so a keyed fill is no longer bound
to its variable — key the layer that needs it and leave the rest bound. And
path trim works only on an open path with a centre stroke and no dashes, which
is why the inked plate's squares are opened at their start point, with round
caps.

**The canvas draws base values, not the motion.** A screenshot shows each layer
as it stands rather than at any point on its timeline, so it checks the resting
state and nothing else. The motion is checked by reading the tracks back with
`get_motion_context`, which returns them as CSS to set beside the study's own.
A video export also works, where the session's network allows `www.figma.com`,
which is where the file is fetched from.

### The file's components play, and each page says where

Every variant set in the file is wired as an interactive component. The states
a study has — a panel open, a card under a pointer, a grade chosen, a stop
turned to — are variants, and a click, a hover or a press changes between them
with Smart Animate, at the duration and curve the study's `component.css`
declares. A component is mostly how it behaves when it is reached for, and a
file whose components sat still in a prototype was carrying half of each
study.

Where a state was not yet a variant, it was added rather than faked. The mode
dial carries `Stop`, ten versions at each of six stops, with the knurl and the
options turned about their centres and the names turned back upright; the
banded shaders and the inked plate carry `State`, rest and hover. Each build
chapter's axes and lede count them.

A variant change is a state, not an animation, and some of what a study does
cannot be one: dragging the glass, the plate's line redrawing, a sound, and
the mode dial's key committing, which would take a variant for every browsed
and committed pair. Those stay on the demo page, and the board below says so
rather than standing in for them.

An instance's reactions are an override of its main component's, so a part
that changes its parent and also has states of its own risks losing one to
the other. The struck tones' keys strike the faceplate on a click, and their
Rest, Hover and Struck variants were left unwired rather than risk the click.

**Every copy is live in Present, which is why no copy said so.** So each
page's `In use` chapter opens on a `Play it — …` board: live instances on the
shared paper, a vermilion dot before `PLAY IT — SELECT THIS FRAME AND PRESENT`
(the accent, which means the way on here as it does on the index), and a line
saying what to hover or click and what works only on the demo page. Each board
is a prototype flow named `Play it — <study>`, so Present lists it, and
`Start here` links it as `Play it ↓` beside the demo and the listing. The
struck tones' controls board was one already, and took the dot and the hint.

The interactions are a copy kept in step by hand, like the motion boards: when
a study's timings, states or markup change, its reactions and its added
variants are redone. A component set laid out with auto layout places its
variants by their order and ignores their positions, so a set like the banded
shaders' is reordered rather than moved. And the canvas shows none of it:
check by reading the reactions back, and by presenting the board.

### A card links the Figma file, and so does its demo page

`data-figma` on the `<article class="piece">` block is the companion Figma
file's Community listing, and quick look draws an `Open in Figma` link beside
`Open study` where a card carries one. Every study in the file has one. It
stays optional because a study can land before it is in the file: no attribute,
no link, and nothing else reads it. The link opens in a new
tab and takes neither `?lang=` nor `?theme=` — Figma resolves neither, and the
choice is this site's rather than something to hand to another one.

**Every link goes to the Community listing, never the working file.** The
listing is where the set is duplicated and liked, and both are counted there
and nowhere else; a visitor sent to the working file can look through all of it
without ever arriving at the listing. For a while the cards did link the
working file, by `?node-id=`, which opens on the study's own page — and that is
what this gives up. The listing is a page about the file rather than the file,
with no address for a page inside it, so every card and every kicker that links
the file carries the same URL the masthead does. If a listing ever gets
per-page addresses, those are what these values become.

The listing shows the file as it was last published, not as it is. A study
drawn into the file reaches the listing when an update is published there, so
publish before pointing a new card at it, or the link opens on a file that does
not have that study yet.

The board links back. Each Notes board carries a `DEMO` row under its type,
pointing at the folder's `demo.html`, and like the type it is kept by hand. A
slug that changes takes it with it.

**The demo page links it too**, as the last item in its kicker:
`2026-09 · Card · Figma ↗`. The kicker is that page's meta line, and the
index's masthead is where the same file has its button; the kicker is above
the fold and costs no height. The Decisions block was the
other candidate — beside the `notes.md` link, where the page already sends a
reader for the rest of the record — and lost on being below the fold inside a
closed `<details>`, the reason the index kept its own link out of the footer.
The top bar lost because it is otherwise switches, and a link among switches
reads as one.

It is a link, so it is set the way the page sets links rather than the way the
kicker sets its values: the lede's tone, underlined in the accent. The kicker's
own grey is muted text and a link is a control, which the contrast rule does not
let muted text be — on the inked plate's light page that grey was 4.45:1 until
it was raised to 5.32, and across the pages it clears the floor by 0.35 to 1.6
in both themes, which is headroom for a muted tone and none to spare for a
control. The
lede's tone measures 5.72 to 9.60 across every page in both themes. The accent
is the underline and not the text because as text it does not clear 4.5:1 at
11px on every ground. An `::after` stretches the hit area to 24px tall without
moving the line — measured at 1440, 390 and 320 on every page.

**And GitHub beside it**, `…/tree/main/<folder>`, the study's own folder: a
study lives in three places, the page, the Figma file and the repository, and
the page names the other two side by side, set alike, as quick look does. A
study not yet in the file carries GitHub alone, and the `·` between the two
goes with Figma.

**The kicker is one line on a phone.** With GitHub in it the line no longer
fit: at 0.18em the longest of them, a `NAVIGATION` study's, wants a 395px
window, so it wrapped at 390 on the toolbar and the mode dial, at 375 on
every `AESTHETIC` study in English, and at 320 everywhere, as
"2026-09 · Card ·" over "Figma ↗ · GitHub ↗": a separator left hanging and
two links on a line of their own against the heading. Two rules hold it
now, and both are sized
for the longest type rather than each page's own, so the kicker is set the
same on every page of the site. Below 25rem the tracking is 0.08em, which
holds all four items down to 355px. Below 22.25rem the date steps aside,
the one item the address also states; it is a `.demo__kicker-date` span
clipped to a pixel, so a screen reader still reads it. At 320 without it
the longest kicker has 42px to spare. One line at 11px with the date would
have needed no tracking at all and still been 1.6px over.

The two links are still one `.demo__kicker-links` span that does not wrap
inside. That is what is left for a reader who has scaled their text: where
the kicker does wrap, the pair moves to the next line together rather than
leaving GitHub on a line of its own.

Checked on the ten pages and the template at fifteen widths from 320 to
1440 in both languages, 330 combinations: one line everywhere, 2.9px to
spare at 357 and 5.9 at 360, which is where it is tightest.
Like the canonical URL,
the address is absolute and the folder's own, and `_template/` carries it as
`YYYY-MM-slug` to be filled in with the folder's name.

The URL is written on each card and in each kicker that has one rather than
once in the folder's `notes.md`, which is the opposite of where the
`Inspiration:` line sits, and the reason is the wall the type already runs
into: the index cannot read a `notes.md` over `file://`, so a declaration in
the folder would have to be copied onto the card anyway. So it is repeated and
kept in step by hand, the way the kicker's type already is, and a folder copied
out carries the link in its demo page the way it carries its canonical URL. If
the Figma file ever becomes part of what a study *is* rather than a companion
to it, the line belongs in `notes.md` and the card and the kicker become its
copies, the way `type:` already works.

The preview iframe carries its path in `data-src`, not `src`. Every card on the
page is a live component — which is the point, and also what it costs: one
thumbnail alone runs 289 dots on their own animations, and the rail drifts, so
every card eventually arrives. So two things are decided separately: whether a
preview's document exists, and whether it animates.

**Whether it animates is whether the rail is still.** A card on screen runs
while the rail is stopped; everything pauses the moment it moves, and a card
with none of it on screen is paused whatever the rail is doing.

While the rail drifts, the card at the mark runs and so does the one arriving
behind it. Everything else is held. The drift writes `scrollLeft` from a frame
callback, so a field animating under it is animating on the thread it needs, and
every visible card at once costs it plainly: measured on a throttled phone
profile, the drift's median frame goes 16.7ms to 33.3ms with all of them live.
Two keeps the median.

The arriving card is there because one alone was not enough to look at. A field
held at its first frame while it crosses the screen, starting only once it
lands, reads as broken rather than as resting — and the study this is noticed on
is the one whose whole subject is a wave, which has already missed its entrance
by the time it arrives. `markActive` stamps `data-next` on the card after the
mark; ring order is arrival order, so that is simply the next one, and it wraps
because a looping rail has no last card.

What that spends is headroom and nothing else, which is worth separating from
the thing it looks like it would spend. Dropped frame callbacks go from 9-34 in
699 to 305-336, and the rail's own motion is untouched: the drift integrates
`dt`, so the rendered advance stays even at 0 stalled frames in 599 with
sub-pixel variance (sd 0.086 to 0.254). A finger landing mid-drift still hushes
everything in 14ms against 13. So the frames it drops are frames nothing was
waiting for — the same lesson as the heavy preview further down: measure the
thread only after establishing that something on it is in the way.

None of this is `active`. The arriving card rests visibly; it does not perform —
the pause is about what animates, and the wave below is what performs, and the
two ask different questions of the same card.

Holding *all* of them during the drift was the first answer and it was too much,
for a reason that is easy to miss: `handoff` is a coarse-pointer path — it is
what stands in for hover where there is none — so on a desktop no card is ever
`active` from the mark. Every preview therefore fell through to the drift test
and was paused, and since the rail drifts for all but the seconds a pointer
rests on it, the resting fields were paused essentially always. Measured on a
desktop with the pointer off the rail: 0 running samples in 250, the card at the
mark included. What a reader saw was the field animating for the 1400ms before
the drift sets off and then stopping dead.

**What the read mark governs is performing**, which is a different question and
`active` is what carries it. The card at the mark is told to perform; a pointer
on a card tells it too, which is what hover has always meant here; and the demo
wave below tells the cards on screen in turn. A component's open state, its
entry, its loud version — all of it hangs off `active`, so nothing performs
because it merely exists, and a card the rail has not brought most of the way on
yet shows its resting state.

### The rail demonstrates itself

Every `DEMO_EVERY` the cards on screen perform on their own for `DEMO_HOLD` and
settle back, the card at the read mark leading and the rest following one at a
time. It is a relay crossing the rail rather than everything flashing at once,
and the stagger is not decoration — a performing card is an unpaused card, so
every card starting together is every preview restyling on one frame.

`DEMO_STAGGER` against `DEMO_HOLD` is what decides how many cards move at
once, and the stagger is now the hold: one card performing at a time, the next
opening as the last one closes, so the only overlap is the hand-off. It was a
ripple for a while, 850 against the same 2200 — three cards open at the peak and
a wave across four spending 4.75s of every 6 — and that read as several things
happening at once rather than as one card being shown. Below `DEMO_HOLD / 3`
it is worse again: every card on screen open together for most of a second,
the flash the stagger exists to prevent wearing a delay. The relay costs time
instead, which is the right thing to spend: a wave across four takes 8.8s, and
`DEMO_REST` follows it as before.

It is there because of an asymmetry that is invisible in the code: `handoff` is
what tells a card at the mark to perform, and it returns early unless
`coarse.matches`. On a phone the card being read introduces itself; on a desktop
no card is ever told to perform except by a pointer already on it. So the rail a
desktop reader watches drift past is five resting states, and the thing each
study is actually about — the panel that rises, the toolbar that morphs, the
plate that re-inks — stays invisible until they happen to point at one. The
drift moves the cards; it never showed what they do.

The studies whose resting state already animates are what it is measured
against. The gradient field and the dot field look alive on the rail on their
own, and a card whose whole subject is a hover behaviour read as broken sitting
still beside them.

**It reaches every card on screen, and it always reaches the mark.** Those are
two rules rather than one, and the second is not implied by the first. The mark
is whichever card has *arrived*, which under the drift can be one the rail has
already carried most of the way off — so holding it to the same `DEMO_SHOWN`
three quarters as everything else dropped it out of its own wave and let a card
behind it perform instead. Measured: a wave at 63 seconds with the mark nowhere
in it. The mark is therefore exempt from the visibility test wherever that test
is asked — building the wave, starting a card late off the stagger, and pruning
one the rail has carried away. The card being read performs; that is what the
mark means.

`DEMO_SHOWN` is what is left of the older rule that nothing performs before the
mark, and it is the half of it that was load-bearing. What went wrong when
proximity decided performing was a card a third of the way in running its open
state: the thing worth seeing happened off to the side and was over by the time
the card was yours to look at. A card three quarters in is not arriving, it is
there. So the rule narrowed rather than went — it is about a card that has not
landed, not about a card that is not the one being read.

**A reader always outranks it.** `hoveredPiece` is what the wave asks, tracked
from `pointerenter`/`pointerleave` rather than read off `:hover` — a card that
performs can move its own box out from under a stationary cursor, so the
pseudo-class goes stale exactly when the answer matters. A pointer arriving ends
the whole wave rather than only the card it landed on: with several open at
once, leaving the rest performing under a hand that has arrived is the rail
carrying on over the top of them. The card being entered is *dropped* rather
than closed, since it is about to be told to perform anyway and the wave's own
release would otherwise turn off a state the pointer is holding. Release
re-checks pointer and focus rather than trusting what was true when the hold
began.

Leaving a card costs a full beat before the rail starts up again. Without it the
retry is simply the next thing to run: measured, the same card opened again
500ms after the pointer left and sat there for its whole hold, which reads as
the card following the cursor off rather than as the rail carrying on.

`DEMO_EVERY` is the **period**, one wave to the next, not the quiet between them
— the timers are set to `DEMO_REST`, which is that minus the hold, and the next
wave is scheduled for the moment the last card in this one closes. Worth stating
because the two are easy to confuse and the confusion is visible: taken as the
rest, the cadence ran at 8.2s and read as slower than it was asked to be.

It reschedules from the last wave rather than running off an interval. On an
interval it is not a cadence at all — every beat landing while the rail is
between marks is dropped, and a dropped beat costs a whole period: measured over
20s of drift, three beats due and one performance. A beat that cannot run asks
again on `DEMO_RETRY`, because everything it waits on — a pointer gone, the
overlay closed, a gesture ended — arrives without announcing itself.

**What it costs, measured.** As a relay, one card performs at a time and two
only across a hand-off. The figures below were taken at the old 420 stagger,
where four overlapped, so they are a well-cleared ceiling on what it costs now
rather than a reading of it. Over 25s of
drift against the same page with one card: unthrottled it is not there at all —
median 16.7ms either way, p95 33.4ms either way, and the wave's worst frame is
the better of the two at 83ms against 100ms. At 4x it is real: p95 83ms to
117ms, worst 467ms to 933ms, and 355 frames rendered against 466. So it spends
headroom on a slow CPU and nothing on a fast one — and the profile where that
would hurt most never runs it, because `coarse.matches` silences the whole thing
and a phone is what coarse means.

Four things silence it, and each is the same rule stated elsewhere. A coarse
pointer, because `handoff` already holds the mark's card performing and a second
source of `active` would fight it. Reduced motion, which is what
`driftsUnasked` asks of the drift for the same reason — content that performs
unasked is the whole of the preference, and a pointer still works, which is the
half it does not forbid. A hidden document. And quick look being open, since its
own frame runs the component with real hover on the thread the overlay needs.

The drift is deliberately not in that list. A card three quarters on screen is
there to be looked at whether or not the rail is still carrying it, and gating
on stillness would mean the wave essentially never ran: the rail drifts for all
but the seconds a pointer is resting on it.

`hush` clears it, and before its `told` guard rather than after: on a fine
pointer `told` is never set, so returning there would leave every demonstrating
card performing through an entire gesture, which is the one thing `hush` exists
to prevent. `markActive` **prunes** rather than clears — the mark moving is not
the wave's business, since the wave was never only the mark's, and clearing on
every mark change would truncate nearly every wave the drift ever sees. What it
does drop is a held card the rail has since carried off, which `markActive` is
the cheapest place to notice because it already runs off `sync`'s rects.


Proximity used to decide performing, and it was the wrong rule. A preview woke a
scrollport before it arrived, so a card a third of the way onto the screen was
already running its open state, and a component that introduces itself on load —
the plate that inks its own line drawing — did the introducing off to the side.
By the time the card was yours to look at, the thing worth seeing had already
happened next to it.

The two were one rule for a while, and that was the error: paused was the
default and the mark was the only exception, so a card off the mark was frozen
rather than resting. A resting state is still a state — `2026-09-raster-pulse`
is a field that breathes and `2026-09-detail-reveal-card` has a ping that is the
only thing moving in it — and holding those at their first frame does not show
the component at rest, it shows it stopped. A rail of stopped cards reads as a
page that has crashed.

The cost is real and it is worth knowing where it lands. Letting the fields run
while the rail moves is what the numbers above rule out. Letting them run while
it is still costs the head of the next gesture, because the pause is a message
into five documents that then restyle everything they are animating:
`2026-09-raster-pulse` alone has 289 dots to re-state. Measured from
`pointerdown`, the worst frame in the first ten of a drag is 17ms unthrottled
either way, 67ms against 17ms at 2x, and 150ms against 33ms at 4x. So there is
nothing in it on a desktop and something in it on a slow phone, for the tenth
of a second before the hush lands. If that ever reads as a hitch, the rule to
narrow is this one — not the read mark, which is about something else.

A preview still loads paused, because a card off screen is paused and loading
happens a scrollport out. The exception is the moment it loads, and it is there
because holding a component at its first frame assumes there is something on
that frame. For one
that draws itself — the plate, again — the first frame is an empty card, and
under the drift it sits in view empty for ten seconds before it reaches the mark.
So a freshly loaded preview gets `SETTLE_IN` to reach its resting state before
the pause takes it: long enough for the slowest entry in the set, measured.

Granted off screen, which loading a full scrollport out makes the ordinary case,
and on the page's own first pass, because nothing has been read yet: the whole
rail arrives at once and the second card is a third on screen whatever the rail
does, so holding it at its first frame is not a card introducing itself early,
it is a card that never introduces itself at all. A component drawing itself
while the page loads is the page loading.

The grace runs a component once, off screen, and what arrives at the mark is the
finished drawing. The card then performs on arrival the way every other one does
— the plate re-inks under `--live`, so the drawing is still made in front of you
when it is yours to look at.

`syncVisibility` is what carries the on-screen half, from `sync` so it is read
at the same moment as everything else about the rail's position. It posts only
where the answer moved, and its rects are the same order `activeIndex` already
pays for: measured, the sweep on its own costs nothing at all — 33ms worst frame
in the first ten of a drag, the same as without it.

**Whether the document exists is two bands**, and they only load and unload.
Loading starts a full scrollport out, where it used to start a quarter of one —
a quarter put the load a third of a card before the card did, where you could
watch it happen. A load has to finish before it is looked at, so it has to start
well before, and it can afford to: an off-mark preview is paused, so a document
that exists early costs nothing but its memory.

Unloading is a ceiling rather than a routine, at a margin the current set never
reaches. It used to be routine and it was visible: navigating the frame to
`about:blank` and back brought the skeleton with it, so a card you had already
seen flashed its ground as it came into view and then played its entry animation
from the top, introducing itself again — and it put an iframe navigation into
roughly every third drag. Measured over eight drags through the set: thirteen
navigations and six of those flashes, against one and none after.

A card whose preview has not loaded yet shows its skeleton, not an empty frame. A preview that fails is said to have failed: every preview announces
itself with `preview:ready`, so one that has not, five seconds after its
document loaded, marks its card `.is-stalled` and the frame reads "Preview
unavailable" in the page's own language, while the title still opens the
study; a late announcement takes it back. The clock starts at the frame's
`load`, not when its src is set — the frames load lazily, and timed from the
src two healthy cards off to the right were called unavailable before they had
started. Before this, the skeleton's backstop lifted the cover off whatever
was there, an empty frame or a server's error page.
This does mean no previews at all without JavaScript; the index already needs it
for the rail's order, its numbers and its counts.

`2026-09-raster-pulse` is far and away the most expensive of them, and worth
knowing about before measuring anything on this page. Isolating one study at a
time on a throttled phone, it costs what all five previews together cost: every
other card held a drag at 16.7ms a frame and that one alone took it to 50ms.
Pausing does not save it — a same-origin iframe takes part in this page's style
and layout passes whether or not it animates, and paused it still measured 2.6
times a card holding no document at all. `content-visibility: hidden` and
`visibility: hidden` on the frame were both tried and neither helped, for the
same reason: the child's lifecycle is not the parent's to skip.

It ran as a still render in the rail for a while because of that, and it does
not need to any more. What made the rail feel bad was never the previews: it was
the landing being animated from script, and with that gone — the gesture and its
fling both on the compositor — a heavy preview costs a busy main thread that
nothing is waiting on. The lesson is the order to look in. Measure the thread
only after establishing that something on it is in the way.

The two cards at the end of the rail are forthcoming slots — "Est. start",
a month and a year over the title "Forthcoming study", in a dashed frame. They
are in the ring and recycle with the rest; `real()` skips them, so the counts
and the progress bar go on counting studies, and the filter hides both at once
because a slot has no type to be narrowed to. The list shows only the nearest.

There were three, a month each and nothing else, and a month that passed
without a study left a slot promising the past: on the first of October the
first slot was "October" with nothing to say it was an estimate. The estimate
is the fix — it says the set is still growing without promising a cadence.
Two rather than one for the loop's sake, not the look's: the ring needs its
length to keep looping on a wide screen (see the ceiling above), and with one
slot a 2560px window stopped looping and lost its drift. When a study lands,
replace the slot whose month it was, and move the other on a month.

**The page has a `<main>`, and a skip link to it.** The masthead and the rail
are the content; the controls above and the footer below are not. Ten tab
stops sit before the first card — the language, the theme, the Figma button
and the rail's own head — so the first stop is "Skip to the studies", hidden
until it is focused, which moves focus to the rail. The rail takes that focus
without a ring of its own; the ring belongs to what is tabbed to next. In the
rail's head the filter comes before the carousel controls in the markup, as
it does on screen: Tab used to run right, left, then right again.

The rail's head is one line — `.rail__head` — with where you are and what you
are looking at on the left, the count and the type filter, and how to move and
how to see it on the right, the carousel controls and the rail/list switch. It
was two rows once, the filter chips under the count with the controls spanning
both, and that was a menu's worth of pills in the line that introduces the rail:
it read as the page's navigation, and it was height the masthead needed.

On a touch phone it is one line too, with less on it: previous and next go,
because a finger swipes the rail and the buttons were two 44px targets for
what the thumb was already doing; the pause stays, as content that moves by
itself owes a way to stop it; and the grid has no empty spacer column, so the
pause takes the free track and holds itself to its end — two gaps fewer, which
is the 8px "8 studier" needed at 360 in Danish. The lede's how-to sentence steps aside there as
well — every card already labels its quick look on touch and the card at the
mark runs by itself, so it spent three lines on what the screen showed, and
its "tap quick look to run a card" had stopped matching what a card does.
Measured at 390x844, the first card's title went from y=881, under the fold,
to y=775, and to y=754 once the date moved under the title. Under 360px the
one line does not fit with the count in it — 6px over at 320 in Danish — so on
a touch screen the count steps aside there, the filter's "All · 10" stating
it, and the head stays one line rather than two rows with
the pause alone on the first. With the mark back on the controls' line, the
first card's thumbnail starts at y=461 at 320x700 rather than 579; its title
is still under the fold there, and reaching it would cost the lede or the
Figma button. A narrow window with a mouse keeps the
two-row head with every control, because one row wants 470px of the 342 at
390. The gaps tighten
there rather than the buttons shrinking: at 320 in Danish, "Studie 01 / 08" and
the three 44px buttons ran the page 4px wide until the gap between them went to
8px and the gaps inside the nav to 4px. Each control is held to its own end of
its column, or on a phone the narrower of two sharing a column stretches to the
other's width. The grid restacks with `grid-template-areas`, so nothing moves in
the DOM.

**And by technique.** The type is what a study is; a reader lifting one
technique filters by what it is built with, and "CSS-only" could only be
inferred from a missing JS mark. Each card carries `data-tech`, by hand like
its type — `css-only`, `svg`, `webgl`, `web-audio`, `view-transitions`,
`container-queries`, `backdrop-filter`, `tokens`, for a study whose custom
properties set what it does rather than only how it looks, `css-trig`, for
one that places things with `sin()` and `cos()` in its stylesheet, and
`blend-modes`, for one whose look is made by layers in `mix-blend-mode`. index.js
writes them as a mono line under the card's note, each tag whole so a line
breaks between tags and never inside one, and the filter offers them as a
"Technique" group under the types, with counts, its values prefixed `tech:`.
The labels are in index.js, English in `FILTER_EN` and Danish in the language
table, so a new tag needs both. A technique goes in the address as
`?tech=webgl` the way a type goes in as `?type=`; the two are exclusive.

The chosen type is kept in the address as `?type=card`, written with
`replaceState` as the language and the theme are, and read back once the rail
has been built, so a narrowed rail can be linked to; "All" takes it off, and a
type no card declares is ignored rather than filtering the rail to nothing.

The type filter is an icon and the current choice, laid over a native
`<select>`. The select covers the whole control and is invisible, so it is what
is clicked, tabbed to and read out, and a phone opens its own picker; the
visible half can be as small as an icon and a word. It fills while the rail is
narrowed, because that is a state the whole row below is in. Its options are
built by `index.js` from the `type.*` key on each card's badge, so a study of a
new type needs nothing added to it, and each carries its count in its own text,
"Card · 3", since a native list draws nothing but text. The select is 16px
although nobody sees it, because iOS zooms the page to a smaller one on focus.

Where a select can be styled (`appearance: base-select`, Chromium today), the
select becomes the control itself and its list is part of the page: a panel in
`--surface` with a hairline edge, the 11px mono labels, the count set apart on
the right in `--muted`, and the chosen row ticked in the accent. The select's
face is its first child, a `<button>` holding the icon and `<selectedcontent>`,
which index.js adds and an engine without base-select never renders. There the
label round the select draws the face and the platform's own list opens, which
on a phone is the better one. Each option is three spans — name, " · ", count —
so a styled list can place the count and a plain one still reads "Card · 3".
One thing does not come for free: `<selectedcontent>` copies the chosen option
when the choice changes, not when the option's text does, so a language switch
left "Card" over a list of "Kort" until index.js started copying it itself.
Filtering hides cards with a class rather than the `hidden` attribute — `.piece`
sets its own `display`, and the warning about `[hidden]` in the preview contract
applies here for the same reason. The rail counts what it is showing and the
filter's "All" counts what exists — the masthead and the footer state neither,
because the rail's own "10 studies" is where a reader takes the total from.

**A control that is only an icon has a tooltip**, `data-tip` on the button:
the theme toggle, the rail's pause, previous and next, the rail/list switch,
and quick look's close and pause. The tooltip is the button's own
`aria-label`, copied into `title` by a small observer in `index.js` whenever
it changes, so the language switch and the pause buttons' state labels carry
it with them and there is no second string to keep in step. A control that
shows its words — the filter, EN/DA, quick look's chip on hover — needs none.

### The accent is vermilion, and it is used sparingly

`--accent` is `#c43d16` in light and `#f2845e` in dark. It was a burnt orange,
`#ac512d`, which on the flat page read as brown, and the reason is worth
knowing before choosing another: the accent is text ("Open study", quick
look's links) as well as the Figma button's fill, so in light it has to clear
4.5:1 on near-white, which caps its lightness. Under that cap an orange, an
ochre or a yellow-green can reach about half the chroma a blue or a violet can
— measured at 5:1 on the page, 0.11 to 0.14 against 0.25 — so a warm accent
here starts duller than a cool one. Vermilion is the way out of that inside
one token: pushed toward red, where a warm hue keeps the most colour at that
lightness, and as light as the floor allows. A blue was tried, French blue
`#495bd6`, and was on the page for a day; the warmth was the site's, and the
blue made it read as someone else's.

What it costs: the bento's tiles carry a brick red, and the accent is in the
same family, so the page's colour sits nearer one study's than it would in
blue. A brighter warm accent than this needs two tokens, a bright fill with
dark text and a darker shade for text, and the text shade is the brown again.

The numbers: 5.09:1 on the page, 4.66 on the well, 5.22 on `--surface`, and
`--on-accent` 5.00 on the fill; in dark 7.29 on the page, 6.77 on the panel,
and 7.23 for the button's text. Nothing sets accent text on the well.

It means "this is the way on" — the Figma button, links, the focus ring, the
mark's core — and it has one job of its own: the rail's progress fill, the
one line of colour that runs the width of the page and moves with it. Hovers
that only acknowledge a pointer go to the ink, not the accent, so the colour
stays rare enough to mean something. `favicon.svg` and `og.html` carry their
own copies of it, and so does every demo page, as `--demo-accent`: there it
is only ever the underline under the page's links, never their text, 4.66:1
on the default ground and 4.18 on the liquid-glass toolbar's stone in light,
7.3 in dark on both. The inked plate's demo is the exception and keeps its
acid green, which is that study's ink rather than the site's.

### The site is set in Mona Sans and Fragment Mono

It was Plus Jakarta Sans and JetBrains Mono, and the design checker flagged the
sans on every run for good reason: by Google Fonts' own popularity ranking it
is 20th of 1,946 families, and JetBrains Mono is 45th. Mona Sans is 227th and
Fragment Mono 316th. Both were chosen by eye from a side-by-side on the index's
real classes, and both are OFL on Google Fonts, loaded the way the old pair was.
Only 400 and 600 are loaded, because nothing else on the index is used.

Changing a face is not only a font swap here, because several things on the
index are measured off text. Re-measure them when a face changes:

- the site mark's width, which sets where it and the controls stop sharing a
  line — 181px in Fragment Mono, so the query is 23.25rem;
- the rail head's count beside the carousel buttons at 320, which fits with
  4px to spare in Danish;
- the headline's line count in the band — three at 1470, two at 1920, in
  both languages, at 40px — which is what keeps the first card's title at 777;
- `og.png`, re-rendered from `og.html`, which carries its own copy of the pair.

The demo pages followed, as a sweep of the identity kind: each folder's own
copy, in its own file. The rule it applied is the one to keep:

- **A page's chrome is Fragment Mono on every page** — the back link, the
  kicker, the language buttons, the decisions block's labels, the captions,
  everything a `demo__` rule set in the old mono.
- **A page's prose is Mona Sans where it was the site's face**, and on the two
  pages that had never loaded one, `2026-09-bento-grid` and `_template`, whose
  system-ui was the template's placeholder rather than a decision.
  `2026-09-raster-pulse` sets its page in Space Grotesk, the face its component
  is in, and keeps it.
- **A component is never swept.** Five studies set their components in the old
  pair, in their own `component.css`, and that is each study's decision, not
  something the site's choice reaches. A page still loads whatever its
  component names, so those pages carry both pairs, and a page drops a face
  only when nothing on it uses that face any more. `2026-09-struck-tones`
  keeps JetBrains Mono for its instrument staging, which mirrors its
  component's readouts rather than being chrome.

The template carries the pair, loaded, so a new study is born with it and adds
its component's own faces to the same link.

### Nothing sits on a component but quick look

A thumbnail carried three chips: the type top left, the card's number top
right, and quick look bottom right. Measured as the share of each chip lying
over the component's own box, the two at the top covered 45% and 33% of
themselves on Banded shaders and 20% and 12% on the inked plate, the two
studies that fill their frames. They faded under a pointer and while the demo
wave had the card performing, which hid them exactly when they were in the
way and left them over the component the rest of the time. Moving the type to
the bottom line beside quick look was tried, and was worse — 58% and 66% —
because those components reach further down their frames than up them.

The number is the card's place in the whole set and does not change under the
filter — numbered from what the rail was showing, the inked plate was 04 with
every type and 01 under "Card", which is not a catalogue number. Quick look's
date line carries the type too, as the card's does.

So the type and the number are on the card's meta line now, with the date:
"21 SEPT 2026 · AESTHETIC", and the number at the line's far end like a
catalogue number. Quick look is the one chip left on a thumbnail. The type's
span is still the badge the filter reads, wherever it sits.

### The mono is for facts, the sans is for actions

The mono had been carrying every label on the index — the count, the chips,
the dates, the footer's keys, and also every action: "Open demo", quick look's
links, the quick-look chip, the footer's coffee and back-to-top links. Eleven
pixels of letter-spaced capitals in nine roles, until no one of them read as
the thing to do, and the critique called the frame generic for it. So the
line is drawn by role: facts and labels — dates, counts, types, numbers, EN/DA
— stay mono; actions are set in the sans, the way the masthead's Figma button
already was. "Open study" and quick look's links are 14px at 600 in the accent,
the chip 12px, the footer's links 13px. The footer's keys have since gone,
with the spec sheet they labelled; see **The footer says what nothing else on
the page says**.

A card's date sits under its title rather than above it as a kicker, which it
had been since the September design without anyone choosing it: the name is
the first thing under the component, and the date is a fact about it. It is
written from the card's own `data-date`, which carries the day,
through the browser's date formatting: "21 Sept 2026", "21. sep. 2026". The
markup's slug says "2026 · 09", and while every study came from one month all
eight cards said exactly that, so the date carried nothing — the list's Date
column was the same in every row. The markup keeps the month as the no-script
fallback, and a card dated only to the month keeps it too. The list's Date
column went from 5.5rem, sized for "2026 · 09", to 7rem, the longest date
being Danish "10. sep. 2026", and the cell does not wrap.

### The index's small type is one size, with headroom

Every mono label on the index is 11px: the filter, the controls, the slugs,
the list's column heads, quick look's slug and variant name.
It used to be two sizes, 10px and 11px, and a 1px step is too small to carry
two roles, so what told those roles apart was always their tone, case and
place. Keeping it meant keeping ten labels under the 11px floor that
functional text is held to, the chips and EN/DA among them, which are
controls.

`--muted`, the quietest text on the page, is measured against the ground it
does worst on rather than the one it was picked on. In dark it is the note's tone now,
`#9a9995`, 6.51:1 on the page and 6.05 on the quick-look panel: `#8d8c88`
cleared the floor by computed colour at 5.52, but sampled against the rendered
grain it was about 4.7, and 4.0 at the grain's darkest pixels — inside the
floor's headroom rather than above it. The grain has since gone and the value
stayed, as headroom. In dark it was 4.51:1 on
the page and 4.19 on `--surface`, the quick-look panel, so that panel's slug
and variant name were under the floor. It is `#8d8c88` there now, 5.13 on the
panel, and `#65645f` in light, 5.30 on `--well`. Both keep the headroom small
mono type needs, because the ratio does not model size.

The filter chips' counts were a step quieter than their labels by opacity,
0.55, which put them at 2.2:1 in both themes, inside a control. The chips have
since gone, and the lesson stays: a quieter tone is a token that clears the
floor, never an opacity on one that already sits near it. The forthcoming
slots' year had the same problem in the hairline colour, about 2:1, and is
`--muted` now, with the month's size as the hierarchy.

Measured by computed colour against computed background across the page, the
quick-look panel and the list, in both themes: nothing is under 5:1 except the
card chips over a thumbnail, whose ground is the preview's and can only be
estimated from here.

### The rail has a list view, made of the same cards

A switch in the rail head lays the cards out as rows instead — a small live
thumbnail, the title and note, the type, what the study is available in, and
its month. The rail is the default and stays the argument the index makes; the
list is where a returning reader looks one up.

**It is a second layout, not a second list.** Re-inserting an iframe reloads
the component inside it, so nothing moves in the DOM: the view is
`data-view="list"` on `<html>` and `index.css` re-lays out the same
`<article>`s. Two wrappers trade `display: contents` to make that work — in the
rail `.piece__frame` is the box and `.piece__thumb` takes no part in layout; in
the list it is the other way round, and `.piece__body` and its meta line take
no part either, so the date, the type and the number become cells of the row
and the thumb holds only the preview. Every thumbnail
in the list is the document the card was already running.

`--list-thumb` and `--list-scale` are the list's own pair, with the invariant
the rail's has: the scale is the thumbnail's width over `--preview-w`. A pair of
its own rather than a new value for `--preview-scale`, because `index.js` reads
that off `:root` as the rail's factor; `cardScale()` asks for whichever the view
is using, and the switch re-sends `preview:scale` to every loaded card.

The column heads are the rail head's last row rather than the track's first,
because everything in the track is a card to `index.js`. They are not one grid
with the rows, so every column in `--list-cols` is a fixed length or a share of
what is left — a track sized by content would line up in the rows and not in
the heads. Measured equal to the pixel at 1440 and 1100. Below 64rem there are
no columns to head: each row is a thumbnail with the rest stacked beside it.

The attribute is on `<html>` for the reason the theme's is: the head script
puts a stored `list` there before the first paint, and a view that arrived with
the script would paint a frame of the rail and then jump every card. Stored in
`localStorage` only — nothing outside the index has a view, so unlike the theme
and the language it does not travel in the demo links.

**What the list switches off, and how.** Everything that exists because the
rail is a rail, each at the one place it is asked:

- The drift is *parked*, `driftStop(false, false)` — stopped without counting
  as the reader having taken it, so going back to the rail sets it off again
  unless someone had stopped it. For the same reason a filter picked in the
  list does not stop it, and neither does tabbing down the rows.
- `loopable()` answers no, which is also what gives the list its order: with
  no rotation, `rebuildRing` numbers the cards in the DOM order `order()` has
  already sorted. The `!important` on `order` that stood in for this is gone.
- No read mark, so no `is-active` card, no `handoff` on touch, and `sync()`
  returns once the count is written. No demo wave: a list is where a reader
  looks something up, and nothing in it performs unasked. Hover still performs,
  as it does on a card.
- The rail's gestures return early — `pointerdown`, `touchstart`, a sideways
  wheel, the arrow keys. `touchstart` is the one that matters: taken as the
  rail's gesture, a finger scrolling the list paused every preview. Measured:
  all eight held for `gesture` with the gate removed, none with it.
- `offScreen` asks the viewport, vertically, because every row sits across the
  whole track and the sideways test would call all of them on screen. The
  page's own scroll runs `syncVisibility`, coalesced onto the frame.

The count reads "10 studies" here as on the rail, now that neither reports a
read position. The
track loses its tab stop, since a list is read with the page's keys, and is
labelled "Study list"; `renderNav` owns that label and runs after the language
module, so a switch of language keeps it.

**Available in is a fact kept by hand, like the type.** Each card carries a
`.piece__stack` list — HTML and CSS always, JS where the study has a
`component.js`, React where it has a generated adapter — and `index.css` draws
each entry as a mask from Simple Icons, keyed on `data-code`, with the name left
in the markup for a screen reader and the tooltip. It is what a study comes
*in*, not what it is made of, which is why the shader's WebGL is not on it: that
is inside its JS. Figma is on it for every study in the file, after the code —
code and Figma are the two halves PRODUCT.md names — and joins a new study's
card when its page is published, with its `data-figma`. It used to be the
list's alone and to leave Figma off, so a card on the rail said nothing
about the part of success that is the file. The rail shows the marks too, on
the "Open study" line right after the link, past a short hairline that says
they label the study rather than extend the link. They sat at the card's far
edge first, and a reviewer measured them 32px from the next card's "Open
study" and 94-182px from their own: they read as the neighbour's. The link and
the marks share a `.piece__actions` row, which the list lays out of the way
with `display: contents`. A study that gains a `component.js` or an adapter gains the
mark on its card in the same change, the way a change of type is made in two
places. The index cannot list a folder's files over `file://`, so there is no
way to derive it — the same wall the type runs into.

### The page arrives once, and what is below the fold waits for you

The masthead, the rail and the footer rise into place in reading order as the
page opens — the mark's pulse first, then the headline, the lede, the Figma
button, the rail's head, each card a beat apart and the rule drawn under them. A block
carries `data-reveal`; `data-reveal="each"` staggers its children instead,
which is how the cards arrive as a row. The order is a
slot per block in index.css's arrival section, and it is written there and
nowhere else. A new study's card needs nothing: the track is the block.

What the first screen does not reach is held until it is scrolled to, rather
than played to nobody — on most screens the footer, on a landscape phone the
rail too. That is the one thing index.js adds, because whether a block is on
screen is not something CSS can ask. A batch that lands together runs from
zero in the authored order with the gaps closed, so the footer reached a
minute in plays the same sequence it would have at load. The footer's mark
waits with it: its one pass used to run at load, below the fold, for nobody.

Two more things let a held block go, because the line can be unreachable.
**The end of the page:** a block whose top is below the line when the page can
scroll no further would wait for a scroll that never comes. On 1920x1080 the
footer's bar stopped at 993 against a line at 972, on 1440x900 at 813 against
810, and the byline, the tip jar and back to top were never shown. So when the
page is at its end, whatever is on screen counts as reached. **Focus:** a
block that receives keyboard focus is let go at once, since Tab reaches the
footer's links long before a reader scrolls them past the line, and a focused
link must be seen. Both were found by a reviewer in a rendering headless
browser and reproduced there; a hidden automation tab never fires the
observer at all, so it could not have shown either.

Four details are load-bearing, and each is the obvious choice going wrong:

- **`translate`, not `transform`.** The cards already lift on `transform`, and
  an animation on it takes the hover away for the length of the entrance.
- **An animation, not a transition.** `html.is-theming` lays a transition list
  over every element during the crossfade, and a transition declared on these
  blocks would outrank it and cut their colours to a snap.
- **Fill backwards, never forwards.** A forward fill counts as `will-change`
  for as long as it holds, which is every block keeping a compositing layer
  for the life of the page.
- **`.has-arrived` takes the animation off afterwards.** A card the type
  filter hides is `display: none`, and an element coming back from that
  starts its animations over — without it, clearing the filter replays the
  entrance on every card it brings back.

The controls are not in it, because a switch that fades in is one you wait
for. All of it sits in `screen and (prefers-reduced-motion: no-preference)`:
reduced motion gets the page as it was with nothing held, and print is left
out because a held block is opacity 0.

It costs nothing measurable. Over the first 2.5s of load at 1440x810, three
runs a side with and without it: median 16.7ms and p95 33.3ms either way
unthrottled, and at 4x the runs overlap — 30 to 33 frames rendered against 31
to 39 — because what the load spends is the previews booting, not this.

### The footer says what nothing else on the page says, and stops

A closing band, then two things and a bottom line: the invitation to the Figma
file (see **Figma is on the page as a file and as a profile**); the site mark
and, beside it, what a study is, where its source lives and what the page is
set in; and under a hairline, the credits on the left and the tip jar and the
way back up on the right.

**It was a spec sheet, then a paragraph, and both were too much.** Below the
band it used to be a brand column (the mark, a blurb, a provenance note and a
row of icon circles) beside a list of mono keys on hairlines — Typefaces,
Stack, Types, Studies. Set beside a screenshot of someone else's footer, the
list was the same object as theirs, letter-spaced keys on the left and values
on the right, and nothing in it said anything only this site could. It was
replaced for a day by a colophon: the mark and one paragraph saying every fact
the rows had held as a sentence, with the set counted in words from the cards
and the handles named in a sign-off. That answered the generic part and made
the end of the page a block of prose, which was worse, and it had folded the
bottom line into the paragraph, which was the part that had been working.

So the split came back and the text came out. What decides whether a fact
stays is whether anything else on the page already says it:

- **The count and the types went.** The rail's head says "10 studies", the
  filter says "All · 10" and lists every type with its count. The footer said
  it a third time, and for a while in words.
- **Where a study started went.** Every demo page's Decisions block ends on
  that study's `Inspiration` row, which is the record; a sentence down here
  pointing at it was a second statement of the practice, on a page that
  links every study.
- **What a study is stays**, once and positively: "Copy any study's folder out
  and it keeps working on its own: HTML, CSS and JS, with no dependencies." It
  opens on the action rather than on "Every study", which is how the band's
  sentence above it already opens. It was three negations for a while — "no shared stylesheet, no
  build step, no dependency on this page" — beside a `Stack` row saying the
  middle one again as a fact. "No dependencies" is the same fact as a reader
  meets it, and it stays true as the React adapters arrive, because an adapter
  is a wrapper for an app that already has React and the component inside it
  depends on nothing. Nothing else on the page says it, and it is what
  PRODUCT.md names as the thing a neighbouring collection could not claim.
- **Where to copy one out from stays**: "The source is on GitHub ↗". Its
  address is written once, on that link's `data-repo`, and quick look reads it
  from there to link each study's own folder, `…/tree/main/<folder>`. The ask
  for a star is a quiet line beside it rather than a modal in front of it: a
  reader who has clicked through has already decided to go, and the star
  button is where the link lands. Stars are one of the three things PRODUCT.md
  counts as success, and the ask stays a quiet line for that same reason.
- **What it is set in stays**, as one quiet line with each face set in itself:
  the one small thing a credit for type can show rather than say.

**The bottom line is the credits and two controls.** "Built by louval · 2026"
in the mono, as a fact, and beside it the handles as words — GitHub, Figma, X —
set like the tip jar and the way back up: the sans at 13px in `--muted`,
turning to the ink on a pointer. The icon circles were the other generic part.
Each handle is named "GitHub profile", "Figma profile" and "X profile", so a
screen reader does not hear the profile as a second copy of the repository
link above, or the Figma profile as the file. The byline's name is not a link,
because the handle beside it is the same profile. A handle is never narrower
than 24px to a pointer: "X" is 9px, so an `::after` centred on each word grows
its hit area to the floor without widening the word's box, which keeps the
gaps in the row even. Measured at 390 with touch, all three take a tap 11px
either side of their centre. Below 40rem the line stacks, credits over the two
controls.

**It stands on the rail's columns, as the band above does.** From 64rem the
text starts where the third card does, the edge the masthead's lede and the
band's sentence share, and the mark stands at the gutter where the band's
title does. The mark's box is one line of the text tall with its contents
centred, so it sits level with the first line whatever the two faces' metrics
are. Below 64rem the mark sits over the text. A list pushed to the far right
once left about 960px empty between the columns at 1920 and lined up with
nothing.

Measured by computed colour against the page: the statement 7.15:1 light and
7.36 dark, everything quieter 5.78 and 6.51. Tab runs from the band's link to
the repository, the three handles, the tip jar and back to top. With motion on,
every block is held below the fold and arrives by the end of the page at
1920x1080, 1440x900, 390x844 and 320x700, and nothing scrolls sideways at 320.

### The type is stated twice, and that is the best available

`notes.md` declares `type:` and the card's badge declares `type.card`. They have
to agree, and nothing enforces it. The obvious fix — have the index read the
folder's `notes.md` — cannot work: `fetch` fails over `file://`, where each
document gets an opaque origin, which is the same wall the demo page's rendered
notes run into. The alternatives are worse. A build step contradicts the whole
repo. Having the preview report its type over the message contract only moves
the second declaration into the folder and adds a third file to keep in step.

So: two places, checked by hand, and the filter reads the one that is already
there rather than introducing a third. If this ever gets a build step, this is
the first thing to derive.

Two places, however many things read them. The footer's `Types` row was a
second reader of the badge for a while, not a third declaration, which is why
it needed nothing added to it — and it is the test of whether that rule is
holding: anything new that wants to know a study's type reads the badge, and a
change that has it write the type down somewhere is the thing this section is
about.

## Git, and why the history is part of the repo

This repo is meant to be read by people who did not write it, so the log is
part of what is published. These rules exist because the first pass at making
it public found the history in worse shape than the code.

**One author identity, and it is the GitHub noreply address.**
`Louis Dyrhauge <94385943+louvalman@users.noreply.github.com>`, on author and
committer alike. Commit metadata is permanent and world-readable the moment a
repo goes public, and it is the half of a commit nobody proofreads: two
personal inboxes sat in this history for 265 commits before anyone looked.
A machine that has not been configured yet is the usual way one gets in, so
configure it before the first commit rather than after:

```
git config user.name  "Louis Dyrhauge"
git config user.email "94385943+louvalman@users.noreply.github.com"
```

**The rules above are enforced, because stating them was not enough.** Each
one here was broken after being written down — the identity rule by the two
commits that immediately followed it, which a fresh container authored as its
own default. `.githooks/pre-commit` refuses an author or committer address that
is not the noreply one and warns on a branch named after a tool;
`.githooks/commit-msg` refuses an attribution trailer, a session link and a
generated-with line.

`.git/hooks` is not tracked and does not survive a clone, so the hooks are a
versioned directory plus one setting each clone needs once:

```
git config core.hooksPath .githooks
```

`.claude/hooks/session-start.sh` does that and sets the identity at the start
of every session, so a machine that has never seen this repo is correct before
its first commit rather than after it. A clone used outside that runs the line
above by hand — and the two server-side guards are worth having under both,
since a hook is only as good as the client that runs it: GitHub's **Block
command line pushes that expose my email**, in the account's email settings,
which would have caught every address that got in here, and a repository
ruleset restricting the commit author email, which catches the rest.

**Branch names say what the work is.** No tool prefixes, no generated pairs of
a mood and a dead physicist. `inked-demo-rows` and `masthead-copy` are what a
branch should read like; `determined-noether-1ofsaf` says nothing, and thirty
eight of them in a public branch dropdown read as an abandoned workspace rather
than as a portfolio. The name also outlives the branch, because it is quoted in
every merge commit that closes it — which is how a prefix nobody thought about
ends up in fifty-eight subject lines.

**Delete a branch when it lands.** Merged branches are not history — the
commits are in `main` either way — and an unmerged one that has gone quiet for
a week is an abandoned experiment, not work in progress. What they are is a
second copy of the history that no rewrite reaches: cleaning `main` while forty
branches still carry the old commits removes nothing at all.

**No attribution trailers, and no links to a session.** Not `Co-Authored-By:`
pointing at a tool, not a URL for the conversation a change came out of. The
first is a claim about a person that a tool is not, and the second is
account-scoped workflow metadata that means nothing to a reader and does not
stop being a link because the repo went public. A trailer is also easy to miss
in bulk: these were matched case-sensitively once and one `Co-authored-by:`
survived the sweep.

**A commit message is a claim and then its reasoning.** The house style is
already in the log and it is worth keeping: a subject that states what changed
as a sentence about the work — "The tiles hold a risograph edition, not a rug",
"The glass was fine; the ink and the material choice were not" — and a body
that says what was wrong, what was measured, and what was decided. The same
register `notes.md` uses, for the same reason. A subject that names a file and
a verb describes the diff, which the diff already does.

Proportionately, though. A wording change, a renamed example, a trimmed
paragraph — those get a subject line and stop. The reasoning is owed where
someone would otherwise have to work out why, not on every edit. And the
message says what changed, never who it is for: the log is published, and one
that reads as though it were written to impress whoever is browsing is worse
than one that is merely terse.

**A pull request leaves a ref that outlives everything.** GitHub writes
`refs/pull/N/head` for every pull request ever opened, and it is immutable: it
survives the branch being deleted, `git push --delete` cannot reach it, and a
history rewrite does not touch it. On a public repo anyone may fetch it. This
was found one step before publication with `main` already clean at 267 commits
and 47 PR refs still holding the original 613 — including a work address on
twenty-six commits that appeared on no branch at all, and so had been missed by
every scan that looked at branches. Two rules follow. Verify with a **mirror**
clone, because an ordinary clone fetches only `refs/heads` and will report a
repo clean when it is not:

```
git clone --mirror <url> verify.git && cd verify.git
git for-each-ref --format='%(refname)' | sed -E 's|^(refs/[^/]+)/.*|\1|' | sort | uniq -c
git log --all --format='%an|%ae|%cn|%ce|%B' | grep -icE '<patterns>'
```

And do the work on branches merged locally rather than through pull requests,
unless a pull request is earning something — a review, a CI gate, a record of a
discussion. A PR opened only to move a commit from one branch to another buys
nothing and leaves a ref that cannot be removed without deleting the
repository, which is what it cost here.

**Rewriting history is a pre-publication move only.** It works here because the
repo is private: nobody outside ever held the old SHAs, so they are unreachable
the moment they are unreferenced. Once the repo is public, a force-push does
not recall what has been cloned, forked or indexed, and the honest answer to a
leak found after that point is to rotate what leaked rather than to rewrite.
