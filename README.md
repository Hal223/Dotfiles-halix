# Dotfiles-halix

Personal dotfiles managed with [GNU Stow](https://www.gnu.org/software/stow/).
Symlinks are applied automatically during `nixos-rebuild switch` via the
`hal.dotfiles.stowPackages` NixOS option defined in
`~/Halix/modules/core/dotfiles.nix`.

## Structure

```
Dotfiles-halix/
├── hypr/.config/hypr/hyprland.conf   → ~/.config/hypr/hyprland.conf
└── ags/.config/ags/                  → ~/.config/ags/
```

## Manual stow

```bash
stow --dir=~/Dotfiles-halix --target=~ --restow hypr ags
```

## Adding a new package

1. Create `<package>/.config/<app>/` inside this repo
2. Add `"<package>"` to `hal.dotfiles.stowPackages` in the host's `configuration.nix`
3. Run `nixos-rebuild switch` — stow runs automatically
