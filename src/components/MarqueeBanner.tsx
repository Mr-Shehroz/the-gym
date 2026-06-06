const items = [
  "Mental Health",
  "Physical Health",
  "Freedom of Choice",
  "Est. 1985",
  "9+ Locations",
  "Culture Driven",
  "No Fluff",
  "Win Big",
];

// Duplicate for seamless loop
const allItems = [...items, ...items];

export default function MarqueeBanner() {
  return (
    <div className="bg-yellow-500 py-3.5 overflow-hidden relative z-10">
      <div
        className="flex whitespace-nowrap"
        style={{
          animation: "marquee 20s linear infinite",
        }}
      >
        {allItems.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-3.5 px-10 text-black text-lg tracking-[4px] uppercase"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="w-1.5 h-1.5 bg-black rounded-full flex-shrink-0" />
            {item}
          </span>
        ))}
      </div>

      {/* Add this to your globals.css or tailwind config: */}
      {/* @keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } } */}
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}