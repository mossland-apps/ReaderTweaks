---
title: "How to install KOReader on a reMarkable"
summary: "Install KOReader with reManager, the free desktop mod manager KOReader's developers now recommend. No developer mode on the reMarkable 2; developer mode (which erases the tablet) on the Paper Pro, Paper Pro Move and Paper Pure. Plus restarts, updates and removal."
category: remarkable
deviceSection: koreader
order: 2
lastUpdated: 2026-12-24
relatedDevices:
  - remarkable-2
  - remarkable-paper-pro
  - remarkable-paper-pro-move
  - remarkable-paper-pure
faq:
  - q: "What is the current way to install KOReader on a reMarkable?"
    a: "reManager, a free, open-source desktop mod manager for every reMarkable model, which KOReader's own instructions recommend. It installs KOReader and the pieces it needs over SSH."
  - q: "Does installing KOReader erase my reMarkable?"
    a: "Not on the reMarkable 2, which has SSH built in. On the Paper Pro, Paper Pro Move and Paper Pure, reManager needs developer mode, and reMarkable says turning developer mode on performs a factory reset."
  - q: "Can I still use Toltec?"
    a: "No. Toltec only supports reMarkable software up to 3.3 and does not support the Paper Pro family. Installing it on newer software can leave the tablet stuck at start-up, and KOReader's developers describe the Toltec route as outdated."
  - q: "Why did KOReader disappear after a restart?"
    a: "It did not — mods no longer start by themselves after a restart. Start them again from reManager, or with a triple-press of the power button if you installed the tripletap mod."
---

**The short answer:** install **reManager** on your computer, connect it to the
tablet over SSH, and install KOReader from its Mods tab. On the **reMarkable 2** SSH
is built in, so nothing is erased. On the **Paper Pro, Paper Pro Move and Paper
Pure**, SSH needs developer mode, which reMarkable says performs a factory reset —
back up first. After every restart, start mods again; after every reMarkable
update, let reManager walk you through recovery.

Older guides, including an earlier version of ours, tell you to use **Toltec**.
Toltec only supports reMarkable software up to 3.3 and does not support the Paper
Pro family; installing it on newer software can leave the tablet stuck at start-up.

The tools change often. If a step here no longer matches what you see, follow
[KOReader's reMarkable instructions](https://github.com/koreader/koreader/wiki/Installation-on-ReMarkable),
which also cover a manual install for people comfortable with the command line.

## Step by step

1. **Check your reMarkable software version.** reManager's guide says that if your
   tablet runs software older than 3.11.2.5 you should update to 3.11.2.5 first, and
   it does not support reMarkable beta releases. The launcher KOReader uses on
   current software needs 3.20 or later. Check the version in Settings.
2. **Back up.** Make sure everything has synced to your reMarkable account, and
   export any notebook you cannot lose as a PDF.
3. **Get SSH access.** On the reMarkable 2 it is built in — skip to step 4. On the
   Paper Pro family, turn on developer mode: **Settings**, then **General**, then
   **Paper Tablet**, then **Software**, then **Advanced**, then **Developer Mode**.
   reMarkable says this performs a factory reset, so everything on the tablet is
   erased; afterwards it shows a warning on every start-up, and turning developer
   mode off later needs reMarkable's recovery application.
4. **Find the SSH password.** It is in the tablet's settings under Help, then
   About, then Copyrights and licenses (the exact path varies by model and software
   version). It shows the username (root), the password and the IP address. Over a
   USB cable the address is `10.11.99.1`.
5. **Install reManager on your computer.** It is free and open source. Get it from
   the Mac App Store, the Microsoft Store or Flathub on Linux, or from its GitHub
   page (rmitchellscott/reManager).
6. **Connect reManager to the tablet.** Connect the USB cable (or use Wi-Fi), and
   enter the IP address and SSH password. The first time, reManager offers to set
   up Vellum, the package system it uses to install mods. Accept.
7. **Turn off automatic reMarkable updates.** reManager's guide recommends this
   while you use mods, so an update does not break them unexpectedly. reManager has
   a switch for it.
8. **Install KOReader.** In reManager, open the **Mods** tab, find KOReader under
   **Discover**, press the plus button (or **Add**), then press **Apply** on the
   changes bar.
9. **Start mods and open KOReader.** Mods do not start on their own. Start them
   from reManager's **System** tab, or install the "tripletap" mod so a triple-press
   of the power button starts them. Then open KOReader from the AppLoad button in
   the sidebar of the reMarkable's main screen. Put your ebooks in a folder
   KOReader can see, and set it as KOReader's home folder.

## After a restart or an update

- **After every restart,** the tablet returns to the plain reMarkable software. Your
  KOReader install is still there; start mods again with a triple-press (with
  tripletap) or from reManager. Do not try to make the mod framework start
  automatically at boot — its developer warns this can leave the tablet in a
  restart loop.
- **After a reMarkable software update,** open reManager. Its status screen walks
  you through recovery in numbered steps, including checking which mods work with
  the new version.

## Removing it

In reManager, open **Installed** and press the bin icon next to KOReader. To remove
everything, use **System**, then **Advanced**, then **Uninstall**, which removes
Vellum and, by default, your installed mods. On the Paper Pro family, turning
developer mode off is done with reMarkable's recovery application.

## Notes for each model

- **[reMarkable 2](/devices/remarkable/remarkable-2/koreader/)** — no developer mode
  is needed and nothing is erased; SSH is built in. The password is under Settings,
  then Help, then Copyrights and licenses (under About, or General, then Help, on
  some software versions).
- **[reMarkable Paper Pro](/devices/remarkable/remarkable-paper-pro/koreader/)** —
  developer mode is required, which erases the tablet and adds a permanent start-up
  warning. On the Paper Pro, KOReader is the difference between a weak ebook reader
  and a good one.
- **[reMarkable Paper Pro Move](/devices/remarkable/remarkable-paper-pro-move/koreader/)**
  — the same as the Paper Pro: developer mode first, with the same reset.
- **[reMarkable Paper Pure](/devices/remarkable/remarkable-paper-pure/koreader/)** —
  the same as the Paper Pro: developer mode first, with the same reset.
