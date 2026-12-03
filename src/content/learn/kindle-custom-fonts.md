---
title: "How to add your own fonts to a Kindle (no jailbreak needed)"
summary: "Copy TrueType or OpenType font files into the Kindle's fonts folder, restart, and pick them from the reading menu. Works the same on the Paperwhite, basic Kindle, Colorsoft and Scribe — here are the steps and the few things that trip people up."
category: software
lastUpdated: 2026-12-02
order: 4
relatedDevices:
  - paperwhite
  - kindle-basic
  - colorsoft
  - scribe
faq:
  - q: "Can you add custom fonts to a Kindle?"
    a: "Yes, without a jailbreak. Copy .ttf or .otf files into the fonts folder at the top level of the Kindle drive, restart the Kindle, and choose them in the reading menu under Aa, then Font."
  - q: "Where is the fonts folder on a Kindle?"
    a: "At the top level of the Kindle drive, next to the documents folder, named \"fonts\" in lower case. If it is missing, create it there — not inside documents."
  - q: "Why don't my fonts show up on my Kindle?"
    a: "Usually because the Kindle has not been restarted — it only rebuilds the font list on a restart. Also check the files are .ttf or .otf and that the fonts folder is at the top level of the drive."
  - q: "Do custom fonts work in PDFs on a Kindle?"
    a: "No. Custom fonts apply to books in Amazon's formats, including EPUBs sent with Send to Kindle. PDFs, and handwritten notebooks on the Scribe, keep their own appearance."
  - q: "Do I need to rename font files for a Kindle?"
    a: "No. The Kindle groups a font family by the name inside the file, not the file name. Copy all four styles (regular, bold, italic, bold italic) so bold and italic text display correctly."
---

**The short answer:** connect the Kindle to a computer, copy `.ttf` or `.otf`
font files into the **fonts** folder at the top of the Kindle drive, eject,
**restart the Kindle**, then open a book and choose your font under **Aa**, then
**Font**. No jailbreak is needed, and it works the same on every current Kindle.

## What you need

- Your Kindle and a USB-C data cable (some cables only charge).
- A computer.
- Font files ending in **.ttf** or **.otf**. A family usually comes as four
  files — regular, bold, italic and bold italic. Copy all four so books that use
  bold and italic display correctly.

You do not need to rename anything: the Kindle groups a family by the name
stored inside the font file, not the file name.

## Step by step

1. **Connect the Kindle** to your computer with the cable. It appears as a drive.
2. **Open the "fonts" folder** at the top level of the Kindle drive, next to
   "documents". If it is missing, create it, spelled exactly "fonts" in lower
   case. Put it at the top level, not inside "documents" or any other folder.
3. **Copy your font files** into it. Sub-folders inside "fonts" are fine; the
   Kindle looks inside them.
4. **Eject the Kindle safely** and unplug it.
5. **Restart the Kindle**: Settings, then Device Options, then Restart. The font
   list is only rebuilt on a restart, so this step is not optional.
6. **Choose the font while reading**: open a book, tap the top of the screen,
   open the font settings (**Aa**), then the **Font** tab. Your fonts appear below
   Amazon's built-in ones.

## What custom fonts do and do not change

- **They apply to books in Amazon's formats**, which includes EPUB files you
  sent with [Send to Kindle](/guides/send-to-kindle/), since those are converted
  on delivery.
- **They do not change PDFs.** A PDF's text is fixed by the document.
- **On the Kindle Scribe**, they do not change your handwritten notebooks either.
- **On the Kindle Colorsoft**, text is still shown at the full 300 ppi, so fonts
  look as crisp as on the black-and-white Paperwhite.

## If a font does not appear

1. Restart the Kindle again — a skipped restart is the usual cause.
2. Check the files end in .ttf or .otf, not .woff or a zip archive.
3. Check the folder is called "fonts" and sits at the top level of the drive.
4. If bold or italic look wrong, make sure all four styles of the family were
   copied.

## Want more control?

Beyond fonts, a Kindle's reading menu lets you set size, boldness, line spacing,
margins and alignment. For full typography control, the alternative is
[KOReader](/guides/what-is-koreader/), which on a Kindle means
[jailbreaking](/guides/koreader-on-kindle-2026/). See also
[the best fonts for KOReader](/guides/best-koreader-fonts/) for free typefaces
worth trying on any reader.
