import { useEffect, useRef } from "react";
import { site } from "./config/site";
type TurnstileApi = {
  render: (element: HTMLElement, options: { sitekey: string }) => string;
  remove: (id: string) => void;
  reset: () => void;
};
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}
export function Turnstile() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!site.turnstileSiteKey) return;
    let widget: string | undefined;
    const render = () => {
      if (ref.current && window.turnstile)
        widget = window.turnstile.render(ref.current, {
          sitekey: site.turnstileSiteKey,
        });
    };
    let script = document.querySelector<HTMLScriptElement>("#turnstile-script");
    if (window.turnstile) render();
    else {
      if (!script) {
        script = document.createElement("script");
        script.id = "turnstile-script";
        script.src =
          "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.async = true;
        document.head.appendChild(script);
      }
      script.addEventListener("load", render);
    }
    return () => {
      script?.removeEventListener("load", render);
      if (widget) window.turnstile?.remove(widget);
    };
  }, []);
  return site.turnstileSiteKey ? <div className="turnstile" ref={ref} /> : null;
}
