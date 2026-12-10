/// <reference types="vite/client" />

declare module "virtual:embedded-subapps" {
  export const EMBEDDED_SUBAPPS_B64: Record<
    "bunpou-studio" | "core2000" | "jft-exam",
    string
  > | null;
}

declare module "*.wasm?url" {
  const src: string;
  export default src;
}
