# 36. The app is called Desktop Ticker

Date: 2027-01-01

## Status
Accepted (owner decision). Closes the spec's open question about the name.

## Context
The project started as Open Ticker, and the spec left open whether that name clashed with TICKR (open-tickr.net). The owner renamed the GitHub repo to `KernelMcgregor/DesktopTicker`. Nothing has been released or published yet, so names that are fixed after a release (the app identifier, the login item, the npm scope) can still change at no cost to users.

## Decision
- Shown to people: **Desktop Ticker**. Repo and `User-Agent`: `DesktopTicker`.
- App identifier, keychain service and login item: `dev.desktopticker.desktop` (`.dev` added for the last two in dev builds).
- npm scope `@desktopticker`, crate `desktop-ticker`, user folder `~/.desktopticker`, planned command and links `desktopticker` and `desktopticker://`.
- No migration code: the only installs are local builds of an unreleased app.

## Consequences
- macOS and Windows treat it as a new app. A build under the old name keeps its own config, cache, window placement and login item until they are moved or removed by hand.
- The `@desktopticker` npm scope still has to be claimed before the SDK is published (#72).
