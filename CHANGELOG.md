# Changelog

## 2.1.0

- **New:** "Hide Premium promos" (Extras) — removes the Subscribe to Premium box and X's other sign-up prompts. Thanks to Tuğrul for the idea.
- **New:** "Hide Discover more" (Extras) — removes the suggested posts X adds below a post's replies. Also Tuğrul's idea.
- **New:** the update screen has a switch to stop it opening after updates, and it now opens in a background tab instead of taking over the window.
- **Fixed:** "Classic bird logo" missed X's new logo in the top-left corner. The bird is back there.
- **Fixed:** "Tweet, not Post" now also covers a post's own page: the heading, "Tweet your reply" and the "Create tweet" window.
- **Fixed:** "Classic font", "Classic image grid" and "Hide Grok" did nothing while you were logged out of X. They work there now.
- **Fixed:** "Hide Grok" also hides the "Edit image" button on photos, and the Grok button on posts for accounts X hasn't moved to its new design yet.

## 2.0.0

- **New: made for the redesigned X.** X rebuilt its whole site in November. Dim now covers all of it: handles and timestamps, Chat bubbles, notifications, settings, Creator Studio and the lines between posts all match your theme again.
- **New:** Dim is back as an option in X's own Appearance settings, between Light and Dark.
- **New:** switching Dim on now puts X in Dim right away, even if X was set to Light. Pick "Use system setting" in X and you get light by day and Dim at night.
- **New:** "Button color" (Extras) — Post and Follow buttons in white, your theme color, or any color you pick. Thanks to everyone who asked for it.
- **New:** "Hide Grok" (Extras) — removes Grok from the sidebar, posts, profiles and the floating button.
- **New:** "Sidebar" (Extras) — choose which items show in X's sidebar.
- **New:** every Extra has a small info icon that says what it does.
- **Improved:** the popup, Extras and welcome screens are redesigned to match the new X, and the welcome screen shows a live preview of your settings.
- **Fixed:** the popup could say Dim was on while X stayed un-dimmed. If X itself is on Light, the popup now says so and offers a "Switch to Dim" button.
- **Fixed:** the bird logo, "Tweet, not Post", the classic image grid, "Copy link first" and "Start on Following" work on the redesigned X.

## 1.8.4

- **New name:** X Dim Mode is now called Dim Mode for Twitter / X. Same extension, same settings, nothing to do.
- **Fixed:** the popup no longer shows three developer test buttons (Email, Engage, Welcome). They were meant for local testing only, but showed up for everyone outside the Chrome Web Store.
- **Fixed:** Chat panels that were already open when the extension loaded could stay black. They now turn dim too.

## 1.8.3

- **Fixed:** Chat was black again. X rebuilt Chat in a way the dim colors couldn't reach, so the whole chat screen, the passcode screen and the conversation info panel went back to black. They're dim again, and dialogs in Chat now get the classic blue-grey backdrop.

## 1.8.2

- **Fixed:** the box you type DMs into was still black. X moved Chat to a new set of colors, which Dim now covers.
- **Fixed:** some Creator Studio popups were still black, like the "How payouts work" window behind the ? on Original Content Rewards.

## 1.8.1

- **Fixed:** "Copy link first" didn't do anything for signed-in users. X wraps its menu items differently when you're logged in, and the first version only handled the logged-out layout. Thanks to Eliran for reporting it.

## 1.8.0

- **New:** "Copy link first" (Extras) — X pushed *Copy link* below *Send via Chat* in the share menu. This puts it back on top, where it used to be. Thanks to Eliran for the suggestion.
- **New:** "Leave a review" links in Extras and on this screen. If you ever closed the review prompt, it now waits 90 days instead of never asking again.
- **New:** a small dot appears on the toolbar icon when a new Extra lands, and clears as soon as you open Extras. Nothing else ever puts it there.

## 1.7.0

- **New:** "Classic image grid" (Extras) — multi-image posts go back to a grid instead of X's side-scrolling carousel, so nothing is hidden off-screen
- **New:** Extras is now grouped into sections, and a labelled row in the popup instead of a small sparkle icon — with a "New" badge when something's been added
- **Fixed:** "Tweet, not Post" now also renames the big compose button in the sidebar — the most visible "Post" on the page, which it used to miss
- **Fixed:** turning Dim off now actually turns it off. Switching the toggle left the page dimmed until a reload, and the setting could come back on by itself — two storage areas disagreed about which one won, and the stale one did.
- **New:** available on Firefox for Android, from the same add-on listing
- **Improved:** the interface lays out right-to-left in Arabic

## 1.6.1

- **Improved:** the welcome and update screens show the newsletter signup where you can actually see it

## 1.6.0

- **New:** "Start on Following" (Extras) — land on the Following timeline instead of For you, every time you open X
- **Fixed:** Dim no longer paints over X's Light theme. X replaced the theme signal the extension was watching, so Dim could switch itself on over a light page — leaving dark text on a dark background. It now follows X's current theme and stays out of the way in Light mode.

## 1.5.1

- **Fixed:** the "Share via Chat" modal is dimmed instead of near-black
- **Fixed:** avatar loading placeholders are navy-tinted instead of flashing grey
- **Fixed:** the modal backdrop is classic Twitter's blue-grey scrim again instead of black

## 1.5.0

- **New:** your theme and settings now sync across devices
- **New:** "Report a problem" link in the popup and Extras
- **New:** join the newsletter right from the popup — new features and experiments, first
- **New:** "Tweet, not Post" (Extras) — renames Post back to Tweet, Repost back to Retweet
- **New:** classic favicon (Extras) — the blue bird returns to your tab, which reads "Twitter" again
- **New:** classic font (Extras) — swaps Chirp back to the old Helvetica Neue look
- **Removed:** the support/donate button
- **Fun:** the ✨ in the popup gives one gentle twinkle the first time you open it — there's good stuff behind it
- **Improved:** the theming engine now catches styles applied after page load — more resilient to X updates
- **Fixed:** reply and compose windows are dimmed again — X had reset them to black
- **Fixed:** Creator Studio no longer shows grey boxes behind its icons
- **Fixed:** Premium promo cards blend in cleanly, with no two-tone edge
- **Fixed:** the "Today's News" sidebar block is dimmed instead of pure black
- **Fixed:** stray hairline at the bottom of dropdown menus

## 1.4.0

- **Bird logo toggle** — bring back the classic Twitter bird (in Extras)
- Support/donate button in popup and welcome page
- Uninstall survey
- Redesigned popup

## 1.3.2

- Share link in popup footer
- Email capture prompt (after 7 days)
- Engagement prompt — share/review (after 14 days)
- Improved welcome page email capture
- Translation updates

## 1.3.1

- PWA title bar theming
- Reduced permissions

## 1.3.0

- **6 color themes** — Dim, Slate, Jade, Plum, Dusk, and Ember
- **Custom color picker** — choose any hue you want
- Full X Pro support
- Covers more pages on X
- Auto light/dark switching — follows your system theme
- Localized in 10 languages (EN, ES, FR, DE, PT-BR, JA, ZH, KO, RU, AR)
- Tons of fixes and improvements

## 1.2.0

- Broader dim coverage across more pages
- Fixed console errors caused by third-party scripts
- Fixed stale styles after extension updates

## 1.1.0

- Broader dim coverage across more pages
- Runtime scanner for catching missed dark elements
- Fixed flash of black on page load
- Faster, more reliable toggling

## 1.0.0

- Initial release
- Restores the Dim background theme on X
- Adds a Dim option to Settings → Display → Background
- Quick toggle from the extension popup
