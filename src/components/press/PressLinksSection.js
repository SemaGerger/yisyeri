import React from "react";
import siteConfig from "../../config/siteConfig";

const PressLinksSection = () => (
  <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {siteConfig.PRESS_LINKS.map((item) => (
        <a
          key={item.id}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-32 items-center justify-between gap-4 rounded-xl border border-emerald-100 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
        >
          <span className="text-xl font-semibold text-emerald-900">{item.title}</span>
          <span className="shrink-0 text-sm font-medium text-emerald-700">
            Haberi oku{" "}
            <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">
              ↗
            </span>
          </span>
        </a>
      ))}
  </div>
);

export default PressLinksSection;
