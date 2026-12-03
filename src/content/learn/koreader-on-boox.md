---
title: "How to install KOReader on a BOOX e-reader"
summary: "BOOX readers run Android, so KOReader installs like any app — from F-Droid or the official APK, no jailbreak. The steps, the two refresh settings that make it look right, and button and screen notes for the Go 6, Go Color 7, Page, Palma 2 and Note Air 4 C."
category: koreader
lastUpdated: 2026-12-02
order: 10.6
relatedDevices:
  - boox-go-6
  - boox-go-color-7
  - boox-page
  - boox-palma-2
  - boox-note-air-4-c
faq:
  - q: "Is KOReader on the Google Play Store for BOOX?"
    a: "No. KOReader is not on the Google Play Store, so ignore look-alike listings. Install it from F-Droid, or download the APK from KOReader's GitHub releases page."
  - q: "Which KOReader APK should I download for a BOOX?"
    a: "The arm APK (koreader-android-arm) suits most BOOX devices. KOReader's own advice is to choose ARM unless you have a specific reason not to."
  - q: "Why can't KOReader see my books on a BOOX?"
    a: "Usually because it was not given full file access. Grant the storage permission when asked, and turn on the all-files-access toggle for KOReader if Android shows one."
  - q: "Why does KOReader flicker or ghost on a BOOX?"
    a: "BOOX's own refresh settings and KOReader's are fighting. In KOReader's BOOX optimisation panel, set the refresh mode to HD or Regal and turn off BOOX's app-level full refresh, then set full refresh every N pages inside KOReader."
  - q: "Can I use the page-turn buttons with KOReader on a BOOX?"
    a: "Yes. In KOReader's menu under Taps and gestures, then Physical buttons, map the page-turn buttons (or the Palma 2's volume keys) to next and previous page."
---

**The short answer:** on a BOOX, install KOReader from **F-Droid** or the APK on
KOReader's GitHub releases page (it is not on the Google Play Store), grant it
full file access, then set its BOOX refresh mode to **HD or Regal** and let
KOReader handle full refreshes itself. No jailbreak is involved — BOOX readers run
Android, so KOReader is just an app.

The two things that decide whether KOReader looks good on a BOOX are file access,
so it can find your books, and refresh: BOOX has its own per-app refresh system,
and it should step aside for KOReader's. Get those right and KOReader on a BOOX is
one of the cleanest reading setups there is.

## Step by step

1. **Install KOReader.** Either install the F-Droid app store and get KOReader
   from it, or download the **koreader-android-arm** APK from the KOReader
   releases page on GitHub in the device's browser and open it. Allow "install
   unknown apps" for the browser or F-Droid when Android asks. Do not mix the two
   sources later: an F-Droid copy and a GitHub copy are signed differently, so one
   will not update the other.
2. **Open KOReader and grant file access.** On first run it asks for permission
   to access storage. Grant it, and if Android shows an "all files access" toggle
   for KOReader, turn that on too. Without it, KOReader cannot see books outside
   its own folder.
3. **Point KOReader at your books.** Open the file browser (top-left menu) and
   go to where your books are — often "Books" or "Download" in internal storage,
   or a microSD card on models that have one. Long-press the folder and choose
   **Set as home directory** so KOReader opens there.
4. **Set KOReader's BOOX refresh mode.** Leave KOReader, open its BOOX
   optimisation panel from the Apps screen, and set the refresh mode to **HD or
   Regal**. Turn off any BOOX "app-level full refresh" setting — KOReader manages
   its own refresh, and the two fighting each other causes flicker.
5. **Set KOReader's own refresh.** Back in KOReader, open the top menu, then the
   gear, then **Screen**, and set **full refresh every N pages** to your taste:
   every 1 page is cleanest, every 6 is a good compromise. This is the setting to
   use, not BOOX's.
6. **Set up page turns.** In KOReader's menu, **Taps and gestures** controls the
   tap zones and swipes, and **Physical buttons** maps any hardware buttons. See
   the notes for your model below.

## Notes for each BOOX

- **[Go 6](/devices/boox/boox-go-6/):** no physical page-turn buttons, so tap
  zones and edge swipes are your only page-turn control. Take a minute in **Taps
  and gestures** to set them the way you like. Has a microSD slot.
- **[Go Color 7](/devices/boox/boox-go-color-7/):** map its two page-turn buttons
  to next and previous page under **Physical buttons**, and set long-press actions
  if you want them. Has a microSD slot.
- **[Page](/devices/boox/boox-page/):** map the two grip buttons to next and
  previous page under **Physical buttons**, and choose long-press actions such as
  toggling the front light or a full refresh, so page turns work the way they do
  in the stock reader.
- **[Palma 2](/devices/boox/boox-palma-2/):** map the volume keys to next and
  previous page under **Physical buttons**. Because it is a one-handed device,
  check the tap zones and edge swipes are reachable with your thumb. Has a microSD
  slot.
- **[Note Air 4 C](/devices/boox/boox-note-air-4-c/):** in KOReader's BOOX
  optimisation panel, also set it to **black-and-white** — colour adds nothing to
  plain text and softens it. Switch back to colour for comics.

## Next steps

Each BOOX's KOReader section explains why you might use KOReader there and what
else to set. For getting the most out of it on any device, see
[KOReader gestures](/guides/koreader-gestures/),
[the best KOReader fonts](/guides/best-koreader-fonts/) and
[KOReader PDF settings](/guides/koreader-pdf-settings/). On a BOOX, the device's
"Make Android apps look right" guide covers refresh modes for other apps too.
