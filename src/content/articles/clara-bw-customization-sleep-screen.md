---
title: "Show your own images on the Kobo Clara Colour / BW sleep screen"
pageSlug: sleep-screen
device: clara-bw
section: customization
type: guide
order: 2
summary: "Kobo does not officially support custom sleep screens, but an undocumented folder plus one setting works on many recent Kobos. Here is that method, its limits, and the reliable alternative in KOReader."
lastUpdated: 2026-12-10
datePublished: 2026-08-27
software: Kobo firmware
difficulty: Moderate
estimatedTime: 15 minutes
whatYouNeed:
  - "Kobo Clara Colour / BW"
  - "A computer and a USB-C data cable"
  - "One or more images, ideally 1072 x 1448 pixels, as JPEG"
searchTerms:
  - sleep screen
  - screensaver
  - custom screensaver kobo
  - power off screen
  - custom image
  - book cover sleep
  - show book covers full screen
  - koreader sleep screen
related:
  - text: "Kobo Clara Colour / BW customization"
    href: /devices/kobo/clara-bw/customization/
  - text: "What is KOReader, and should you install it?"
    href: /guides/what-is-koreader/
steps:
  - instruction: "Know what Kobo does and does not support"
    detail: >-
      Kobo's help centre does not describe a way to use your own sleep images.
      The method below is an undocumented feature that The eBook Reader blog
      reported in 2023, tested on a Kobo Sage with firmware 4.37. It is not
      guaranteed on every model or firmware version, and some readers report it
      does not work for them. If it fails, the KOReader method at the end is
      documented and reliable.
  - instruction: "Prepare your images"
    detail: >-
      Portrait images at 1072 x 1448 pixels fit the Clara screen best. JPEG is
      the format that was tested. On the Clara Colour, colour images can be
      used; on the Clara BW, greyscale images show you exactly how they will
      look.
  - instruction: "Create a \"screensaver\" folder in the hidden .kobo folder"
    detail: >-
      Connect the Kobo to your computer by USB and open the KOBOeReader drive.
      Turn on "show hidden files" so you can see the ".kobo" folder. Inside it,
      create a folder named exactly "screensaver" and copy your images into it.
  - instruction: "Eject the Kobo and turn on full-screen covers"
    detail: >-
      Eject the drive safely and unplug. On the Kobo, go to More, then Settings,
      then "Energy saving and privacy", and tick "Show book covers full screen".
      With images in the screensaver folder, the Kobo shows one of them when it
      sleeps — picked at random if there are several. With the folder empty, it
      shows the cover of the book you are reading.
  - instruction: "If it does not work: use KOReader instead"
    detail: >-
      KOReader has its own documented sleep-screen setting. With KOReader
      installed, open its top menu, then the gear icon, then Screen, then "Sleep
      screen", where you can choose a book cover or a custom image. Copy your
      images into any folder on the device, then pick that folder under "Sleep
      screen", then "Wallpaper", then "Custom images". KOReader says properly
      dithered greyscale images look best.
    tip: >-
      KOReader's setting applies when you put the device to sleep while KOReader
      is open; the stock Kobo software keeps its own sleep screen.
  - instruction: "To go back to the default"
    detail: >-
      Delete the images from the ".kobo/screensaver" folder, or untick "Show
      book covers full screen". The standard sleep screen returns.
---

Kobo does not officially offer custom sleep screens. An undocumented folder,
".kobo/screensaver", combined with the "Show book covers full screen" setting
does the job on many recent Kobos, but it is not guaranteed — Kobo could change
or remove it in any update. If it does not work on your Clara, KOReader's
documented sleep-screen setting is the reliable route to your own images.
