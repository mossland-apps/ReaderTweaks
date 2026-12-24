---
title: "A reMarkable won't turn on or is frozen"
summary: "The screen is blank, stuck on the logo, or frozen. Most cases are a flat battery or a hang that a 10 to 15 second power-button hold clears. What to try, what not to hold too long, and notes for the reMarkable 2, Paper Pro, Paper Pro Move and Paper Pure."
category: remarkable
deviceSection: troubleshooting
order: 4
lastUpdated: 2026-12-24
relatedDevices:
  - remarkable-2
  - remarkable-paper-pro
  - remarkable-paper-pro-move
  - remarkable-paper-pure
faq:
  - q: "How do I force a frozen reMarkable to restart?"
    a: "Hold the power button for about 10 to 15 seconds, ideally with the tablet on a charger, then release when the screen changes. A forced restart does not erase your notebooks."
  - q: "Is it safe to hold the power button for longer?"
    a: "Not on the Paper Pro. reMarkable's Paper Pro user guide says holding the power button for 25 seconds puts it into factory reset mode, and reMarkable's developer documentation uses a 25 to 30 second hold for recovery mode. Release after 10 to 15 seconds."
  - q: "My reMarkable will not start after I installed community software. What now?"
    a: "If you use reManager-style mods, a normal forced restart returns the tablet to the plain reMarkable software. If you installed Toltec, do not factory reset first — the Toltec project says to run its uninstall command before any reset. Otherwise contact reMarkable support."
---

**The short answer:** charge the reMarkable for at least 30 minutes on a proper
wall charger, then, still plugged in, hold the power button for **about 10 to 15
seconds** until the startup logo appears. That revives most unresponsive tablets
and clears a frozen screen without touching your notebooks. Do not keep holding
much longer: on the Paper Pro, a 25-second hold starts factory reset mode.

## What you might be seeing

- Pressing the power button does nothing and the screen stays blank.
- The tablet is stuck on the reMarkable logo or the loading dots.
- The screen is frozen, and touch and the Marker do nothing.
- It will not wake from sleep.

## Fix 1: the screen is blank — charge it, then force a restart

1. Plug the tablet into a wall charger with a USB-C cable you know carries charge.
   Leave it for at least 30 minutes, longer if you can. No charging indicator may
   show at first.
2. With it still plugged in, press and hold the power button for **about 10 to 15
   seconds**. The screen blanks and then shows the startup logo.
3. Release and let it start. After a full drain this can take a couple of minutes.
4. If nothing happens after an hour on a proper charger, try another cable and
   charger before assuming a fault. Weak laptop ports and charge-only cables are
   the usual false alarm.

## Fix 2: a frozen screen or a stuck logo — force a restart

1. Hold the power button for about 10 to 15 seconds until the screen changes and
   the logo appears, then release.
2. Let it finish. A frozen session is usually back to normal afterwards.
3. If it hangs on the logo or loading dots again, leave it on a wall charger for an
   hour and repeat — a tablet very low on charge can stall partway through
   starting.

**Do not hold the power button for 25 seconds or more** unless you mean to.
reMarkable's Paper Pro user guide says a 25-second hold puts the device into
factory reset mode, and reMarkable's developer documentation describes a 25 to 30
second hold for recovery mode.

## Fix 3: it will not start after an update or a modification

- **Unmodified tablet:** contact reMarkable support with the symptoms and your
  serial number. A genuine start-up failure on an unmodified device is a warranty
  matter.
- **Mods installed with reManager:** those mods only run when you start them, so a
  normal forced restart returns the tablet to the plain reMarkable software. Try
  that first.
- **Developer mode or other community software:** the supported way back is
  reMarkable's recovery mode and recovery application, which is also how developer
  mode is turned off. Expect to lose anything that had not synced.
- **Toltec:** do not factory reset first. The Toltec project warns against it and
  says to run its uninstall command before any reset.

## Before any reset

A forced restart leaves your notebooks in place. A factory reset or recovery
erases the tablet, but notebooks that had synced to your reMarkable account come
back after you sign in. If the tablet is reachable at all, get it on Wi-Fi, let it
sync, and export anything critical as a PDF first.

## Notes for each model

- **[reMarkable 2](/devices/remarkable/remarkable-2/troubleshooting/)** — many in use
  are several years old. If it runs only briefly off the charger or dies overnight,
  the battery is likely worn; a repair shop or a careful swap with a genuine cell
  can bring it back. Community software on the reMarkable 2 is often Toltec — see
  the Toltec warning above. It still receives reMarkable support even though it is
  no longer sold new.
- **[reMarkable Paper Pro](/devices/remarkable/remarkable-paper-pro/troubleshooting/)**
  — it has a large battery that needs a real wall charger, so a flat one can take a
  good half hour or more before it responds. This is the model whose user guide
  gives the 25-second factory-reset hold.
- **[reMarkable Paper Pro Move](/devices/remarkable/remarkable-paper-pro-move/troubleshooting/)**
  — a smaller battery than the 10-inch models, so it drains faster if the front
  light was left on.
- **[reMarkable Paper Pure](/devices/remarkable/remarkable-paper-pure/troubleshooting/)**
  — its battery is replaceable, so a years-old unit that will no longer hold charge
  may just need a new cell.
