import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import Meta from 'gi://Meta';
import Shell from 'gi://Shell';

// from https://stackoverflow.com/questions/12325405/gnome-shell-extension-key-binding

export const KeyboardShortcuts = class {
  constructor() {}

  enable() {
    this._grabbers = {};
    this._eventId = global.display.connect(
      'accelerator-activated',
      (display, action, deviceId, timestamp) => {
        this._onAccelerator(action);
      }
    );
  }

  disable() {
    this.unlisten();
    if (this._eventId) {
      global.display.disconnect(this._eventId);
      this._eventId = null;
    }
  }

  listenFor(accelerator, callback) {
    // NOTE: without IGNORE_AUTOREPEAT a held key re-fires the accelerator and toggles the window rapidly.
    let action = global.display.grab_accelerator(
      accelerator,
      Meta.KeyBindingFlags.IGNORE_AUTOREPEAT
    );
    if (action == Meta.KeyBindingAction.NONE) {
      console.log(`Unable to grab accelerator ${accelerator}`);
      return;
    }

    let name = Meta.external_binding_name_for_action(action);
    Main.wm.allowKeybinding(name, Shell.ActionMode.ALL);

    this._grabbers[action] = {
      name: name,
      accelerator: accelerator,
      callback: callback,
    };

    console.log(`Grabbed ${accelerator}`);
  }

  unlisten() {
    if (this._grabbers) {
      Object.keys(this._grabbers).forEach((k) => {
        // NOTE: removeKeybinding() only handles GSettings bindings, so reset the allowed mode directly.
        Main.wm.allowKeybinding(this._grabbers[k].name, Shell.ActionMode.NONE);
        global.display.ungrab_accelerator(Number(k));
      });
    }
    this._grabbers = {};
  }

  _onAccelerator(action) {
    let grabber = this._grabbers[action];

    if (grabber) {
      grabber.callback();
    } else {
      console.log(`No listeners ${action}`);
    }
  }
};
