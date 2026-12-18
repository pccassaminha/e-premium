declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue?: unknown[];
      loaded?: boolean;
      version?: string;
      push?: (...args: unknown[]) => void;
    };
    _fbq?: Window["fbq"];
  }
}

const DEFAULT_META_PIXEL_ID = "1200576439226703";

let initialized = false;

export function getMetaPixelId(): string {
  const envId = (import.meta.env.VITE_META_PIXEL_ID ?? "").trim();
  return envId || DEFAULT_META_PIXEL_ID;
}

export function initMetaPixel(): boolean {
  const pixelId = getMetaPixelId();
  if (!pixelId || typeof window === "undefined") {
    return false;
  }

  if (initialized) {
    return true;
  }

  if (!window.fbq) {
    const fbqFn: NonNullable<Window["fbq"]> = function (...args: unknown[]) {
      if (fbqFn.callMethod) {
        fbqFn.callMethod(...args);
      } else {
        fbqFn.queue?.push(args);
      }
    };
    fbqFn.push = fbqFn;
    fbqFn.loaded = true;
    fbqFn.version = "2.0";
    fbqFn.queue = [];
    window.fbq = fbqFn;
    if (!window._fbq) {
      window._fbq = fbqFn;
    }

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    const firstScript = document.getElementsByTagName("script")[0];
    if (firstScript?.parentNode) {
      firstScript.parentNode.insertBefore(script, firstScript);
    } else {
      document.head.appendChild(script);
    }
  }

  window.fbq("init", pixelId);
  window.fbq("track", "PageView");
  initialized = true;
  return true;
}

export function trackPixelEvent(
  eventName: "ViewContent" | "InitiateCheckout" | "AddToCart",
  params?: Record<string, unknown>
): void {
  const pixelId = getMetaPixelId();
  if (!pixelId || typeof window === "undefined" || !window.fbq) {
    return;
  }
  window.fbq("track", eventName, params);
}
