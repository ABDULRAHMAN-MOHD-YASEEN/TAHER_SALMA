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
  date: "2026-12-24",
  time: "16:30",
  venue: "صالة ميران",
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
  const [data, setData] = useState<WeddingData>(() => {
    try {
      const saved = localStorage.getItem("yassen_wedding_v2");
      return saved ? { ...INITIAL_DATA, ...JSON.parse(saved) } : INITIAL_DATA;
    } catch {
      return INITIAL_DATA;
    }
  });

  const [openSettings, setOpenSettings] = useState<boolean>(false);
  const [left, setLeft] = useState(() => getTimeLeft(data.date, data.time));

  useEffect(() => {
    try {
      localStorage.setItem("yassen_wedding_v2", JSON.stringify(data));
    } catch {}
  }, [data]);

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
      style={{ backgroundColor: data.ivory, color: data.dark, fontFamily: "'Tajawal', sans-serif" }}
    >
      <section
        className="min-h-screen flex items-center justify-center px-4 py-12"
        style={{ background: `radial-gradient(circle at top, ${data.champagne}, ${data.ivory} 75%)` }}
      >
        <div
          className="w-full max-w-2xl rounded-2xl border p-7 sm:p-12 text-center shadow-lg"
          style={{ backgroundColor: "rgba(255,253,250,0.88)", borderColor: `${data.gold}66` }}
        >
          <p className="text-xs tracking-widest mb-2" style={{ color: data.gold }}>✦ بسم الله الرحمن الرحيم ✦</p>
          <h1 className="text-3xl sm:text-5xl font-bold" style={{ fontFamily: "'Aref Ruqaa', serif", color: data.gold }}>
            {data.title}
          </h1>

          <div className="my-7 p-5 rounded-xl border" style={{ backgroundColor: `${data.champagne}80`, borderColor: `${data.gold}35` }}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
              <span className="text-3xl sm:text-5xl font-bold" style={{ fontFamily: "'Aref Ruqaa', serif" }}>{data.groom}</span>
              <span className="text-2xl" style={{ color: data.gold }}>&amp;</span>
              <span className="text-3xl sm:text-5xl font-bold" style={{ fontFamily: "'Aref Ruqaa', serif" }}>{data.bride}</span>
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

          <p className="text-lg sm:text-xl font-medium mb-4" style={{ fontFamily: "'Amiri', serif" }}>{data.phrase}</p>

          <div className="space-y-2 text-lg sm:text-2xl my-5" style={{ fontFamily: "'Amiri', serif" }}>
            {data.poem.map((line: string, i: number) => (
              <p key={i}>{line}</p>
            ))}
          </div>

          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 px-5 py-2.5 rounded-full border bg-white text-sm font-medium" style={{ borderColor: `${data.gold}66` }}>
            <span>📅 {dateText}</span>
            <span>•</span>
            <span>⏰ {data.time}</span>
          </div>

          <div className="mt-6">
            <a href="#countdown" className="inline-block px-6 py-2.5 rounded-full text-sm font-medium text-white shadow" style={{ backgroundColor: data.gold }}>
              العدّاد التنازلي والتفاصيل ↓
            </a>
          </div>
        </div>
      </section>

      <section
        id="countdown"
        className="min-h-screen flex items-center justify-center px-4 py-12"
        style={{ background: `linear-gradient(180deg, ${data.ivory}, ${data.champagne}, ${data.ivory})` }}
      >
        <div
          className="w-full max-w-2xl rounded-2xl border p-7 sm:p-12 text-center shadow-lg"
          style={{ backgroundColor: "rgba(255,253,250,0.9)", borderColor: `${data.gold}66` }}
        >
          <h2 className="text-3xl sm:text-5xl font-bold" style={{ fontFamily: "'Aref Ruqaa', serif", color: data.gold }}>ليلة العمر</h2>
          <p className="mt-2 text-lg" style={{ fontFamily: "'Amiri', serif" }}>{data.groom} &amp; {data.bride}</p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 my-8">
            {units.map((u) => (
              <div key={u.label} className="rounded-xl border bg-white py-5 px-3 shadow-sm" style={{ borderColor: `${data.gold}45` }}>
                <div className="text-3xl sm:text-5xl font-bold tabular-nums" style={{ color: data.gold }}>
                  {String(u.val).padStart(2, "0")}
                </div>
                <div className="mt-1.5 text-sm opacity-80">{u.label}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-right text-sm">
            <div className="p-3.5 rounded-xl border bg-white/75" style={{ borderColor: `${data.gold}35` }}>📅 {dateText}</div>
            <div className="p-3.5 rounded-xl border bg-white/75" style={{ borderColor: `${data.gold}35` }}>⏰ الساعة {data.time}</div>
            <div className="p-3.5 rounded-xl border bg-white/75" style={{ borderColor: `${data.gold}35` }}>🏛️ {data.venue}</div>
            <div className="p-3.5 rounded-xl border bg-white/75" style={{ borderColor: `${data.gold}35` }}>📍 {data.address}</div>
          </div>
        </div>
      </section>

      <button
        type="button"
        onClick={() => setOpenSettings(true)}
        className="fixed bottom-4 left-4 z-40 px-4 py-2.5 rounded-full text-xs font-medium shadow-lg border bg-[#FFFDF9]"
        style={{ borderColor: `${data.gold}70` }}
      >
        ⚙️ تعديل الدعوة
      </button>

      {openSettings && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div onClick={() => setOpenSettings(false)} className="fixed inset-0 bg-black/40" />
          <aside className="relative z-10 w-full max-w-md bg-[#FFFDF9] h-full overflow-y-auto p-5 space-y-3 text-sm shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b">
              <span className="font-bold text-base">تعديل بيانات الدعوة</span>
              <button type="button" onClick={() => setOpenSettings(false)} className="px-2 py-1 text-base">✕</button>
            </div>
            <label className="block">العنوان الرئيسي
              <input className="mt-1 w-full border rounded-lg px-3 py-2 bg-white" value={data.title} onChange={(e) => setData({ ...data, title: e.target.value })} />
            </label>
            <div className="grid grid-cols-2 gap-2">
              <label className="block">العريس
                <input className="mt-1 w-full border rounded-lg px-3 py-2 bg-white" value={data.groom} onChange={(e) => setData({ ...data, groom: e.target.value })} />
              </label>
              <label className="block">العروس
                <input className="mt-1 w-full border rounded-lg px-3 py-2 bg-white" value={data.bride} onChange={(e) => setData({ ...data, bride: e.target.value })} />
              </label>
            </div>
            <label className="block">والد العريس
              <input className="mt-1 w-full border rounded-lg px-3 py-2 bg-white" value={data.groomDad} onChange={(e) => setData({ ...data, groomDad: e.target.value })} />
            </label>
            <label className="block">والد العروس
              <input className="mt-1 w-full border rounded-lg px-3 py-2 bg-white" value={data.brideDad} onChange={(e) => setData({ ...data, brideDad: e.target.value })} />
            </label>
            <div className="grid grid-cols-2 gap-2">
              <label className="block">التاريخ
                <input type="date" className="mt-1 w-full border rounded-lg px-3 py-2 bg-white" value={data.date} onChange={(e) => setData({ ...data, date: e.target.value })} />
              </label>
              <label className="block">الوقت
                <input type="time" className="mt-1 w-full border rounded-lg px-3 py-2 bg-white" value={data.time} onChange={(e) => setData({ ...data, time: e.target.value })} />
              </label>
            </div>
            <label className="block">الصالة
              <input className="mt-1 w-full border rounded-lg px-3 py-2 bg-white" value={data.venue} onChange={(e) => setData({ ...data, venue: e.target.value })} />
            </label>
            <label className="block">العنوان
              <input className="mt-1 w-full border rounded-lg px-3 py-2 bg-white" value={data.address} onChange={(e) => setData({ ...data, address: e.target.value })} />
            </label>
            <label className="block">الأبيات (كل سطر بيت)
              <textarea rows={4} className="mt-1 w-full border rounded-lg px-3 py-2 bg-white" value={data.poem.join("\n")} onChange={(e) => setData({ ...data, poem: e.target.value.split("\n") })} />
            </label>
            <button
              type="button"
              onClick={() => {
                setData(INITIAL_DATA);
                localStorage.removeItem("yassen_wedding_v2");
              }}
              className="w-full py-2.5 rounded-lg border text-xs font-medium"
            >
              ↺ استعادة الافتراضي
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}

export default App;
                                                                                                    
