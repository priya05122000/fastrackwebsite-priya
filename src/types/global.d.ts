import type Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
    grecaptcha?: {
      ready(callback: () => void): void;
      execute(siteKey: string, options: { action: string }): Promise<string>;
    };
  }
}

export {};
