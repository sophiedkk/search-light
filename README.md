<br/>
<p align="center">
  <h3 align="center">Search Light</h3>

  <p align="center">
    A GNOME Shell 42+ Extension
    <br/>
    <br/>
  </p>
</p>

[!["Buy Me A Coffee"](https://www.buymeacoffee.com/assets/img/custom_images/orange_img.png)](https://www.buymeacoffee.com/icedman)

![Contributors](https://img.shields.io/github/contributors/icedman/search-light?color=dark-green) ![Forks](https://img.shields.io/github/forks/icedman/search-light?style=social) ![Stargazers](https://img.shields.io/github/stars/icedman/search-light?style=social) ![Issues](https://img.shields.io/github/issues/icedman/search-light) ![License](https://img.shields.io/github/license/icedman/search-light) 

![First Release](https://raw.githubusercontent.com/icedman/search-light/main/screenshots/Screenshot%20from%202022-11-03%2011-53-28.png)


This is a Gnome Shell extension that takes the apps search widget out of Overview. Like the macOS spotlight, or Alfred.

### About this fork

This is a maintained fork of [icedman/search-light](https://github.com/icedman/search-light), which has had no commits since May 2026. It targets GNOME 51 and keeps the feature set of version 42 from extensions.gnome.org. See [CHANGELOG.md](CHANGELOG.md) for the fixes made here, and [Installation](#installation) to install it.

The version number is 1042 because extensions.gnome.org never published that number, so its update server does not replace this build.

### Notice

* Gnome 48 ready for testing
* Gnome 47 and prior will now be numer gnome-47 branch
* Gnome 46 port is ready for testing
* Gnome 45 port is ready for testing
* Gnome 44 and prior will be under g44 branch

### Features

* Popup search box
* Colors, background, borders customization
* Blurred background
* Multi-monitor support

## Blurred background

Blurred background feature requires **imagemagick** to be installed in the system which will generate the blurred image.

### Installation

- Clone this fork
```bash
$ git clone https://github.com/sophiedkk/search-light
```
- Build and install the extension zip
```bash
$ cd search-light
$ make install-zip
```
- Log out and back in.

The version on [extensions.gnome.org](https://extensions.gnome.org/extension/5489/search-light/) is the upstream release and does not include the fixes in this fork.

### Keybinding

Ctrl+Cmd+Space (change at the preference page)
Cmd - your Windows logo, or the command logo on mac. Linux also calls this the 'Super' key.

### Credits

Search Light was created by [icedman](https://github.com/icedman/search-light).

Blur-My-Shell for background blurring code.
