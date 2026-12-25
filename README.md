<img src="docs/logo.png" width="72" alt="">

# PadPilot

Hold a key and your laptop's touchpad becomes a control panel: volume, brightness, music, buttons, shortcuts. Let go, and it is a touchpad again.

Free app for Windows, with an early beta for Mac. [Download](https://github.com/enes-knkn/padpilot/releases) · [Website](https://enes-knkn.github.io/padpilot/) · [Version française](README.fr.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/panel-dark-en.png">
  <img src="docs/panel-light-en.png" width="640" alt="The full panel: volume on the left, brightness on the right, four buttons at the top, media keys at the bottom.">
</picture>

## Install

| Your computer | File |
|---|---|
| Windows 10 (version 2004) or 11, 64-bit, precision touchpad | `PadPilot-Windows-….zip` |
| Mac with an M1 chip or later, macOS 14 or later | `PadPilot-Mac-AppleSilicon-….zip` |
| Mac with an Intel processor, macOS 14 or later | `PadPilot-Mac-Intel-….zip` |

Unzip and open. There is nothing to install and no account to create. On a Mac, move PadPilot to Applications first.

**The Mac version is new and has not been tried on many machines yet.** Some actions are missing.

### First launch

PadPilot is not signed with a paid Microsoft or Apple certificate, so your system warns you that it does not know who made it. Continue only if your file comes from this GitHub page.

- **Windows**: in "Windows protected your PC", choose **More info**, then **Run anyway**. PCs with Smart App Control block unsigned apps without a choice; PadPilot does not run there.
- **Mac**: open PadPilot, choose **Done** in the warning, then within the hour go to **System Settings > Privacy & Security > Security** and choose **Open Anyway**. PadPilot then asks for the **Accessibility** permission. After each new version you may have to remove it from that list and add it again.

## Use

Hold **Caps Lock** on Windows or the **right Command** key on a Mac (a short press keeps its usual role; the key can be changed), then use the touchpad. The pointer stays still while the key is held.

| Gesture | What happens |
|---|---|
| Slide along the left edge | Volume |
| Slide along the right edge | Brightness |
| Finger on the top row, slide, lift | Runs the button you picked; move down before lifting to cancel |
| Rest 0.7 s on a top button, lift | Its second action, if it has one |
| Tap bottom left / middle / right | Previous track / play or pause / next track |
| Swipe the middle left / right | Desktop on the right / left |
| Swipe the middle up / down | All windows / show the desktop |

This is the starting layout. The top row holds one to five buttons and can change with the app in front. A guide lets you try each gesture the first time.

What a button can do:

- **Sound**: play, tracks, mute the sound or the microphone, switch the audio output, class mode (sound and microphone off, then back as they were).
- **Discord**: mute, deafen, leave the call, share the screen.
- **Apps and text**: open an app or a site, script, keyboard shortcut, ready-made text, paste without formatting.
- **Windows**: screenshot, lock, virtual desktops, snap or pin a window, clipboard history.
- **Extras**: a sequence of up to six actions, silent timer, keep awake, time and battery, heads or tails.

By default PadPilot only shows a small bubble when something happens. You can show the full panel instead, or nothing. The interface is in English or French.

## Privacy

- No account, no tracking, no statistics. PadPilot does not record what you type.
- On Windows it goes online only to ask GitHub, once a day, for a new version. The update is installed only if its signature is right, and undone if it does not start. You can turn this off in the settings. The Mac version does not go online.
- Settings stay on your computer, in `%APPDATA%\PadPilot` on Windows. Ready-made texts are saved unencrypted: do not put a password in them.

## Limits

- One or two fingers only; three- and four-finger gestures still belong to the system.
- An external mouse also stays still while the key is held.
- On Windows, nothing happens while an administrator window is in front.
- Brightness works on screens the system can control, usually the built-in one.
- **Discord** actions go through its keyboard shortcuts. "Set up Discord" closes Discord after a warning, adds the missing shortcuts to its files and reopens it. Discord did not plan for this, so one of its updates may break it; you can always set the shortcuts by hand. PadPilot cannot see whether you are really muted.
- Switching the audio output uses a Windows function that is not documented and may change.

Something wrong? **Report a problem**, in the app, prepares a report you can read, then [open an issue](https://github.com/enes-knkn/padpilot/issues/new/choose).

## Uninstall

- **Windows**: untick "Launch at startup" in the icon's menu, then quit. Delete `PadPilot.exe` and the folders `%APPDATA%\PadPilot`, `%LOCALAPPDATA%\PadPilot` and `%LOCALAPPDATA%\Programs\PadPilot`. In `%TEMP%`, also delete `PadPilot.log` and `.net\PadPilot`.
- **Mac**: quit, move PadPilot to the Trash and remove it from the Accessibility list.

## License

[Free to use, all rights reserved](LICENSE): the code is not open. An independent project, not affiliated with Microsoft, Apple or Discord.
