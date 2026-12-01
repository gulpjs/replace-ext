declare module "node:path" {
  export const sep: "\\" | "/";
  export function dirname(path: string): string;
  export function extname(path: string): string;
  export function join(...paths: string[]): string;
  export function basename(path: string, suffix?: string | undefined): string;
}
