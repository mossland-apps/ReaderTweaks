---
title: "Custom templates on a reMarkable"
summary: "Use the built-in template set, and how to add your own template images over SSH — with no developer mode on the reMarkable 2, and developer mode (which erases the tablet) on the Paper Pro, Paper Pro Move and Paper Pure."
category: remarkable
deviceSection: customization
order: 1
lastUpdated: 2026-12-24
relatedDevices:
  - remarkable-2
  - remarkable-paper-pro
  - remarkable-paper-pro-move
  - remarkable-paper-pure
faq:
  - q: "Can I add my own templates to a reMarkable?"
    a: "Yes, but it is an advanced job: copying image files over SSH and editing the templates.json list. A reMarkable software update can undo it. For a single layout, sending it as a PDF and writing on that is far simpler."
  - q: "Do I need developer mode for custom templates?"
    a: "Not on the reMarkable 2, which has SSH built in. On the Paper Pro, Paper Pro Move and Paper Pure, SSH needs developer mode, and reMarkable says turning it on performs a factory reset."
  - q: "Should I use Toltec to manage templates?"
    a: "No. Toltec only supports reMarkable software up to 3.3 and can leave a newer tablet stuck at start-up. Look for a template mod that supports your software version, for example in the reManager mod manager's catalogue."
---

**The short answer:** try the built-in templates first — the set is large and each
page can use a different one. Adding your own means copying an image file to the
tablet over SSH and adding it to a list called `templates.json`. The reMarkable 2
has SSH built in; the Paper Pro, Paper Pro Move and Paper Pure need developer mode,
which erases the tablet. A software update can undo your changes. If you only need
one layout, send it in as a PDF and write on that instead.

## Use the built-in templates first

Open a notebook, open the page menu, and choose **Template**. The built-in set
includes lined paper at several spacings, dotted, grid, checklists, planners, music
and storyboard pages, and more. Each page can use a different template.

## What a custom template is

A custom template is a full-screen background image the tablet draws behind your
writing. reMarkable stores templates as PNG files (optionally with an SVG), listed
in a `templates.json` file. Adding one means placing the files and editing that
list over SSH.

**Back up `templates.json` before you change it.** A malformed edit can break the
template list or the interface. Keep the tablet synced so your notebooks are safe.

## Step by step

1. **Get SSH access.** On the reMarkable 2, SSH is built in. On the Paper Pro, Paper
   Pro Move and Paper Pure, turn on developer mode first: **Settings**, then
   **General**, then **Paper Tablet**, then **Software**, then **Advanced**, then
   **Developer Mode**. reMarkable says this performs a factory reset, so sync and
   export first, and it adds a permanent start-up warning.
2. **Find the password.** The SSH password is shown in the tablet's settings under
   Help, then About, then Copyrights and licenses (the exact path varies by software
   version). Connect the USB cable and run `ssh root@10.11.99.1`.
3. **Make the image.** A PNG at your screen's resolution (see the model notes), with
   light-grey lines on white.
4. **Copy it to the tablet.** From your computer, run
   `scp yourtemplate.png root@10.11.99.1:/usr/share/remarkable/templates/`. Add a
   matching SVG to the same folder if you have one.
5. **Register it.** Edit `/usr/share/remarkable/templates/templates.json` and add an
   entry — a name, the filename without extension, an icon code and the categories
   it should appear under. Copy an existing entry's structure exactly.
6. **Restart and test.** Restart the tablet (or its `xochitl` interface process) so
   it re-reads the list, then look for your template in the picker.
7. **Expect to re-apply after updates.** A reMarkable update can replace
   `templates.json` and remove your files. Keep copies and a note of your edits. For
   automation, look for a template mod that supports your software version — for
   example in the reManager mod manager's catalogue. Avoid older Toltec-based tools:
   Toltec only supports reMarkable software up to 3.3 and can leave a newer tablet
   stuck at start-up.

## Notes for each model

- **[reMarkable 2](/devices/remarkable/remarkable-2/customization/)** — SSH is built
  in, so no developer mode and nothing is erased. The password is under Settings,
  then Help, then Copyrights and licenses (under About on some software versions).
  Make templates at **1404 x 1872** pixels.
- **[reMarkable Paper Pro](/devices/remarkable/remarkable-paper-pro/customization/)**,
  **[Paper Pro Move](/devices/remarkable/remarkable-paper-pro-move/customization/)**
  and **[Paper Pure](/devices/remarkable/remarkable-paper-pure/customization/)** —
  developer mode is required and erases the tablet. On this family the system
  partition is read-only and changes there do not survive reMarkable updates, so
  copying files straight into the templates folder may fail or be undone — a
  community mod manager that handles this for your software version is the easier
  route.
- **[reMarkable Paper Pro](/devices/remarkable/remarkable-paper-pro/customization/)**
  — make templates at **1620 x 2160** pixels (portrait).
- **[reMarkable Paper Pro Move](/devices/remarkable/remarkable-paper-pro-move/customization/)**
  — on the 7.3-inch screen, wider-spaced lined and dotted templates and simpler
  planners work best. Make templates at **954 x 1696** pixels (portrait). A layout
  designed for a 10-inch tablet looks too fine; draw lines a little heavier and
  further apart.
- **[reMarkable Paper Pure](/devices/remarkable/remarkable-paper-pure/customization/)**
  — make templates at **1404 x 1872** pixels, the same screen size as the
  reMarkable 2.
