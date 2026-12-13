import { useState, useEffect } from "react";

interface WeddingData {
  title: string;
  groom: string;
  bride: string;
  groomDad: string;
  brideDad: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  phrase: string;
  poem: string[];
  ivory: string;
  champagne: string;
  gold: string;
  dark: string;
}

const INITIAL_DATA: WeddingData = {
  title: "أفراح آل ياسين",
  groom: "طاهر ياسين",
  bride: "سلمي",
  groomDad: "الأستاذ يوسف إسماعيل ياسين (أبو الطاهر)",
  brideDad: "السيد محمد جواد جبريل (أبو يوسف)",
  date: "2026-12-23",
  time: "18:30",
  venue: "منزل والد العريس",
  address: "الزيتون - شارع النديم - بجوار سوبرماركت منصور",
  phrase: "يتشرفان بدعوتكم لحضور سهرة الشباب",
  poem: [
    "حُضورُكُم يُضفي عَلَينا بَهجَةً",
    "وَالوَصلُ بَينَ الصَّحبِ أَجمَلُ عِيدِ",
  ],
  ivory: "#FAF6EE",      // كريمي دافئ للخلفية
  champagne: "#EFE7D6",  // كريمي أغمق للتدرجات والبطاقات
  gold: "#B89758",       // ذهبي مطفي
  dark: "#0F3D2E",       // أخضر زمردي داكن للنصوص والعناصر الأساسية
};

function getTimeLeft(dateStr: string, timeStr: string) {
  const target = new Date(`${dateStr}T${timeStr}:00`).getTime();
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function App() {
  const data = INITIAL_DATA;
  const [left, setLeft] = useState(() => getTimeLeft(data.date, data.time));

  useEffect(() => {
    setLeft(getTimeLeft(data.date, data.time));
    const id = setInterval(() => setLeft(getTimeLeft(data.date, data.time)), 1000);
    return () => clearInterval(id);
  }, [data.date, data.time]);

  const dateText = new Intl.DateTimeFormat("ar-EG", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${data.date}T12:00:00`));

  const units = [
    { label: "يوم", val: left.days },
    { label: "ساعة", val: left.hours },
    { label: "دقيقة", val: left.minutes },
    { label: "ثانية", val: left.seconds },
  ];

  return (
    <div
      dir="rtl"
      className="min-h-screen w-full overflow-x-hidden"
      style={{
        backgroundColor: data.ivory,
        color: data.dark,
        fontFamily: "'Tajawal', sans-serif",
      }}
    >
      <section
        className="min-h-screen flex items-center justify-center px-4 py-12"
        style={{
          background: `radial-gradient(circle at top, ${data.champagne}, ${data.ivory} 75%)`,
        }}
      >
        <div
          className="w-full max-w-2xl rounded-2xl border p-7 sm:p-12 text-center shadow-lg"
          style={{
            backgroundColor: "rgba(255, 253, 248, 0.92)",
            borderColor: `${data.gold}80`,
          }}
        >
          <p className="text-xs tracking-widest mb-2 font-semibold" style={{ color: data.gold }}>
            ✦ بسم الله الرحمن الرحيم ✦
          </p>
          <h1
            className="text-3xl sm:text-5xl font-bold"
            style={{ fontFamily: "'Aref Ruqaa', serif", color: data.dark }}
          >
            {data.title}
          </h1>

          <div
            className="my-7 p-5 rounded-xl border"
            style={{
              backgroundColor: `${data.champagne}75`,
              borderColor: `${data.gold}50`,
            }}
          >
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
              <span
                className="text-3xl sm:text-5xl font-bold"
                style={{ fontFamily: "'Aref Ruqaa', serif", color: data.dark }}
              >
                {data.groom}
              </span>
              <span className="text-2xl font-bold" style={{ color: data.gold }}>
                &amp;
              </span>
              <span
                className="text-3xl sm:text-5xl font-bold"
                style={{ fontFamily: "'Aref Ruqaa', serif", color: data.dark }}
              >
                {data.bride}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div
                className="p-2.5 rounded-lg bg-white/85 border"
                style={{ borderColor: `${data.gold}35` }}
              >
                <span className="block text-xs opacity-75" style={{ color: data.gold }}>
                  والد العريس
                </span>
                <span className="font-semibold">{data.groomDad}</span>
              </div>
              <div
                className="p-2.5 rounded-lg bg-white/85 border"
                style={{ borderColor: `${data.gold}35` }}
              >
                <span className="block text-xs opacity-75" style={{ color: data.gold }}>
                  والد العروس
                </span>
                <span className="font-semibold">{data.brideDad}</span>
              </div>
            </div>
          </div>

          <p
            className="text-xl sm:text-2xl font-bold mb-4"
            style={{ fontFamily: "'Amiri', serif", color: data.dark }}
          >
            {data.phrase}
          </p>

          <div
            className="space-y-2 text-lg sm:text-2xl my-5 font-medium"
            style={{ fontFamily: "'Amiri', serif", color: data.dark }}
          >
            {data.poem.map((line: string, i: number) => (
              <p key={i}>{line}</p>
            ))}
          </div>

          <div
            className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 px-5 py-2.5 rounded-full border bg-white text-sm font-semibold"
            style={{ borderColor: `${data.gold}70`, color: data.dark }}
          >
            <span>📅 {dateText}</span>
            <span style={{ color: data.gold }}>•</span>
            <span>⏰ {data.time}</span>
          </div>

          <div className="mt-6">
            <a
              href="#countdown"
              className="inline-block px-7 py-2.5 rounded-full text-sm font-semibold shadow transition-opacity hover:opacity-90"
              style={{ backgroundColor: data.dark, color: data.ivory, border: `1px solid ${data.gold}` }}
            >
              العدّاد التنازلي والتفاصيل ↓
            </a>
          </div>
        </div>
      </section>

      <section
        id="countdown"
        className="min-h-screen flex items-center justify-center px-4 py-12"
        style={{
          background: `linear-gradient(180deg, ${data.ivory}, ${data.champagne}, ${data.ivory})`,
        }}
      >
        <div
          className="w-full max-w-2xl rounded-2xl border p-7 sm:p-12 text-center shadow-lg"
          style={{
            backgroundColor: "rgba(255, 253, 248, 0.92)",
            borderColor: `${data.gold}80`,
          }}
        >
          <h2
            className="text-3xl sm:text-5xl font-bold"
            style={{ fontFamily: "'Aref Ruqaa', serif", color: data.dark }}
          >
            ليلة السهرة
          </h2>
          <p className="mt-2 text-lg font-medium" style={{ fontFamily: "'Amiri', serif", color: data.gold }}>
            {data.groom} &amp; {data.bride}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 my-8">
            {units.map((u) => (
              <div
                key={u.label}
                className="rounded-xl border py-5 px-3 shadow-sm"
                style={{
                  backgroundColor: data.dark,
                  borderColor: data.gold,
                }}
              >
                <div
                  className="text-3xl sm:text-5xl font-bold tabular-nums"
                  style={{ color: data.gold }}
                >
                  {String(u.val).padStart(2, "0")}
                </div>
                <div className="mt-1.5 text-sm font-medium" style={{ color: data.ivory }}>
                  {u.label}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-right text-sm font-medium">
            <div
              className="p-3.5 rounded-xl border bg-white/85"
              style={{ borderColor: `${data.gold}50` }}
            >
              📅 {dateText}
            </div>
            <div
              className="p-3.5 rounded-xl border bg-white/85"
              style={{ borderColor: `${data.gold}50` }}
            >
              ⏰ الساعة {data.time} مساءً
            </div>
            <div
              className="p-3.5 rounded-xl border bg-white/85"
              style={{ borderColor: `${data.gold}50` }}
            >
              🏛️ {data.venue}
            </div>
            <div
              className="p-3.5 rounded-xl border bg-white/85"
              style={{ borderColor: `${data.gold}50` }}
            >
              📍 {data.address}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
                
