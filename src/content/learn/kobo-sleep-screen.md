---
title: "Show your own images on a Kobo sleep screen"
summary: "Kobo does not officially support custom sleep screens, but an undocumented folder plus one setting works on many recent Kobos. The method, its limits, the reliable KOReader alternative, and image sizes for the Libra Colour, Clara Colour / BW and Sage."
category: kobo
deviceSection: customization
order: 1
lastUpdated: 2026-12-24
relatedDevices:
  - libra-colour
  - clara-bw
  - sage
faq:
  - q: "Can you set a custom sleep screen on a Kobo?"
    a: "Not officially — Kobo's help centre does not describe one. An undocumented method (a .kobo/screensaver folder plus the \"Show book covers full screen\" setting) works on many recent Kobos but is not guaranteed. KOReader's sleep-screen setting is the documented alternative."
  - q: "What size should a Kobo sleep screen image be?"
    a: "Match the screen: 1264 x 1680 pixels for the Libra Colour, 1072 x 1448 for the Clara Colour and Clara BW, and 1440 x 1920 for the Sage. JPEG is the format that was reported working."
  - q: "Does it work on Kobo's 6.0 software?"
    a: "We have not found reports either way. The method was reported on 4.x software; if it stops working after an update, use KOReader's sleep-screen setting instead."
---

**The short answer:** Kobo does not officially offer custom sleep screens. An
undocumented trick works on many recent Kobos: put your images in a folder called
`screensaver` inside the hidden `.kobo` folder, then turn on **Show book covers
full screen**. It is not guaranteed — Kobo could change it in any update — so if
it does not work on yours, KOReader's documented sleep-screen setting is the
reliable route.

## Know what Kobo does and does not support

Kobo's help centre does not describe a way to use your own sleep images. The
method below is an undocumented feature that The eBook Reader blog reported in
2023, tested on a Kobo Sage with firmware 4.37. Some readers report it does not
work for them.

## Step by step

1. **Prepare your images.** Portrait images at your screen's resolution fit best
   (see the model notes below). JPEG is the format that was tested.
2. **Create the folder.** Connect the Kobo to your computer by USB and open the
   KOBOeReader drive. Turn on "show hidden files" so you can see the `.kobo`
   folder. Inside it, create a folder named exactly `screensaver` and copy your
   images into it.
3. **Turn on full-screen covers.** Eject the drive safely and unplug. On the Kobo,
   go to **More**, then **Settings**, then **Energy saving and privacy**, and tick
   **Show book covers full screen**. With images in the folder, the Kobo shows one
   when it sleeps — picked at random if there are several. With the folder empty,
   it shows the cover of the book you are reading.
4. **To go back,** delete the images from `.kobo/screensaver`, or untick **Show
   book covers full screen**.

## If it does not work: use KOReader

KOReader has its own documented sleep-screen setting. With KOReader installed,
open its top menu, then the gear icon, then **Screen**, then **Sleep screen**,
where you can choose a book cover or a custom image. Copy your images into any
folder on the device, then pick that folder under **Sleep screen**, then
**Wallpaper**, then **Custom images**. KOReader says properly dithered greyscale
images look best.

KOReader's setting applies when you put the device to sleep while KOReader is
open; the stock Kobo software keeps its own sleep screen.

## Notes for each model

- **[Kobo Libra Colour](/devices/kobo/libra-colour/customization/)** — use images
  at **1264 x 1680** pixels. It has a colour screen, so colour images can be used.
- **[Kobo Clara Colour / BW](/devices/kobo/clara-bw/customization/)** — use images
  at **1072 x 1448** pixels. Colour images show in colour on the Clara Colour; on
  the Clara BW, greyscale images show you exactly how they will look.
- **[Kobo Sage](/devices/kobo/sage/customization/)** — use images at **1440 x
  1920** pixels. The method was originally reported on a Sage. Greyscale images
  show you exactly how they will look.
