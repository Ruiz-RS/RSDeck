import React from 'react';

export function SpaceBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#030014]"
    >
      {/* Subtle deep-space ambient core */}
      <div
        className="absolute -top-48 left-1/2 h-[540px] w-[1100px] -translate-x-1/2 rounded-full opacity-60 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(147,51,234,0.22) 0%, rgba(30,58,138,0.18) 52%, transparent 78%)',
        }}
      />

      {/* Multi-depth crisp starfield */}
      <div className="starfield-far absolute inset-0 opacity-80" />
      <div className="starfield-near animate-twinkle absolute inset-0" />

      {/* Signature Neon-Purple & Deep-Blue Horizon Light Arc framing the Hero */}
      <div className="absolute left-1/2 top-[310px] h-[680px] w-[175vw] max-w-[1900px] -translate-x-1/2 sm:top-[350px] md:top-[380px]">
        {/* Outer atmospheric bloom (deep blue -> neon purple) */}
        <div
          className="animate-pulse-glow absolute -inset-x-12 -top-16 h-[320px] rounded-[100%] blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 50% 50%, rgba(168,85,247,0.34) 0%, rgba(59,130,246,0.22) 48%, rgba(30,58,138,0.08) 76%, transparent 100%)',
          }}
        />

        {/* Crisp luminous orbital arc rim */}
        <div className="orbital-arc relative h-full w-full rounded-t-[100%] border-t border-purple-400/40 shadow-[0_-20px_90px_rgba(147,51,234,0.38),inset_0_2px_28px_rgba(168,85,247,0.28)]">
          {/* Specular apex highlight along the center of the arc */}
          <div
            className="mx-auto h-[2px] w-3/5 max-w-2xl -translate-y-[1px]"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(192,132,252,0.85) 35%, rgba(255,255,255,0.95) 50%, rgba(96,165,250,0.85) 65%, transparent 100%)',
            }}
          />
        </div>
      </div>
    </div>
  );
}
