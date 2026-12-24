---
title: "A BOOX e-reader's battery drains fast"
summary: "A BOOX loses charge quickly even when idle. On an Android e-reader it is almost always background apps, sync or Wi-Fi left on. The BOOX settings that fix it, how to find the app to blame, and what to expect from each model."
category: boox
deviceSection: troubleshooting
order: 7
lastUpdated: 2026-12-24
relatedDevices:
  - boox-go-6
  - boox-go-color-7
  - boox-page
  - boox-palma-2
  - boox-note-air-4-c
faq:
  - q: "Why does my BOOX battery drain overnight?"
    a: "Usually apps running and syncing in the background with Wi-Fi on. Turn off auto-start for apps you rarely use, freeze the ones you open only occasionally, and turn Wi-Fi off between syncs."
  - q: "Where are the battery settings for apps on a BOOX?"
    a: "BOOX's help centre places them under Settings, then Apps & Notifications: App Startup controls which apps start automatically, and Freeze Settings stops an app doing anything in the background."
  - q: "Will a BOOX last as long as a Kindle or Kobo?"
    a: "No. A BOOX runs full Android, so standby is shorter than on a Kindle or Kobo. It should still last several days to a week or more of light use, depending on the model."
---

**The short answer:** on a BOOX, fast drain is almost always apps working in the
background with Wi-Fi on. Under **Settings**, then **Apps & Notifications**, turn off
**App Startup** for apps you rarely use and freeze the ones you open only
occasionally with **Freeze Settings**. Turn Wi-Fi off between syncs, and make sure no
reading app has **Stay active in the background** turned on. If it is still bad, one
app is usually holding the device awake — find it and restrict it.

An Android e-reader will never match a Kindle or Kobo for standby, but it should
still last several days.

## What you might be seeing

- The battery drops 10 percent or more overnight with nothing running.
- A full charge lasts a day or two instead of a week or more.
- The device feels warm when it has been sitting idle.
- Battery life fell after installing several apps.

None of the steps below remove your books.

## Fix 1: stop apps working in the background

BOOX's help centre lists these under **Settings**, then **Apps & Notifications**:

1. **App Startup** — turn off automatic start for apps you do not need running all
   the time. BOOX notes auto-start increases power use and can slow the device.
2. **Freeze Settings** — freeze apps you open only occasionally, such as a second
   store app. BOOX notes a frozen app cannot do anything in the background,
   including sending notifications, so do not freeze the app you read in every day.
3. In each app's **App Optimization** panel (long-press it on the Home Screen and
   choose **Optimize**), check the **Others** tab: **Stay active in the background**
   should be off for reading apps. BOOX warns it increases power consumption.
4. In each reading app's own settings, turn off sync on open, or set syncing to
   manual.

## Fix 2: turn Wi-Fi off between syncs

Wi-Fi left on lets every signed-in app keep checking in. Turn Wi-Fi off from the
Control Center when you are just reading, turn it on to sync, then off again — or
use airplane mode.

## Fix 3: find the app holding the device awake

One app with a bug can stop the device sleeping properly, which shows as steady
drain and a warm device even with the screen off.

1. Think about what changed: an app installed or updated just before the drain
   started is the first suspect.
2. If your firmware shows battery use by app, check it for an app near the top you
   have barely opened.
3. Freeze or uninstall the suspect (**Settings**, then **Apps & Notifications**, then
   **Application**). If the drain stops over the next day, it was the cause.
4. Restart the device to clear any process already stuck awake. The device often
   feels warm until you do.

## Fix 4: check account sync and pending work

If the device drains even with Wi-Fi off, something is doing work on the device
itself, such as indexing or a stuck download.

1. Turn off automatic sync for any Google or other account you do not need syncing
   all the time, in the device's account settings.
2. Leave the device plugged in and idle for an hour to finish any pending indexing,
   then unplug and check standby again.
3. As a last resort, back up books you added yourself and do a factory reset, then
   add apps back carefully. A reset erases internal storage — apps, their data and
   books stored on the device — but not cloud-synced content.

## Notes for each model

- **[BOOX Go 6](/devices/boox/boox-go-6/troubleshooting/)** — a small battery, so
  standby matters more than on a larger BOOX; it should still last many days.
- **[BOOX Palma 2](/devices/boox/boox-palma-2/troubleshooting/)** — people carry it
  like a phone and stay signed in to feed readers, mail and store apps with Wi-Fi
  always on. Those are the first things to freeze or restrict; expect several days
  of light reading rather than weeks.
- **[BOOX Note Air 4 C](/devices/boox/boox-note-air-4-c/troubleshooting/)** — a
  bigger battery, but also a bigger colour screen and note-taking apps that sync;
  expect several days of mixed use. Let notes sync on a schedule rather than
  constantly, and export notebooks before any factory reset.
- **[BOOX Go Color 7](/devices/boox/boox-go-color-7/troubleshooting/)** — books
  kept on its microSD card are not normally touched by a factory reset of the
  device.
- **[BOOX Page](/devices/boox/boox-page/troubleshooting/)** — the steps above apply
  as written; its older Android version may name some menus slightly differently.
