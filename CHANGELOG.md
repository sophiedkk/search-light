# Changelog

This file follows [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/). The release notes from before this fork are in the roadmap at the end.

## [Unreleased]

### Changed

- The extension's website link points to this fork.

### Fixed

- GNOME Shell no longer crashes when Search Light closes, for example when you open it right after login (upstream #82).
- Turning Search Light off while it's open no longer breaks search in the Activities overview.
- Search Light no longer opens on top of the Activities overview, because it now notices when the overview opens and closes.
- A failing animation step no longer leaves Search Light unresponsive until you turn it off and on (upstream #146).
- The shortcut no longer stops responding at random, and holding it down no longer toggles Search Light repeatedly (upstream #129, #146).
- The secondary shortcut no longer binds Ctrl+Super+Space when you haven't set one.

## [42.1]

### Changed

- extensions.gnome.org updates no longer replace this build (version 1042).

### Fixed

- Copying a character or calculator result now closes Search Light, so Ctrl+V pastes without pressing Escape first (upstream #61, #152).
- Search Light works on GNOME 51. The `affectsInputRegion` parameter that GNOME 51 rejects is removed (upstream #176).

## ROADMAP

## release 38

* fork gnome 48 from 47
* add multi-user support
* add fade-in animation
* add blurred background
* add panel icon (with color settings)

## release 16

* add web search (scrapped)
* add unit conversion (scrapped)
* add currency conversion (scrapped)

## release 15

* fix monitor preference

## release 14

* port to gnome 45
* remove blur background (permanently?)
* remove panel icon (temporarily?)

## release 11

* fix close on enter/click

## release 9

* add panel search icon
* fix close on escape

## release 8

* fix follow cursor, preferred monitor

## release 7

* improve background blurring
* add custom text color
* fix scroll issue
* fix fullscreen issue

## release 5

* add window borders
* add background blur
* add font-size settings

## release 4

* takes gnome's search outside of overview
* custom search window size
* bind to super+custom keys
* bind to preferred monitor or to cursor
