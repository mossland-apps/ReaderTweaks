---
title: "Optimise a single app on a BOOX e-reader"
summary: "BOOX's App Optimization panel sets interface size (DPI), bolder text, background whitening and refresh behaviour for one app at a time. What each setting does, where to find it, and notes for each BOOX model."
category: boox
deviceSection: customization
order: 2
lastUpdated: 2026-12-24
relatedDevices:
  - boox-go-6
  - boox-go-color-7
  - boox-page
  - boox-palma-2
  - boox-note-air-4-c
faq:
  - q: "How do I open App Optimization on a BOOX?"
    a: "While the app is open, open the E Ink Center and tap App Optimization. Or long-press the app on the Home Screen and choose Optimize."
  - q: "Should I raise or lower DPI to make an app bigger?"
    a: "Raise it. BOOX's help centre says to increase the DPI value if the interface is too small, and decrease it if parts of the interface are cut off."
  - q: "How do I undo my changes?"
    a: "Use Reset All in that app's optimisation panel, or turn off its Master Switch to disable your settings without losing them. Settings, then Apps & Notifications, also has a reset for every app at once."
---

**The short answer:** every Android app on a BOOX has its own **App Optimization**
panel. Open the app, open the E Ink Center and tap **App Optimization** — or
long-press the app on the Home Screen and choose **Optimize**. The settings apply
only to that app. The most useful ones are **DPI** (interface size), **Bold
Fonts**, **Add strokes to text**, and the background whitening slider. The refresh
mode is set separately, in EinkWise — see [BOOX refresh modes](/guides/boox-refresh-modes/).

Setting names below follow BOOX's own help centre. They can vary slightly between
models and firmware versions.

## The Display tab

- **DPI Setting** — changes the size of the app's interface. BOOX's advice:
  **increase** the value if the interface is too small, **decrease** it if parts of
  the interface are cut off. Change it in small steps and reopen the app to check.
  "Use APP's original DPI" puts it back to the default.
- **Bold Fonts** — makes titles, menus and body text bolder and easier to read.
- **Apply anti-aliasing to text** — smooths text edges for clarity.
- **Automatic full-refresh when switching pages** — fully redraws the screen on
  each page turn to clear ghosting. Turn it on for apps that leave faint traces of
  the last page. For KOReader, leave it off and set full refreshes inside KOReader
  instead, so the two do not fight.
- **Cloud Config** — looks up recommended settings for that app, where BOOX has
  them. Not every app has one.
- **Reset All** and **Master Switch** — Reset All returns the app to its original
  settings; the Master Switch turns your settings off without deleting them.

## The Color tab

- **Add strokes to text** — thickens text. Useful when an app's text looks thin
  or grey. A little goes a long way; too much makes small text blotchy.
- **Background Color** — lightens the background towards white. BOOX notes it can
  also bleach watermarks.
- **Other Color** — adjusts icon and cover colours, and has fallback options for
  web page text colour, size and boldness when other settings do not work.

## The Others tab

- **Stay active in the background** — keeps an app running in the background, for
  things like alarms and downloads. BOOX warns this increases power use, so leave
  it off for reading apps.
- **Force to use system orientation** — for apps that do not rotate with the
  screen. Turn it off again if the app misbehaves.
- **Scrolling buttons** — adds two on-screen buttons for scrolling pages, with an
  adjustable scroll distance.
- **Remove startup animation** — skips an app's opening animation.

There is also a **Handwriting** tab, which BOOX says appears only for apps with
handwriting features, such as OneNote and Evernote.

## A sensible order to work through

1. Fix the size first with **DPI**, if the layout is too small or cut off.
2. If text looks faint, try **Bold Fonts**, then a little **Add strokes to text**.
3. If the background looks dingy, lighten it with **Background Color**.
4. If old pages linger, turn on **Automatic full-refresh when switching pages**
   (not for KOReader).
5. Set the app's refresh mode in **EinkWise** — HD for reading apps.

Settings, then **Apps & Notifications**, also lists each app's refresh mode, DPI
and scrolling-button settings in one place, and has a reset for every app at
once.

## Notes for each model

- **[BOOX Go 6](/devices/boox/boox-go-6/customization/)** and **[BOOX Palma 2](/devices/boox/boox-palma-2/customization/)**
  — on these small screens DPI is the setting you will use most. Many apps assume
  a larger phone; raise the DPI if buttons and text are too small, lower it if
  parts of the screen are cut off. Neither has page-turn buttons, so the on-screen
  **Scrolling buttons** can help in apps with long pages.
- **[BOOX Go Color 7](/devices/boox/boox-go-color-7/customization/)** and
  **[BOOX Note Air 4 C](/devices/boox/boox-note-air-4-c/customization/)** — these
  have colour screens. Colour settings such as vividness and colour brightness live
  in EinkWise's Color Mode, and BOOX says they can be set per app.
- **[BOOX Note Air 4 C](/devices/boox/boox-note-air-4-c/customization/)** — it is
  the stylus model, so the **Handwriting** tab matters for apps like OneNote. On
  the 10.3-inch screen some phone apps look oversized; lower the DPI to fit more.
- **[BOOX Page](/devices/boox/boox-page/customization/)** and the Go Color 7 have
  physical page-turn buttons, so on-screen scrolling buttons are rarely needed.
