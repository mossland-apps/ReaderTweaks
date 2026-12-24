---
title: "Add your own fonts to a BOOX e-reader"
summary: "Copy TrueType or OpenType fonts into the BOOX fonts folder so the built-in NeoReader app can use them, how third-party reading apps handle fonts, and notes for the Go 6, Go Color 7, Page, Palma 2 and Note Air 4 C."
category: boox
deviceSection: customization
order: 1
lastUpdated: 2026-12-24
relatedDevices:
  - boox-go-6
  - boox-go-color-7
  - boox-page
  - boox-palma-2
  - boox-note-air-4-c
faq:
  - q: "Where do I put fonts on a BOOX?"
    a: "In a folder called \"fonts\" at the top level of the device's internal storage. Create it if it is not there. NeoReader, BOOX's built-in reading app, picks fonts up from that folder."
  - q: "Why does my new font not show up in KOReader or Moon+ Reader?"
    a: "Third-party reading apps keep their own font lists. A font in the BOOX fonts folder is for NeoReader; add it to the other app as well, for example KOReader's koreader/fonts folder."
  - q: "Can I change the font used in BOOX menus?"
    a: "On some models. BOOX's help centre says you can choose a system font under Settings, then System Display, then System Font, and import one from there, but notes that importing fonts is only available on some models."
---

**The short answer:** copy your `.ttf` or `.otf` font files into a folder called
**fonts** at the top level of the BOOX's internal storage, fully close and reopen
NeoReader (BOOX's built-in reading app), and pick the font while reading. Other
reading apps, including KOReader, keep their own font lists, so add the font there
too. The steps are the same on every current BOOX e-reader; the notes at the end
cover the differences between models.

## Step by step

1. **Gather the font files.** You need files ending in `.ttf` or `.otf`. Copy the
   whole family — regular, bold, italic and bold-italic — so bold and italic text
   in books displays properly.
2. **Copy them to the fonts folder.** Connect the BOOX to your computer by USB-C
   and choose file transfer on the device. Open its internal storage and look for
   a folder called **fonts** at the top level. If it is not there, create it. Copy
   your font files into it.
3. **Restart NeoReader.** Fully close NeoReader from the recent-apps view and open
   it again, so it re-scans the folder.
4. **Choose the font while reading.** Open a book, tap the middle of the page for
   the menu, and open the **Style** settings. BOOX's help centre says you can change
   the font there, and under **More Settings** set separate fonts for titles, body
   text and supplementary text. Your fonts appear alongside the built-in ones.
5. **Add the font to other reading apps separately.** KOReader, Moon+ Reader,
   ReadEra and similar apps each have their own font folder or import option. In
   KOReader, put fonts in the `koreader/fonts` folder and choose them from the
   reading menu — see [the best fonts for KOReader, and how to add your
   own](/guides/best-koreader-fonts/).

If a font still does not appear, check the file really ends in `.ttf` or `.otf`
and is not still inside a `.zip` file.

## The system font is a different setting

The steps above change the font in your books. The font used in BOOX's own menus
is a separate setting: BOOX's help centre places it under **Settings**, then
**System Display**, then **System Font**, with an **Import Font** option. BOOX notes
that importing fonts is only available on some models.

## Notes for each model

- **[BOOX Go 6](/devices/boox/boox-go-6/customization/)** — a 6-inch screen fits
  fewer words per line, so a slightly narrower typeface can make a real
  difference to how much text you see.
- **[BOOX Palma 2](/devices/boox/boox-palma-2/customization/)** — the same applies
  to its narrow 6.13-inch phone-shaped screen; a compact typeface with generous
  line spacing reads best.
- **[BOOX Go Color 7](/devices/boox/boox-go-color-7/customization/)** — it has a
  microSD slot, but put fonts in the **fonts** folder in internal storage, which is
  where NeoReader looks.
- **[BOOX Page](/devices/boox/boox-page/customization/)** — the Page runs an older
  Android version (11), so menu names in NeoReader may differ slightly from those
  above; the fonts folder works the same way.
- **[BOOX Note Air 4 C](/devices/boox/boox-note-air-4-c/customization/)** — on the
  10.3-inch screen you can afford a larger size and wider margins; the steps are
  identical.
