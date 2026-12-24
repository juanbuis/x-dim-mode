# Ship checklist — 2.1.0

Live everywhere: **2.0.0** (Chrome Web Store via `cws-publish status` and the
AMO API, checked 2026-12-24, nothing pending). 2.1.0 is prepared and **not
submitted**.

## Packages (rebuilt 2026-12-25 after the last fix)

- `~/Downloads/x-dim-mode-2.1.0.zip` — Chrome Web Store, Edge
- `~/Downloads/x-dim-mode-firefox-2.1.0.zip` — AMO (desktop + Android)
- 43 files, no new files since 2.0.0. `addons-linter`: 0 errors, 0 warnings,
  0 notices. All ten locales carry every English key. Extras labels measured
  in all ten locales at the page's real width: tightest is French "Copy link
  first" with 9px to spare.
- Version restated in: `manifest.json`, `CHANGELOG.md`,
  `store/release-notes-2.1.0.txt`, store listings and `cws-descriptions/`,
  the site's changelog (branch `release-2.1.0` in x-dim-mode-site, not
  deployed). Safari `MARKETING_VERSION` is Juan's (uncommitted pbxproj).

## Before submitting

- [x] Firefox 162, older X layout (free account), built zip: Premium card,
      Discover cut, Tweet wording on the post page, bird, Hide Grok
- [x] Firefox 162, logged out, built zip: all Extras classes survive X's
      hydration (they didn't before; fixed in this release)
- [ ] **Chrome, new layout, logged in, built zip** (`~/Downloads/x-dim-mode-2.1.0-unpacked`
      is loaded in Juan's Chrome but holds an older build: reload it from a
      fresh unzip first). Check Hide Premium promos, Hide Discover more under a
      post with replies, Hide Grok, bird, Tweet wording. This also re-checks
      the new layout after the older-layout fixes (Discover now skips items
      holding a post; Premium leaves nav links alone).
- [ ] Free account on the **new** layout has never been tested: the Premium
      nav item must stay (it belongs to the Sidebar items Extra)

## Submitting (only on "submit")

- [ ] Chrome: `cws-publish cplloghlcgkjkogmbehmkhlleopnfogc ~/Downloads/x-dim-mode-2.1.0.zip`
- [ ] AMO: upload the Firefox zip; release notes from
      `store/release-notes-2.1.0.txt`, reviewer note from `store/amo-listing.md`
      (check the mislabelled textareas by field name)
- [ ] CWS listing: paste `store/chrome-listing.md` and the ten
      `store/cws-descriptions/` (two new Extras lines each). Never the short
      description.
- [ ] After approval: deploy the site branch, remove the unpacked copy from
      Chrome and re-enable the store one

# Ship checklist — 2.0.0 (shipped 2026-11-29)

Live everywhere: **1.8.4** (Chrome Web Store and AMO checked 2026-11-25, nothing
pending). 2.0.0 is prepared and **not submitted**.

## Packages (built 2026-11-25 with the rewritten `build.sh`)

- `~/Downloads/x-dim-mode-2.0.0.zip` — Chrome Web Store, Edge
- `~/Downloads/x-dim-mode-firefox-2.0.0.zip` — AMO (desktop + Android)
- Same files as 1.8.4 plus `nav-items.js`, `sidebar.html`, `sidebar.js`,
  `tips.js`, `icons/backglow96.png`. Firefox manifest identical to 1.8.4 apart
  from the version. `addons-linter`: 0 errors, 0 warnings, 0 notices.

## Before submitting

Checked by Juan on the built zips, 2026-11-29: "everything seems fine".

- [x] Load the **built zip** unpacked (not the source tree) and click through:
      popup, Extras with the info icons, Sidebar page, welcome screen
      (`?reason=install`) and 2.0 screen (`?reason=update`)
- [x] Fresh-install first run: remove and re-add, open x.com with X set to
      Light. X should turn Dim by itself. Also checks the pin hint.
- [ ] Old X design: if X serves it, check the Extras and that switching Dim on
      from Light works (it reloads the tab once there)
- [x] Firefox: load the Firefox zip in about:debugging and repeat the first two
- [x] New screenshots: `store/screenshots/` (see below)

## Chrome Web Store

- [x] `cws-publish cplloghlcgkjkogmbehmkhlleopnfogc ~/Downloads/x-dim-mode-2.0.0.zip`
      Submitted 2026-11-29 and approved the same evening: 2.0.0 is PUBLISHED
      at 100%. AMO shows 2.0.0 as the current version too.
      The listing below is NOT updated yet and has to be done by hand: Chrome
      refuses to let any extension script the Web Store dashboard ("The
      extensions gallery cannot be scripted"), and it does not load in the
      Claude app's own browser. Nothing is pending now, so the listing is
      free to edit.
- [ ] Paste the detailed description from `store/chrome-listing.md`, and the 10
      localized ones from `store/cws-descriptions/` (four new Extras lines each)
- [ ] Leave the short description alone: it comes from `extDescription`
- [ ] Privacy tab: unchanged, but check the host-permission justification is
      still filled in (`store/cws-privacy-practices.txt`)
- [ ] Upload the new screenshots

## Firefox (AMO)

Done 2026-11-29, in the AMO developer hub through Chrome.

- [x] Uploaded `x-dim-mode-firefox-2.0.0.zip`: validated with 0 errors and
      0 warnings, Android compatibility locked on by the manifest
- [x] Release notes and reviewer notes (checked by field name, not label: the
      two textareas are still mislabelled)
- [x] Source code question: No
- [x] Description from `store/amo-listing.md`; the three old screenshots
      replaced by the five new ones

## Safari (Mac App Store) — not ready

- [ ] Add `nav-items.js`, `sidebar.html`, `sidebar.js`, `tips.js` to the Xcode
      project (`build.sh` warns about each). `MARKETING_VERSION` is already 2.0.0.
- [ ] `build.sh` now stages `dist/safari` from AGENTS.md's description, not
      from the lost original: build the app and test on x.com before trusting it
- [ ] The App Store Connect key IDs were in `NOTES.local.md`, which did not
      survive the move to this Mac

## Screenshots (1280×800 everywhere: CWS, AMO, Edge, Mac App Store)

Done: the new set is in `store/screenshots/`, 24-bit PNG with no alpha, the same
five files for every store. They replace the four in `store/safari/screenshots/`
and the three on AMO, which show the old X.

1. `1-dim-is-back.png` — your profile on the redesigned X, in Dim
2. `2-before-after.png` — the same page, X's Dark on the left, Dim on the right
3. `3-in-x-settings.png` — the Background group of X's Appearance panel, Dim picked
4. `4-themes.png` — the six themes as six columns of one page
5. `5-extras.png` — the popup, Extras and Sidebar pages

- [ ] Upload them to CWS, AMO and (when it ships) the Mac App Store; Edge when
      the account is verified
- [ ] `og-image.png` and the two `extras-demo` GIFs on xdim.app still show the
      old X

`store/screenshots/src/make.sh` rebuilds them; its header says how the captures
of x.com were taken (they are not in git).

## After release

- [x] Site: homepage product section and 2.0 copy fixes (moon, "Chrome and
      Firefox", Extras list, two FAQ answers, privacy policy) are live on
      xdim.app, merged to the site's main (2026-12-01). Checked on the live
      site at desktop and phone widths.
- [ ] Site: `www.xdim.app` does not resolve. It is added to the Vercel project
      as a 308 redirect to xdim.app; what is missing is the DNS record at
      Spaceship: CNAME `www` -> `8496c491b70a4262.vercel-dns-016.com`.
- [x] Site, second round, live on xdim.app and merged to the site's main
      (2026-12-01): install buttons that fit the visitor's browser and phone,
      UTM tags on the store links (`utm_source=xdim.app`, campaigns home / faq
      / guide), a Guides section on the homepage. The page title was left
      alone on purpose (see that commit). Not seen on a real Firefox, Safari
      or iPhone.
- [ ] Site: in a week or two, look for `xdim.app` as a source in the Chrome
      Web Store dashboard's analytics and AMO's statistics, to see whether the
      site leads to installs.
- [ ] Site, later: translated pages (the extension ships in ten languages, the
      site is English only); the hero's text and buttons fade in with
      JavaScript, about a second after first paint; retake the two homepage X
      captures at 2x.
- [x] Site: merge the `release/2.0-changelog` branch in `x-dim-mode-site` and deploy
  Done 2026-11-30: merged to the site's main and deployed; xdim.app's changelog lists 2.0.0.
- [x] Site: three guides and `/llms.txt` are live on xdim.app (2026-11-29),
      merged to main. Search Console: sitemap submitted for the first time
      (read, 6 pages) and indexing requested for `/guides` and the three guides.
- [ ] Site: check Search Console in a week or two for whether the guides were
      indexed and which queries they pick up
- [ ] Reply to the person who asked for button colors
- [ ] Link the uninstall form to a Sheet, so reasons can be read by date

## Edge Add-ons — blocked

Unchanged: the Partner Center account still needs to clear verification
(detail was in NOTES.local.md). The Chrome zip is what gets uploaded there.

## In the repo, waiting for the next release

- [x] The update screen opens in a background tab instead of taking focus. A
      user emailed (Nov 30) that it pulled them out of a film more than once.
      The install screen still opens in front. Not yet checked from a built zip
      (update with the old version loaded, then reload as the new one).
- [x] A switch at the foot of the update screen, "Open this page after
      updates" (`updatePageToggle`, ten locales, storage key `updatePage`),
      so people can stop the page without uninstalling. On by default. Checked
      rendered in all ten locales, RTL and a narrow window; the background.js
      side is untested until a real update from a built zip.
- [x] Update screen: the Sidebar line now says what a click does ("Choose what
      to hide from X's sidebar.", key `sidebarPickHint`, ten locales). A user
      pointed out that "Choose what shows" reads the wrong way round when
      clicking an icon hides it. Only people who go from 1.x straight to the
      next version will see it; the update screen opens once per major bump.
      Goes in the next changelog entry.
- [x] Hide Grok now also hides "Edit image" on photos (a link to
      grok.com/imagine with its own icon, so the Grok-glyph rule missed it).
      Asked for in a 5-star CWS review on 2026-12-05. Verified live on
      logged-in X by injecting the rule; not yet run from a built zip.
- [x] 4-star CWS review, 2026-12-05: "my X is just dark", Extras work, Dim
      doesn't. Not reproduced: on Juan's account X sets data-theme=dark, the
      class applies and the page is navy, and X's stylesheet still has only
      light and dark. Suspects: a dark-mode extension (Dark Reader) or
      Chrome's forced dark mode over X's Light theme, or an X tab left open
      across the 2.0.0 auto-update. The reviewer removed the review on
      2026-12-07 before any reply went up, so it was most likely resolved on
      their side. Reopen if the same report comes back.

- [ ] CWS review, 2026-12-10: prefers pure black, "set the dark blue option
      to be hidden", but scrolling brings navy back. Not reproduced on Chrome:
      picking X's Dark in Appearance turns Dim off, and the page stays black
      through two long scrolls and a reload (no x-dim-active, no scanner
      classes, cache "0"). "Back on scroll" points at the MutationObserver's
      re-apply, which only runs while `_enabled` is true in that tab, so the
      tab still thought Dim was on. Unknown: browser, version, and whether
      they turned Dim off in the popup or in X's panel. Reply asks.

- [x] Problem report by email, 2026-12-16, Firefox 162 on Mac, 2.0.0:
      "Tweet" wording "always post", and opening a post then scrolling at
      once jumps back to the top. Tested in Firefox 162 (logged in): both
      Post buttons do switch to "Tweet", live from Extras and after reload.
      What stayed "Post" was a post page's heading, "Post your reply" and
      the compose window's "Create post"; those are now covered (headings
      by whole-text match only, so "Washington Post" is safe). Still "posts":
      profile and trend counts (no stable signal). If their X is not in
      English, nothing swaps: the rules are English-only.
      The jump is X's own: with the extension removed, X's
      `scrollProgrammatically` calls scrollTo top 1-3 s after a post opens.
      Ideas from the same mail: bird in the top-left with Classic favicon,
      hide the right-hand Premium box, star instead of heart, hide
      "Discover more" under a post.
- [x] Classic bird logo missed X's new top-left logo (found from the same
      report, 2026-12-16). X's logo is now an animated 240x240 SVG of clip
      paths over rects, so only a hidden old-style copy was swapped. The svg
      is now marked and CSS paints the bird as a mask. Verified in Firefox
      162 (on, off, on, survives navigation) and Chrome (CSS run inline).
      Reply to the reporter is a Gmail draft (now says fixed in the next update).
- [x] Two new Extras from the same report, in Declutter: Hide Premium promos
      (`hidePremium`) and Hide Discover more (`hideDiscover`). EXTRAS_REVISION
      is 6. Premium: every link to /i/premium_sign_up or /i/premium-business
      is hidden, and in the right column the card around it (found by
      climbing until an ancestor holds a second h2 or a sibling section with
      its own heading). Verified on a free account in Firefox 162: the real
      "Subscribe to Premium" card (which has no h2) is hidden, Today's News,
      What's happening and Who to follow stay, and off/on works live.
      Discover more: the reply list is clipped where the heading's item
      starts. Verified in Firefox 162: on, off, on, home untouched. Labels
      measured at the Extras page's real width (165px for the label) in all
      ten locales. Release: changelog, store copy and site changelog need
      both.

## Still open from earlier releases

- [ ] Manual test: image grid on a 4-image post, quote-tweet with images, and
      the photo lightbox
- [ ] Delete test subscribers from MailerLite (search `+xdm-`)
- [ ] Reply to @cornholio74 (image-grid bug report) and the AMO 4★ reviewer
      (Barbes, review id 2723590)
