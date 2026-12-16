// Keep in sync with EXTRAS_REVISION in popup.js — the two run in separate
// contexts and cannot share a constant. Bump both when an extra is added.
const EXTRAS_REVISION = 6;

// A set-and-forget extension gives nobody a reason to open its popup, so the
// asks that live there (review, follow) never get seen. A dot on the toolbar
// icon is the one honest reason to open it: it only ever appears when there is
// genuinely a new Extra, and it clears the moment Extras is opened.
function refreshExtrasBadge() {
  chrome.storage.sync.get(["extrasSeenRevision"], (syncVals) => {
    chrome.storage.local.get(["extrasSeenRevision"], (localVals) => {
      const seen = syncVals.extrasSeenRevision !== undefined
        ? syncVals.extrasSeenRevision
        : localVals.extrasSeenRevision;
      const unseen = (seen ?? 0) < EXTRAS_REVISION;
      chrome.action.setBadgeText({ text: unseen ? "\u2022" : "" });
      if (unseen) {
        chrome.action.setBadgeBackgroundColor({ color: "#1D9BF0" });
        if (chrome.action.setBadgeTextColor) {
          chrome.action.setBadgeTextColor({ color: "#FFFFFF" });
        }
      }
    });
  });
}

// Re-evaluate whenever the seen-revision changes (including via sync from
// another device, so clearing it on your laptop clears it on your desktop).
// Reads prefer local (see content.js getSettings), so a change from another
// device has to land in local too. content.js mirrors it, but only while an X
// tab is open; one that arrived with none open left local stale, and Dim kept
// this device's old state no matter what the popup showed. Mirror it here,
// where something is always listening. Keep this list in step with
// SETTING_KEYS in content.js.
const MIRRORED_KEYS = ["enabled", "theme", "customHue", "birdLogo", "oldFont", "classicFavicon",
  "tweetWording", "followingTab", "imageGrid", "copyLinkFirst", "buttonColor", "buttonHex", "hideGrok", "hidePremium", "hideDiscover", "hiddenNav"];

chrome.storage.onChanged.addListener((changes, area) => {
  if (changes.extrasSeenRevision) refreshExtrasBadge();
  if (area !== "sync") return;
  const mirror = {};
  for (const k of MIRRORED_KEYS) {
    if (changes[k] && changes[k].newValue !== undefined) mirror[k] = changes[k].newValue;
  }
  if (Object.keys(mirror).length) chrome.storage.local.set(mirror);
});

// Uninstall survey
chrome.runtime.setUninstallURL("https://docs.google.com/forms/d/e/1FAIpQLSewJf4DzNQpDiemgLskxtiTr8v8jGsRnf2TElorW2gLvkuagg/viewform");

// Open welcome/update page
chrome.runtime.onInstalled.addListener(({ reason, previousVersion }) => {
  const v = chrome.runtime.getManifest().version;

  // One-time settings migration: local → sync (existing sync values win).
  // Idempotent — safe to run on every install/update event.
  const SETTING_KEYS = ["enabled", "theme", "customHue", "birdLogo"];
  chrome.storage.sync.get(SETTING_KEYS, (syncVals) => {
    chrome.storage.local.get(SETTING_KEYS, (localVals) => {
      const toSync = {};
      for (const k of SETTING_KEYS) {
        if (syncVals[k] === undefined && localVals[k] !== undefined) toSync[k] = localVals[k];
      }
      if (Object.keys(toSync).length) {
        chrome.storage.sync.set(toSync, () => void chrome.runtime.lastError);
      }
    });
  });

  // Legacy email-prompt dismissal (boolean, pre-1.5.0) → timestamped, so the
  // 60-day re-prompt clock starts at this update rather than immediately.
  chrome.storage.local.get(["emailPromptDismissed", "emailPromptDismissedAt"], (d) => {
    if (d.emailPromptDismissed && !d.emailPromptDismissedAt) {
      chrome.storage.local.set({ emailPromptDismissedAt: Date.now() });
    }
  });
  // Same for the review ask: a permanent dismissal becomes a 90-day snooze.
  chrome.storage.local.get(["engageDismissed", "engageDismissedAt", "engageRated"], (d) => {
    if (d.engageDismissed && !d.engageDismissedAt && !d.engageRated) {
      chrome.storage.local.set({ engageDismissedAt: Date.now() });
    }
  });

  if (reason === "install") {
    // A first-time user has no "new" to catch up on: mark everything seen.
    chrome.storage.local.set({ extrasSeenRevision: EXTRAS_REVISION });
    chrome.action.setBadgeText({ text: "" });
    chrome.storage.local.set({ installTimestamp: Date.now() });
    const params = new URLSearchParams({ v, reason });
    chrome.tabs.create({ url: chrome.runtime.getURL(`welcome.html?${params}`) });
  } else if (reason === "update") {
    refreshExtrasBadge();

    // Set installTimestamp for existing users so engagement prompt starts from update
    chrome.storage.local.get("installTimestamp", ({ installTimestamp }) => {
      if (!installTimestamp) chrome.storage.local.set({ installTimestamp: Date.now() });
    });

    // Show update page for major versions (2.0, 3.0, etc.) or specific releases
    // with notes worth surfacing.
    const major = v.split(".")[0];
    const isMajorBump = previousVersion && major !== previousVersion.split(".")[0];
    const SHOW_UPDATE_PAGE_FOR = ["1.3.0", "1.5.0", "1.6.0", "1.6.1", "1.7.0", "1.8.0"];

    if (isMajorBump || SHOW_UPDATE_PAGE_FOR.includes(v)) {
      const params = new URLSearchParams({ v, reason });
      params.set("from", previousVersion);
      // `updatePage: false` is the switch at the foot of the update screen.
      // Local first, then sync, like every other setting.
      chrome.storage.local.get("updatePage", (local) => {
        chrome.storage.sync.get("updatePage", (sync) => {
          const pref = local.updatePage ?? sync.updatePage;
          if (pref === false) return;
          // In the background: updates land whenever Chrome decides, and a
          // tab that took focus pulled someone out of a film (email, Nov
          // 2026). They find it the next time they look at the tab strip.
          chrome.tabs.create({
            url: chrome.runtime.getURL(`welcome.html?${params}`),
            active: false,
          });
        });
      });
    }
  }
});
