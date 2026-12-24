---
title: "KOReader won't launch on a Kobo"
summary: "The KOReader icon does nothing, never appeared, or the app opens and closes straight away. Almost always this is the wrong package or where the installer files were copied. Fixes for the Libra Colour, Clara Colour / BW and Sage."
category: kobo
deviceSection: troubleshooting
order: 2
lastUpdated: 2026-12-24
relatedDevices:
  - libra-colour
  - clara-bw
  - sage
faq:
  - q: "Which KOReader package does my Kobo need?"
    a: "The Libra Colour, Clara Colour and Clara BW need the package with \"kobov5\" in the file name. The Sage uses the standard \"koreader-kobo\" package."
  - q: "Will reinstalling KOReader delete my highlights?"
    a: "No. KOReader keeps bookmarks, highlights and settings in .adds/koreader/settings, and copying the package over the top leaves them alone."
  - q: "KOReader broke after my Kobo took the 6.0 beta. Should I roll back?"
    a: "Not without backing up first. Kobo says rolling back from 6.0 deletes sideloaded books, annotations, highlights and reading stats stored on the device. Try the newest KOReader release first."
---

**The short answer:** on a Libra Colour or Clara, check you used the KOReader
package with **"kobov5"** in its name — the plain Kobo package will not run on
those. On any Kobo, check the installer's files went to the **top level** of the
drive, not into a folder named after the zip. If it worked before and stopped
after a Kobo update, reinstall KOReader over the top of itself.

## What you might be seeing

- Tapping the KOReader tile does nothing.
- The KOReader tile never appeared after installing.
- KOReader shows a black or white screen for a few seconds, then drops back to the
  Kobo home screen.
- The Kobo restarts when you tap KOReader.

Before you start: note your firmware version (**Settings**, then **Device
information**) and have the USB-C cable and computer you installed with nearby.
None of the fixes below touch your books, your highlights or your Kobo settings.

## Fix 1: use the right package, and put the files at the drive root

1. **Check the package.** On the KOReader releases page, the 2024 Kobos (Libra
   Colour, Clara Colour, Clara BW) need the file with "kobov5" in the name, such
   as `koreader-kobov5-v2026.07.1.zip`. The Sage uses the standard `koreader-kobo`
   package. If you used the wrong one, download the right one.
2. Connect the Kobo and open the KOBOeReader drive on your computer.
3. Turn on "show hidden files" so you can see folders whose names start with a dot.
   On Windows, use **View**, then **Hidden items**. On macOS, press
   Command-Shift-period.
4. Look for a folder named after the zip (something like
   `koreader-kobov5-v2026.07.1`) in the drive root. If it is there, open it, select
   everything inside, and move it up into the drive root, so that `.adds` and
   `.kobo` sit directly in the drive.
5. Confirm the drive root now has a `.adds` folder with a `koreader` folder inside
   it, and a `.kobo` folder containing a file called `KoboRoot.tgz`.
6. Eject the drive safely, unplug, and wait for the Kobo to process the update.

If `KoboRoot.tgz` is missing from `.kobo`, the download was incomplete. Download
the package again in full and recopy it.

## Fix 2: reinstall KOReader over the top of itself

An install can finish with one damaged file, usually from an interrupted copy or
an eject that was cut short. Copying the package again repairs it.

1. Download the current KOReader package for your Kobo again, letting it finish.
2. Connect the Kobo and copy the contents of the zip to the top level of the drive,
   choosing to merge folders and replace files when asked.
3. Eject safely, unplug, and let the Kobo install.
4. Restart the Kobo once afterwards.

Your KOReader bookmarks, highlights and settings live in `.adds/koreader/settings`
and are not affected.

## Fix 3: rule out a firmware change or a stuck launcher

1. Check the firmware version under **Settings**, then **Device information**. If
   it changed in the last few days, that is the likely cause.
2. Reinstall the KOReader package as in Fix 2. The package includes a current
   launcher, and reinstalling re-registers it with the new firmware.
3. If the Kobo still restarts when you tap the tile, restart it normally first,
   then try again.
4. If an error message appears, note its exact wording. A message about "no such
   file" points back to Fix 1; one that names a specific `.lua` file points to
   Fix 2.

## Fix 4: if your Kobo is on the 6.0 beta

Kobo's optional 6.0 beta is a major change to the device's software. KOReader runs
on it, but users have reported problems, including the battery showing 0% and the
device never going to sleep.

1. Check the version under **Settings**, then **Device information**. If it starts
   with 6, this applies.
2. Install the newest KOReader release (the "kobov5" package) in case a fix has
   landed.
3. Do not roll back to the older software without reading Kobo's warning first:
   Kobo says rolling back from 6.0 deletes sideloaded books, annotations,
   highlights and reading stats stored on the device. Back those up first.
4. Otherwise, use the stock Kobo reader until a KOReader release fixes it, and
   check KOReader's GitHub page for progress.

If your Kobo is still on 4.x software, you can avoid this by tapping **Skip** when
the beta is offered.

## Removing KOReader

KOReader lives in the `.adds/koreader` folder plus a couple of launcher files. To
remove it: connect the Kobo, delete the `.adds/koreader` folder and the
`koreader.png` file from the drive root, then eject. To also remove the launcher,
use the KFMon uninstall package from the KOReader site, or do a factory reset from
Settings (which also erases downloaded books, so back them up first). Removing
KOReader never changes the stock Kobo reader.

## Notes for each model

- **[Kobo Libra Colour](/devices/kobo/libra-colour/troubleshooting/)** — needs the
  **"kobov5"** package; the wrong package is one of the two most common causes. It
  is offered Kobo's 6.0 beta, so Fix 4 can apply.
- **[Kobo Clara Colour / BW](/devices/kobo/clara-bw/troubleshooting/)** — both
  Claras need the **"kobov5"** package. Both are offered the 6.0 beta, so Fix 4 can
  apply.
- **[Kobo Sage](/devices/kobo/sage/troubleshooting/)** — uses the standard
  **"koreader-kobo"** package, so the usual cause is files copied into a folder
  instead of the drive root (Fix 1, steps 2 to 6). The 6.0 beta is not offered to
  the Sage, so Fix 4 does not apply.
