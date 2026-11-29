# Kotilo Zebar Pack

A top bar for [GlazeWM](https://github.com/glzr-io/glazewm) with a **dynamic island** in its middle,
built for [Zebar](https://github.com/glzr-io/zebar) 3.1. The island is a small pill that shows what is
going on (the clock, notifications, a finished timer, volume and track changes, the next meeting) and opens into a control centre, an app launcher and a set of
panels — all without leaving the keyboard.

![Kotilo bar with the control centre open](resources/preview-image-1.png)

![The app launcher](resources/preview-image-2.png)

**[User guide (wiki)](https://github.com/kotilo-dev/kotilo-zebar-pack/wiki)** with a screenshot of every panel ·
**[53-second video](https://www.youtube.com/watch?v=bh9fVXhsGSw)**

## Features

**Bar**
- Full, floating or segmented bar with adjustable opacity; workspaces as numbers, dots, Roman numerals
  or kanji.
- GlazeWM workspaces, the tiling direction (click to flip), a button listing every window, and the
  focused window's title.
- Live items on the right: now playing, running timer / Pomodoro / stopwatch, open tasks, notifications
  bell, muted microphone, keep awake, network speed, Wi-Fi signal, Bluetooth and battery. Each one can be
  turned off in Settings.
- The Kotilo logo opens the app launcher.

**Island**
- **Control centre:** Wi-Fi, Sound and Bluetooth tiles; microphone, keep awake, light/dark apps and
  screenshot toggles; volume and brightness; CPU, RAM, disk and battery rings; today's date, weather and
  next calendar event; media controls.
- **Launcher:** one search box for Start menu apps, open windows, system commands (lock, sleep,
  restart…), GlazeWM commands (float, fullscreen, go to or move to a workspace…), Windows Settings pages
  and recent files. Fuzzy matching (`vsc` finds Visual Studio Code); results you pick often rise to the
  top. Prefixes: `=` calculator and unit conversion (`=10 km to mi`, also without `=`), `:` emoji,
  `?` web search, `,` clipboard history. `Ctrl+Shift+Enter` (or `Ctrl+Shift`+click) runs an app as
  administrator, as in the Start menu.
- **Windows:** every window on every workspace with its program icon; search, switch, close one or all.
- **News:** stories from your RSS and Atom feeds, newest first, with a feed filter; a click opens the
  story in your browser.
- **Settings:** Appearance, Bar & workspaces, Notifications, Keybindings (Kotilo's and GlazeWM's
  shortcuts; click one and press new keys to change it) and Window manager (GlazeWM's gaps, borders,
  focus and window settings, written to its config and reloaded at once).
- **Files:** start from your main folders and drives, go into folders, open a file or folder, copy a
  file to paste in File Explorer, or copy its path.
- **Weather:** now, the next 24 hours and 7 days (rain chance, daily range, sunrise and sunset), from
  Open-Meteo for your approximate location.
- **Panels:** Wi-Fi (join networks), Bluetooth (connect devices), sound devices, system monitor,
  calendar (today and tomorrow, or any day picked in the month, from classic Outlook), clipboard history, system tray, to-do, notes, timer /
  stopwatch / Pomodoro, power menu.
- **Windows notifications:** live banner in the island, a list panel, per-app filter; clicking a
  notification brings that app's existing window to the front.
- **Appearance:** 17 themes (13 dark, 4 light), wallpaper picker, matching GlazeWM window borders.

## Requirements

- Windows 11
- [Zebar](https://github.com/glzr-io/zebar) 3.1.1 or newer
- [GlazeWM](https://github.com/glzr-io/glazewm) 3.x (tested with 3.9.1)
- Optional: classic Outlook running, for calendar events. The new Outlook for Windows has no local
  interface to read events from, so with it the calendar shows the month only.

## Install

1. In Zebar, open the marketplace and install **Kotilo Zebar Pack**
   (or clone this repository into `%USERPROFILE%\.glzr\zebar\kotilo-zebar-pack` and run `npm install && npm run build`).
2. Start the `bar` and `island` widgets with the `default` preset (Zebar tray icon → Widget packs →
   kotilo-zebar-pack). Turn on *Run on startup* for both.
3. Add the GlazeWM settings below and reload GlazeWM (`alt+shift+r`).

### GlazeWM settings

Add these to `%USERPROFILE%\.glzr\glazewm\config.yaml`. They make room for the bar, keep Zebar windows
out of tiling, and add the island's keyboard shortcuts.

```yaml
general:
  startup_commands: ['shell-exec zebar']
  shutdown_commands: ['shell-exec taskkill /IM zebar.exe /F']

gaps:
  outer_gap:
    top: '48px'   # the bar is 32px high; the rest is a gap below it

window_rules:
  - commands: ['ignore']
    match:
      - window_process: { equals: 'zebar' }

# Each shortcut turns on a binding mode; the island sees it, opens that panel
# and turns the mode off again. Escape is a fallback if the island is not running.
binding_modes:
  - name: 'island-control'
    keybindings:
      - commands: ['wm-disable-binding-mode --name island-control']
        bindings: ['escape']
  - name: 'island-launcher'
    keybindings:
      - commands: ['wm-disable-binding-mode --name island-launcher']
        bindings: ['escape']
  - name: 'island-power'
    keybindings:
      - commands: ['wm-disable-binding-mode --name island-power']
        bindings: ['escape']
  - name: 'island-timer'
    keybindings:
      - commands: ['wm-disable-binding-mode --name island-timer']
        bindings: ['escape']
  - name: 'island-clipboard'
    keybindings:
      - commands: ['wm-disable-binding-mode --name island-clipboard']
        bindings: ['escape']

keybindings:
  - commands: ['wm-enable-binding-mode --name island-control']
    bindings: ['alt+c']
  - commands: ['wm-enable-binding-mode --name island-launcher']
    bindings: ['alt+e']
  - commands: ['wm-enable-binding-mode --name island-power']
    bindings: ['alt+x']
  - commands: ['wm-enable-binding-mode --name island-timer']
    bindings: ['alt+shift+t']
  - commands: ['wm-enable-binding-mode --name island-clipboard']
    bindings: ['alt+shift+v']
```

Merge these into your existing sections rather than adding the section names twice.

## Shortcuts

| Keys | Opens |
|---|---|
| `Alt+C` | Control centre |
| `Alt+E` | App launcher |
| `Alt+X` | Power menu |
| `Alt+Shift+T` | Timer |
| `Alt+Shift+V` | Clipboard history |
| `Esc` | Closes the island |

## What the pack changes on your system

The island runs small PowerShell helpers from its own `scripts` folder. Zebar only lets it run those
exact files, with no extra arguments (see `privileges` in `zpack.json`). Commands are sent to the
helpers over their standard input and are checked there.

- **Appearance → window borders** writes two colour lines in your GlazeWM `config.yaml`. A backup
  (`config.yaml.bak-appearance`) is made before the first change. Every theme, Kotilo included, writes its own colours; to get your
  original lines back, copy them from the backup.
- **Settings → Keybindings** rewrites the `bindings:` line of the shortcut you change in GlazeWM's
  `config.yaml` (same backup) and reloads GlazeWM's config.
- **Settings → Window manager** rewrites only the line of the setting you change in GlazeWM's
  `config.yaml` (same backup) and reloads GlazeWM's config. A setting missing from the file is not added.
- **Files** reads folders without changing them; it only puts a file or a path on the clipboard, or opens
  an item in File Explorer or its default app. Hidden and system files are not listed.
- **Appearance → wallpaper** sets the Windows wallpaper from `Pictures\Wallpapers`.
- **Light/dark apps** switches the Windows app theme; **keep awake** blocks sleep while it is on.
- Caches (app icons, wallpaper thumbnails) live in `%LOCALAPPDATA%\kotilo-zebar-pack`.
- The launcher opens only listed Settings pages, Google searches, and recent files through their
  shortcuts in your `Recent` folder. Recent files appear only while Windows' "Show recently opened items"
  setting is on.
- **Run as administrator** starts only apps listed in the Start menu, and Windows asks for consent (UAC)
  every time. Store apps such as Calculator cannot run elevated; the launcher says so instead.
- Network: Zebar's own weather and IP-location lookups; the weather panel's forecast request to
  Open-Meteo (approximate coordinates, at most every 15 minutes while the panel is open); and a web
  search when you choose one in the launcher (it opens Google in your browser); the RSS and Atom feeds
  you add to the News panel (read when the panel opens, at most every 15 minutes). Nothing else.

## Known limits

- The helper scripts must live under a user profile path without spaces (`C:\Users\<name>\...`). This is
  a security choice: a space would let another script be slipped into the command line. If your
  Windows user name has a space, the island's panels that use helpers will not work.
- Calendar events need classic Outlook to be running; the island never starts Outlook itself. Click a day
  in the month grid to see that day's events.
- Some apps set a different window ID than their notifications use (for example Firefox); clicking their
  notifications starts the app instead of focusing its window.

## Development

```powershell
npm install
npm run build          # type-check and build into dist/
python -I tools/dev/test_privileges.py zpack.json   # check the shell privilege rules
```

Restart Zebar after changing `zpack.json`. Developer notes (in Turkish) are in `docs/`.

## License

[MIT](LICENSE) © 2026 Kotilo
