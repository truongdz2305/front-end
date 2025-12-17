// apps/web/components/home/MarqueeStrip.jsx
'use client';

export default function MarqueeStrip({
  items,
  speedSec = 40, // thời gian chạy hết 1 vòng (mượt = 30–60s)
  pauseOnHover = true,
}) {
  // Lặp item 2 lần để cuộn vô hạn liền mạch
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden py-4">
      {/* fade 2 mép cho mềm mắt */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-slate-50 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-slate-50 to-transparent" />

      <div
        className="flex gap-4 will-change-transform"
        style={{
          width: 'max-content',
          animation: `mscroll ${speedSec}s linear infinite`,
        }}
      >
        {doubled.map((it, i) => {
          const img = (
            <img
              src={it.src}
              alt={it.alt ?? ''}
              loading="lazy"
              className="h-24 w-36 md:h-32 md:w-44 rounded-2xl object-cover shadow-sm border border-slate-200/70 bg-slate-100"
            />
          );
          return (
            <div key={i} className="select-none">
              {it.href ? (
                <a href={it.href} className="inline-block">
                  {img}
                </a>
              ) : (
                img
              )}
            </div>
          );
        })}
      </div>

      <style jsx>{`
        @keyframes mscroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          } /* chạy sang trái, liền mạch vì đã nhân đôi nội dung */
        }
        /* pause khi hover */
        div:hover > div {
          animation-play-state: ${pauseOnHover ? 'paused' : 'running'};
        }
      `}</style>
    </div>
  );
}
