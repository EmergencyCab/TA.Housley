import React from "react";

export default function Logo({ size = "md", showText = true }) {
  const sizes = {
    sm: { glyph: "w-8 h-8", text: "text-lg" },
    md: { glyph: "w-10 h-10", text: "text-xl" },
    lg: { glyph: "w-14 h-14", text: "text-3xl" },
    xl: { glyph: "w-20 h-20", text: "text-4xl" },
  };

  const s = sizes[size];

  return (
    <div className="flex items-center gap-3">
      <div
        className={`${s.glyph} rounded-xl bg-primary flex items-center justify-center shadow-lg`}
      >
        <span
          className="text-primary-foreground font-display font-bold"
          style={{
            fontSize:
              size === "xl"
                ? "1.75rem"
                : size === "lg"
                ? "1.25rem"
                : "0.875rem",
          }}
        >
          T
        </span>
      </div>
      {showText && (
        <div className="flex flex-col">
          <span
            className={`font-display font-bold ${s.text} text-primary leading-none`}
          >
            TA.Housley
          </span>
          {(size === "lg" || size === "xl") && (
            <span className="text-xs text-muted-foreground mt-0.5 tracking-wide uppercase">
              Leadership Platform
            </span>
          )}
        </div>
      )}
    </div>
  );
}
