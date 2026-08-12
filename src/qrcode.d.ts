declare module "qrcode" {
  const toDataURL: (text: string, options?: Record<string, unknown>) => Promise<string>;
  const toCanvas: (
    canvas: HTMLCanvasElement,
    text: string,
    options?: Record<string, unknown>
  ) => Promise<void>;
  const toString: (text: string, options?: Record<string, unknown>) => Promise<string>;
  export { toDataURL, toCanvas, toString };
}
