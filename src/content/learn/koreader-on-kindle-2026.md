---
title: "Installing KOReader on a Kindle in 2026: the KPM method"
summary: "The Kindle route changed in 2026. Jailbreaks now run in the Kindle's own browser, and KOReader installs through Kindle Package Manager (KPM) instead of KUAL. Here is the current shape of it."
category: koreader
deviceSection: koreader
lastUpdated: 2026-12-24
order: 11
relatedDevices:
  - paperwhite
  - kindle-basic
  - colorsoft
  - scribe
faq:
  - q: "Which Kindles can be jailbroken in 2026?"
    a: "The Véra jailbreak (August 2026) covers firmware 5.17.1 to 5.19.6 on the 2022 and 2024 basic Kindles, the Paperwhite 5 and 6, the earlier Colorsoft models (from 5.18.1) and the 2022 and 2024 Kindle Scribes."
  - q: "Can the October 2026 Kindles be jailbroken?"
    a: "At the time of writing we have not found a public jailbreak that names the redesigned 2026 basic Kindle, Paperwhite or Colorsoft."
  - q: "Is there a jailbreak for Kindle firmware 5.20?"
    a: "At the time of writing we have not found a public jailbreak confirmed for the 5.20 series, which Amazon released in late 2026 for Kindles from 2024 onward."
  - q: "What is KPM on a Kindle?"
    a: "Kindle Package Manager, a package tool bundled with current jailbreaks. On a jailbroken Kindle you install KOReader by typing \";kpm update\" and then \";kpm install koreader\" into the search bar."
  - q: "Do I still need KUAL to install KOReader?"
    a: "Not on current Kindles. KUAL and manual file copying are deprecated for this from firmware 5.19.4 onward, and survive only for old non-touch models."
  - q: "Will a Kindle update remove KOReader?"
    a: "Yes. An update removes the jailbreak, KPM and the KOReader launcher. Block over-the-air updates as part of the jailbreak, and keep the Kindle in Airplane Mode between deliberate syncs."
---

**The short answer:** on a current Kindle you jailbreak it from its own web
browser — the Véra jailbreak covers firmware 5.17.1 to 5.19.6 on most 2022 and
2024 Kindles — and then install KOReader by typing two Kindle Package Manager
(KPM) commands into the search bar. No computer is needed.

If an older guide tells you to jailbreak from a computer, copy a KOReader zip to
the drive and run **MRPI** from **KUAL**, it is out of date for any current
Kindle. That method now survives only on a handful of old models.

## What changed

- **The jailbreak runs on the Kindle itself, in its own web browser.** You put
  the device on Wi-Fi, open the built-in browser, load a page hosted by the
  Kindle Modding project, and let it work. No computer, no cable, no drivers.
- **KOReader installs through KPM — Kindle Package Manager.** Modern jailbreaks
  bundle it. You type a short command into the Kindle's search bar and KPM
  downloads and installs KOReader for you.
- **KUAL and manual file-copying are deprecated** for this purpose from firmware
  **5.19.4** onward. They survive only for old non-touch models (Kindle 2, 3
  Keyboard, 4 Non-Touch).
- **The community hub moved.** The maintained instructions now live at
  **kindlemodding.org** (and its Discord), not the MobileRead forums.

## The shape of the process

Every step below has a firmware-specific detail that changes over time, which is
why the live instructions are the thing to follow, not this page. But the shape
is stable:

1. **Check your firmware version.** On the Kindle: Settings, then Device Options
   (or Menu), then Device Info. Write the number down — every later choice
   depends on it.
2. **Stop the Kindle updating itself.** Turn on Airplane Mode now. A firmware
   update is the single most common way a working jailbreak breaks.
3. **Pick and run the jailbreak.** The Kindle Modding wizard tells you which
   method matches your model and firmware. The newest is **Véra** (released
   August 2026), which covers firmware from 5.17.1 up to **5.19.6** on the 2022
   and 2024 basic Kindles, the Paperwhite 5 and 6, the 2024 Kindle Colorsoft
   (from 5.18.1) and the 2022 and 2024 Kindle Scribes. Older methods such as
   **NoseBleed**, **WinterBreak** and **AdBreak** cover older models and lower
   firmware. You run whichever one applies from the Kindle's browser.
4. **Finish the post-jailbreak steps.** These install the launcher, block
   over-the-air updates properly, and remove the temporary files the jailbreak
   used. Do all of them — a jailbreak that has not had OTA updates blocked is
   living on borrowed time.
5. **Install KOReader with KPM.** Re-enable Wi-Fi, then in the Kindle's search
   bar type `;kpm update` and press go, then `;kpm install koreader`. Wait a
   minute. A new launcher — a "scriptlet" — appears on the home screen.
6. **Launch it.** Tap the scriptlet, or type `;kpm launch koreader` in the
   search bar. The first start takes 15 to 30 seconds. To leave KOReader, use its
   top menu and choose exit, which returns you to the normal Kindle interface.
7. **Update KOReader later** by running `;kpm update` then `;kpm install koreader`
   again. KPM handles the download.
8. **Optional: make KOReader the reader you land in.** KOReader can start
   automatically instead of the Kindle reader, set in KOReader's own settings or
   through a KPM option. Leave it off at first, so the normal interface is easy to
   get back to while you learn KOReader.

With over-the-air updates blocked you can leave Wi-Fi on, but many people still
keep the Kindle in Airplane Mode except for deliberate syncs, as a second layer of
protection against an update slipping through.

## What can still go wrong

- **Firmware 5.20 is the open question.** Véra tops out at 5.19.6. In late
  2026 Amazon released firmware **5.20.2** for every Kindle from 2024 onward. At
  the time of writing we have not found a public jailbreak confirmed for the 5.20
  series. If your Kindle has already updated to it, wait for a new method — check
  the wizard again in a month or two — or read Amazon purchases and sideloaded
  EPUB in the stock reader.
- **The October 2026 Kindles are not confirmed as jailbreakable.** The
  redesigned basic Kindle, Paperwhite and Colorsoft arrived after Véra was
  released, and we have not found a public method that names them. If you are
  buying a Kindle specifically to run KOReader, a 2024 model (still widely sold)
  on firmware 5.19.6 or lower is the safer bet — and only if the unit has not
  already updated itself.
- **The newest Scribes are not covered.** When Véra launched, the 11-inch 2025
  Kindle Scribe models, including the Scribe Colorsoft, were the only current
  Kindles no jailbreak supported. Check the wizard for any change.
- **A firmware update undoes everything.** If the Kindle updates itself, the
  jailbreak, KPM and the KOReader launcher all stop working, even though the
  files may still be on the device. Recovery means re-jailbreaking for the new
  firmware, if a method exists. Airplane Mode plus the OTA-block step is what
  prevents this.
- **KPM is still labelled experimental.** It works well for most people, but if
  `;kpm install koreader` fails, the Kindle Modding Discord is where
  device-specific problems get sorted.
- **Old non-touch Kindles still use the old way.** Kindle 2, 3 and 4 Non-Touch
  cannot use KPM. Those follow the legacy KUAL and manual-copy method, and some
  KOReader features are missing on hardware that old.

## Notes for each model

- **[Kindle Paperwhite](/devices/kindle/paperwhite/koreader/)** — the Paperwhite 5
  and 6 are covered by Véra on firmware 5.17.1 to 5.19.6. Check your firmware under
  Settings, then Device Options, then Device Info. The redesigned 2026 Paperwhite is
  not confirmed as jailbreakable.
- **[Basic Kindle](/devices/kindle/kindle-basic/koreader/)** — the 2022 and 2024
  basic Kindles are covered by Véra on firmware 5.17.1 to 5.19.6. The redesigned
  2026 basic Kindle is not confirmed. On the entry model a replacement is cheap, but
  redoing the setup after an unwanted update is still an afternoon, so the update
  block matters just as much.
- **[Kindle Colorsoft](/devices/kindle/colorsoft/koreader/)** — only the earlier
  (2024 and 2025) Colorsoft models, and only on firmware **5.18.1** to 5.19.6, can be
  jailbroken today; the 2026 Colorsoft is not confirmed. KOReader's colour support
  on this screen is still rough: ghosting or odd colours in colour pictures are
  KOReader, not a fault. Update KOReader with KPM from time to time, since colour
  fixes arrive in updates.
- **[Kindle Scribe](/devices/kindle/scribe/koreader/)** — the 2022 and 2024 Scribes
  are covered by Véra, but not the 11-inch 2025 models. Even where it works,
  KOReader has no pen support, so it is a poor fit for a Scribe.

## Where the real instructions are

The exact jailbreak file, the exact post-jailbreak checklist and the exact KPM
behaviour all change with firmware and with each new method. Follow the current
walkthrough at [kindlemodding.org](https://kindlemodding.org/) — start with its
jailbreak wizard, which asks for your model and firmware and points you at the
right method. This page exists to tell you the shape has changed, so you do not
waste an afternoon on a 2024 guide.

Our device pages —
[Kindle Paperwhite](/devices/kindle/paperwhite/koreader/),
[basic Kindle](/devices/kindle/kindle-basic/koreader/) and
[Kindle Colorsoft](/devices/kindle/colorsoft/koreader/) — cover what KOReader is
worth on each model and the risks specific to it. On a
[Kindle Scribe](/devices/kindle/scribe/koreader/), KOReader is a poor fit even
where a jailbreak exists, because it has no pen support.
