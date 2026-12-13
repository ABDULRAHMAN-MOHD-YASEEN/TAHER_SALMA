Import { useState, useEffect } from "react";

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
  date: "2026-12-24",
  time: "16:30",
  venue: "صالة ميرال",
  address: "عسقولة – بجوار مخبز الدهشان",
  phrase: "يتشرفان بدعوتكم لحضور حفل زفاف",
  poem: [
    "اليوم نعلن للناس فرحتنا",
    "في يوم تكتمل فيه سعادتنا",
    "وبكل الحب نبث لهم رسالتنا",
    "فأهلاً بمن جاء ولبّى دعوتنا",
  ],
  ivory: "#FAF7F2",
  champagne: "#F2EAE0",
  gold: "#B08D57",
  dark: "#2C2520",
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
            backgroundColor: "rgba(255,253,250,0.88)",
            borderColor: `${data.gold}66`,
          }}
        >
          <p className="text-xs tracking-widest mb-2" style={{ color: data.gold }}>
            ✦ بسم الله الرحمن الرحيم ✦
          </p>
          <h1
            className="text-3xl sm:text-5xl font-bold"
            style={{ fontFamily: "'Aref Ruqaa', serif", color: data.gold }}
          >
            {data.title}
          </h1>

          <div
            className="my-7 p-5 rounded-xl border"
            style={{
              backgroundColor: `${data.champagne}80`,
              borderColor: `${data.gold}35`,
            }}
          >
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
              <span
                className="text-3xl sm:text-5xl font-bold"
                style={{ fontFamily: "'Aref Ruqaa', serif" }}
              >
                {data.groom}
              </span>
              <span className="text-2xl" style={{ color: data.gold }}>
                &amp;
              </span>
              <span
                className="text-3xl sm:text-5xl font-bold"
                style={{ fontFamily: "'Aref Ruqaa', serif" }}
              >
                {data.bride}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="p-2.5 rounded-lg bg-white/75 border border-[#B08D57]/20">
                <span className="block text-xs opacity-70">والد العريس</span>
                <span className="font-medium">{data.groomDad}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-white/75 border border-[#B08D57]/20">
                <span className="block text-xs opacity-70">والد العروس</span>
                <span className="font-medium">{data.brideDad}</span>
              </div>
            </div>
          </div>

          <p
            className="text-lg sm:text-xl font-medium mb-4"
            style={{ fontFamily: "'Amiri', serif" }}
          >
            {data.phrase}
          </p>

          <div
            className="space-y-2 text-lg sm:text-2xl my-5"
            style={{ fontFamily: "'Amiri', serif" }}
          >
            {data.poem.map((line: string, i: number) => (
              <p key={i}>{line}</p>
            ))}
          </div>

          <div
            className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 px-5 py-2.5 rounded-full border bg-white text-sm font-medium"
            style={{ borderColor: `${data.gold}66` }}
          >
            <span>📅 {dateText}</span>
            <span>•</span>
            <span>⏰ {data.time}</span>
          </div>

          <div className="mt-6">
            <a
              href="#countdown"
              className="inline-block px-6 py-2.5 rounded-full text-sm font-medium text-white shadow"
              style={{ backgroundColor: data.gold }}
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
            backgroundColor: "rgba(255,253,250,0.9)",
            borderColor: `${data.gold}66`,
          }}
        >
          <h2
            className="text-3xl sm:text-5xl font-bold"
            style={{ fontFamily: "'Aref Ruqaa', serif", color: data.gold }}
          >
            ليلة العمر
          </h2>
          <p className="mt-2 text-lg" style={{ fontFamily: "'Amiri', serif" }}>
            {data.groom} &amp; {data.bride}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 my-8">
            {units.map((u) => (
              <div
                key={u.label}
                className="rounded-xl border bg-white py-5 px-3 shadow-sm"
                style={{ borderColor: `${data.gold}45` }}
              >
                <div
                  className="text-3xl sm:text-5xl font-bold tabular-nums"
                  style={{ color: data.gold }}
                >
                  {String(u.val).padStart(2, "0")}
                </div>
                <div className="mt-1.5 text-sm opacity-80">{u.label}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-right text-sm">
            <div
              className="p-3.5 rounded-xl border bg-white/75"
              style={{ borderColor: `${data.gold}35` }}
            >
              📅 {dateText}
            </div>
            <div
              className="p-3.5 rounded-xl border bg-white/75"
              style={{ borderColor: `${data.gold}35` }}
            >
              ⏰ الساعة {data.time}
            </div>
            <div
              className="p-3.5 rounded-xl border bg-white/75"
              style={{ borderColor: `${data.gold}35` }}
            >
              🏛️ {data.venue}
            </div>
            <div
              className="p-3.5 rounded-xl border bg-white/75"
              style={{ borderColor: `${data.gold}35` }}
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
                                     
