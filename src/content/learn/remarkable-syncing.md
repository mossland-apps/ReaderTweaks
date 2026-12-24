---
title: "reMarkable notebooks or documents are not syncing"
summary: "A notebook is missing from the apps, a document never reached the tablet, or sync is stuck. Usually it is Wi-Fi, a sync that has not finished, a plan limit, or community software getting in the way. Fixes for every current reMarkable."
category: remarkable
deviceSection: troubleshooting
order: 5
lastUpdated: 2026-12-24
relatedDevices:
  - remarkable-2
  - remarkable-paper-pro
  - remarkable-paper-pro-move
  - remarkable-paper-pure
faq:
  - q: "Why is my reMarkable notebook missing from the app?"
    a: "Usually the tablet has not synced yet. Notebooks upload when the tablet is awake and on Wi-Fi, and a large notebook with a lot of ink takes a while. Leave it awake on a good connection and refresh the app."
  - q: "Are my notebooks lost if sync is stuck?"
    a: "No. They stay on the tablet until you delete them there. Do not sign out of the tablet while a large notebook has not synced."
  - q: "Can I get a file onto a reMarkable without the cloud?"
    a: "Yes. Turn on the USB web interface in the tablet's settings, connect it by USB, and open 10.11.99.1 in a browser on your computer to upload and download files."
---

**The short answer:** most "missing notebook" problems are a tablet that has not
finished syncing. Put it on Wi-Fi, leave it awake for a few minutes, and give a
large notebook time. If something is still missing, check the tablet and the app
are signed in to the same account, and whether the feature you want is part of your
reMarkable plan.

## What you might be seeing

- A notebook made on the tablet is missing from the desktop or mobile app.
- A PDF added in the app never appeared on the tablet.
- Sync shows as pending or spinning and does not complete.
- Older versions of a notebook are missing.

## Fix 1: force a sync and refresh the app

Notebooks upload on a sync, not instantly. If the tablet has been asleep or off
Wi-Fi, the notebook is still only on the tablet.

1. On the tablet, make sure Wi-Fi is on, then leave it awake on Wi-Fi for a few
   minutes.
2. In the desktop or mobile app, refresh, or sign out and back in, then open the
   notebooks list.
3. Open and close the notebook once on the tablet — that can mark it changed and
   push it on the next sync.
4. Large notebooks with heavy ink or many pages take noticeably longer to upload.

## Fix 2: a document never reached the tablet

A file added in the app has to upload to your account and then download to the
tablet; either leg can stall on a weak connection, and a damaged or very large PDF
can fail to process.

1. Confirm the tablet and the app are signed in to the same reMarkable account.
2. Check the file opens properly in the app itself. If it does not, re-save or
   re-export it and add it again.
3. Put the tablet on a strong Wi-Fi connection and leave it awake. Very large PDFs
   can take several minutes.
4. If it still will not arrive, remove it from the app and add it again — or skip
   the cloud: turn on the USB web interface in the tablet's settings, connect it by
   USB, open `10.11.99.1` in a browser on your computer and drop the file there.

## Fix 3: sync is stuck spinning

1. Restart the tablet from **Settings**, then **General**, then **Power**. Restart
   your router too if other devices are slow.
2. Check free space in Settings. A nearly full tablet can fail to download new
   documents; remove large PDFs you have finished with.
3. Try a different network — some work or hotel Wi-Fi blocks the sync service.
4. If you have installed community software, a custom sync tool or a paused
   service can block the official sync. Disable or update it and try again.

## Missing history or integrations

Some cloud features depend on your reMarkable plan, including how much version
history and cloud storage you get. If what is missing is history or a cloud
integration rather than a current file, check what your plan includes on
reMarkable's website before treating it as a fault.

## Keeping your notebooks safe

Your notebooks stay on the tablet until you delete them there, even if sync is
stuck. To get a copy off, export the notebook as a PDF through the app or by email
on a stable connection, or download it through the USB web interface. Do not sign
out of the tablet while a large notebook has not yet synced.

## Notes for each model

- **[reMarkable 2](/devices/remarkable/remarkable-2/troubleshooting/)** — it is the
  model most often running community software such as Toltec or a custom sync
  client; if sync stopped after installing something, check that first (Fix 3,
  step 4).
- **[reMarkable Paper Pro Move](/devices/remarkable/remarkable-paper-pro-move/troubleshooting/)**
  — a tablet you carry spends a lot of time off Wi-Fi. Get it onto a network and
  leave it awake to catch up before assuming anything is wrong.
- **[reMarkable Paper Pro](/devices/remarkable/remarkable-paper-pro/troubleshooting/)**
  and **[Paper Pure](/devices/remarkable/remarkable-paper-pure/troubleshooting/)** —
  the steps above apply as written.
