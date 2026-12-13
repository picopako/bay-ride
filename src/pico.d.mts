export interface XRControls {
  active: boolean
  menu: boolean
  x: number
  y: number
  steer: number
  thrust: number
  drive: number
  aim: number
  elevation: number
  dt: number
  action: boolean
  pressed: boolean
  grip: boolean
  begin(now: number, frame?: unknown): boolean
  draw(): void
}
interface Theme {
  colors: [string, string, string]
  title: string
  sides: number
  icon: string
  hint: string
  actions: [string, () => void][]
  resolution?: number
  enter?(): void
  leave?(): void
  release?(): void
  input?(vr: XRControls): void
}
export function installXR(T: unknown, renderer: unknown, scene: unknown, camera: unknown, options: Theme): XRControls
