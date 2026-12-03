---
title: "How to send books to a Kindle with Calibre"
summary: "Calibre copies your EPUB books to any Kindle over USB, converting them to AZW3 automatically, or sends them wirelessly by email. The steps, the optional KFX plugin, and notes for the Paperwhite, basic Kindle, Colorsoft and Scribe."
category: software
lastUpdated: 2026-12-02
order: 3.5
relatedDevices:
  - paperwhite
  - kindle-basic
  - colorsoft
  - scribe
faq:
  - q: "Can I send EPUB books to a Kindle with Calibre?"
    a: "Yes. Calibre converts the EPUB to AZW3 automatically when it sends it to a Kindle over USB, because Kindles do not read EPUB files copied by cable. Your original EPUB stays in Calibre."
  - q: "Why doesn't my Kindle show up in Calibre?"
    a: "Most often the USB cable is charge-only. Try a known data cable, and choose to connect on the Kindle if it asks. After a few seconds Calibre shows a Device button in its toolbar."
  - q: "Should I use AZW3 or KFX for my Kindle?"
    a: "AZW3 is fine for most reading and needs nothing extra. KFX, Amazon's newer format, gives slightly better typography but needs the community KFX Output plugin and a helper from Amazon's Kindle Previewer."
  - q: "Can Calibre send books to a Kindle wirelessly?"
    a: "Yes, by email. Add your Kindle's @kindle.com address and a sending account under Preferences, then Sharing books by email, and add that sending address to Amazon's approved list."
  - q: "Should I convert PDFs before sending them to a Kindle?"
    a: "Usually not. Send PDFs as PDF; converting them for Kindle almost always makes them harder to read. This matters most on the large-screen Kindle Scribe."
---

**The short answer:** add your EPUB books to Calibre, connect the Kindle with a
USB data cable, select the books and click **Send to device**. Calibre converts
each EPUB to **AZW3** on the way, because Kindles do not read EPUB files copied by
cable. Wait for the Jobs counter to reach zero, eject, and the books appear in the
Kindle's Library.

The one Kindle-specific rule is format: send AZW3 (Calibre does this for you),
not EPUB. Everything else is the same as any reader — Calibre keeps the master
copy on your computer, and sending makes a converted copy on the Kindle. New to
Calibre? Start with [Calibre basics](/guides/calibre-basics/).

## What you need

- Your Kindle and a USB-C cable that carries data (some only charge).
- A computer with Calibre installed (free from calibre-ebook.com).
- Your EPUB files, and any PDFs.

## Step by step

1. **Install Calibre and add your books.** Open Calibre once, then drag your EPUB
   files into the window or use **Add books**. Calibre reads the title and author
   from each file; **Edit metadata** can fetch better covers and descriptions.
2. **Connect the Kindle.** Choose to connect if the Kindle asks. After a few
   seconds Calibre shows a **Device** button in its toolbar. If it does not
   appear, the cable is probably charge-only — try a known data cable.
3. **Let Calibre convert on send.** You do not need to convert anything by hand.
   When you send an EPUB to a Kindle, Calibre makes an AZW3 copy automatically and
   leaves your EPUB untouched in the library.
4. **Send the books.** Highlight them, then click **Send to device**, or
   right-click and choose **Send to device**, then **Send to main memory**. A
   **Jobs** counter in the bottom-right shows progress.
5. **Eject safely.** Wait for the Jobs counter to reach zero, then use your
   computer's eject or "safely remove" option before unplugging.
6. **Find the books.** On the Kindle, open the Library and look under **All** or
   **Downloaded**. Sideloaded books are tagged as personal documents. If one is
   missing, restart the Kindle: Settings, then Device Options, then Restart.

## Optional: the KFX format

KFX is Amazon's newer format, with slightly better typography and features such
as Page Flip. Calibre can produce it only with the community **KFX Output**
plugin: open Preferences, then Plugins, then **Get new plugins**, and install KFX
Output. It needs a small helper from Amazon's Kindle Previewer, which the plugin
prompts you to download. After that, Calibre sends KFX instead of AZW3. Skip this
unless you notice the difference.

## Optional: send wirelessly by email

In Calibre, open Preferences, then **Sharing books by email**. Add your Kindle's
"@kindle.com" address and the email account Calibre should send from. Then add
that sending address to your Amazon **Approved Personal Document E-mail List** —
otherwise Amazon silently drops the email. You can now right-click a book and
choose **Send to device by email**, with no cable. This goes through Amazon's
[Send to Kindle](/guides/send-to-kindle/) service, so the same rules apply.

## Notes for each Kindle

- **[Kindle Paperwhite](/devices/kindle/paperwhite/) and
  [basic Kindle](/devices/kindle/kindle-basic/):** work exactly as above. On the
  basic Kindle's 16 GB, keep an eye on space if you send large PDFs or
  image-heavy books.
- **[Kindle Colorsoft](/devices/kindle/colorsoft/):** colour pictures inside
  EPUB books stay in colour. Comics are the exception: when Calibre converts a CBZ
  or CBR comic it turns the pages grey by default. Before converting a comic, open
  **Convert books**, then **Comic input**, and tick **Disable conversion of images
  to grayscale**.
- **[Kindle Scribe](/devices/kindle/scribe/):** send PDFs as PDF, not converted.
  The Scribe's large screen reads a normal PDF page well, and you can write on it;
  converting only loses the layout. See
  [getting books and PDFs onto the Scribe](/devices/kindle/scribe/guides/get-books-and-pdfs/).

## Keep your originals

Keep your library in EPUB and convert once, from the best source. Calibre's
library is your master copy; the files on the Kindle are just converted copies
you can resend at any time.
