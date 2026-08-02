declare const SRC: string

declare module "inline:*" {
  const content: string
  export default content
}

declare module "*.scss" {
  const content: string
  export default content
}

declare module "*.blp" {
  const content: string
  export default content
}

declare module "*.css" {
  const content: string
  export default content
}

declare module "gi://AstalHyprland" {
  const content: any
  export default content
}

declare module "gi://AstalWp" {
  const content: any
  export default content
}

declare module "gi://AstalTray" {
  const content: any
  export default content
}

declare module "gi://AstalNetwork" {
  const content: any
  export default content
}

declare module "gi://AstalBluetooth" {
  const content: any
  export default content
}

declare module "ags/gtk4/jsx-runtime" {
  export namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: any
    }
    type Element = any
  }
  export function jsx(type: any, props: any, key?: any): any
  export function jsxs(type: any, props: any, key?: any): any
  export function Fragment(props: any): any
}

declare module "ags" {
  export const createBinding: any
  const content: any
  export default content
}

declare module "ags/gtk4/app" {
  const content: any
  export default content
}

declare module "ags/time" {
  export const createPoll: any
}

declare module "ags/gtk4" {
  export const Astal: any
  export namespace Astal {
    type WindowAnchor = any
    type Exclusivity = any
  }

  export const Gtk: any
  export namespace Gtk {
    type Widget = any
    type Box = any
    type Label = any
    type Picture = any
    type FlowBox = any
    type FlowBoxChild = any
    type GestureClick = any
    type Overlay = any
    type DragSource = any
    type DropTarget = any
    type Button = any
    type Revealer = any
    type Switch = any
    type Separator = any
    type Popover = any
    type Align = any
    type Orientation = any
    type SelectionMode = any
    type ContentFit = any
    type Justification = any
    type RevealerTransitionType = any
  }

  export const Gdk: any
  export namespace Gdk {
    type Monitor = any
    type DragAction = any
    type ContentProvider = any
  }
}

declare module "gi://GLib" {
  const content: any
  export default content
}

declare module "gi://Gio" {
  namespace Gio {
    export type FileInfo = any
    export type SubprocessFlags = any
  }
  const Gio: any
  export default Gio
}

declare module "gi://GdkPixbuf" {
  const content: any
  export default content
}

declare module "gi://GObject" {
  const content: any
  export default content
}
