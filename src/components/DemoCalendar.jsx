"use client";

import { useEffect, useRef } from "react";

// Cal.com's inline loader queues commands until the remote script is ready.
function initDemo() {
  const enqueue = (api, args) => api.q.push(args);
  window.Cal = window.Cal || function () {
    const cal = window.Cal;
    if (!cal.loaded) {
      cal.ns = {};
      cal.q = cal.q || [];
      const script = document.createElement("script");
      script.src = "https://app.cal.com/embed/embed.js";
      document.head.appendChild(script);
      cal.loaded = true;
    }
    if (arguments[0] === "init") {
      const namespace = arguments[1];
      const api = function () { enqueue(api, arguments); };
      api.q = [];
      cal.ns[namespace] ||= api;
      enqueue(cal.ns[namespace], arguments);
      enqueue(cal, ["initNamespace", namespace]);
    } else {
      enqueue(cal, arguments);
    }
  };
  if (!window.Cal.ns?.demo) {
    window.Cal("init", "demo", { origin: "https://app.cal.com" });
  }
  window.Cal.config ||= {};
  window.Cal.config.forwardQueryParams = true;
  return window.Cal.ns.demo;
}

export function DemoCalendar() {
  const initialized = useRef(false);
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    const demo = initDemo();
    demo("inline", {
      elementOrSelector: "#my-cal-inline-demo",
      config: { layout: "month_view", useSlotsViewOnSmallScreen: "true" },
      calLink: "checkfirst/demo",
    });
    demo("ui", { hideEventTypeDetails: false, layout: "month_view" });
  }, []);

  return (
    <section aria-label="Schedule a CheckFirst demo" className="mt-8 mb-10">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-xl font-semibold text-foreground">
          Choose a time for your Zoom demo
        </h2>
        <a className="text-sm text-accent underline underline-offset-4"
           href="https://cal.com/checkfirst/demo?overlayCalendar=true"
           target="_blank" rel="noopener noreferrer">
          Open in Cal.com ↗
        </a>
      </div>
      <div id="my-cal-inline-demo" className="w-full overflow-auto" />
      <a href="#demo-request" className="inline-block mt-4 text-sm text-accent underline underline-offset-4">
        Prefer to request a demo by email?
      </a>
    </section>
  );
}
