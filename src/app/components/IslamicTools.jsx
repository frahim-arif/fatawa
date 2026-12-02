"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calculator,
  Scale,
  Calendar,
  Cake,
  Clock,
  Loader2,
  Sparkles,
  ArrowRight,
  ChevronLeft,
  Sunrise,
  Sun,
  Sunset,
  Moon,
  CloudSun,
  Info,
} from "lucide-react";

const font = "'Jameel Noori Nastaleeq', serif";

const HIJRI_MONTHS = [
  "محرم", "صفر", "ربیع الاول", "ربیع الثانی", "جمادی الاول", "جمادی الثانی",
  "رجب", "شعبان", "رمضان", "شوال", "ذوالقعدہ", "ذوالحجہ",
];

const TOOLS = [
  { id: "zakat", icon: Calculator, title: "زکوٰۃ کیلکولیٹر", subtitle: "زکوٰۃ معلوم کریں", grad: "from-[#7ED084] to-[#3F9A47]" },
  { id: "mirath", icon: Scale, title: "میراث کیلکولیٹر", subtitle: "شرعی حصص معلوم کریں", grad: "from-[#F5D76E] to-[#C99A1E]" },
  { id: "hijri-date", icon: Calendar, title: "ہجری تاریخ", subtitle: "تاریخ تبدیل کریں", grad: "from-[#5FC3A5] to-[#2A8F77]" },
  { id: "hijri-age", icon: Cake, title: "ہجری عمر", subtitle: "عمر معلوم کریں", grad: "from-[#F0B27A] to-[#D4772C]" },
  { id: "prayer-times", icon: Clock, title: "نماز کے اوقات", subtitle: "اوقات دیکھیں", grad: "from-[#8FD3A0] to-[#2F8F4A]" },
];

/* ---------- helpers ---------- */

function getHijri(date) {
  const parts = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
    day: "numeric",
    month: "numeric",
    year: "numeric",
  }).formatToParts(date);

  const get = (t) => parseInt(parts.find((p) => p.type === t)?.value, 10);
  return { y: get("year"), m: get("month"), d: get("day") };
}

const to12 = (t) => {
  const [h, m] = String(t).split(" ")[0].split(":");
  const hr = parseInt(h, 10);
  return `${hr % 12 || 12}:${m} ${hr >= 12 ? "PM" : "AM"}`;
};

/* =====================================================
   MAIN
===================================================== */

export default function IslamicTools() {
  const [activeTool, setActiveTool] = useState(null);

  // zakat
  const [cash, setCash] = useState("");
  const [gold, setGold] = useState("");
  const [silver, setSilver] = useState("");
  const [business, setBusiness] = useState("");
  const [receivable, setReceivable] = useState("");
  const [debt, setDebt] = useState("");
  const [nisab, setNisab] = useState("");
  const [zakatResult, setZakatResult] = useState(null);

  // mirath
  const [husband, setHusband] = useState(false);
  const [wife, setWife] = useState(0);
  const [sons, setSons] = useState(0);
  const [daughters, setDaughters] = useState(0);
  const [mother, setMother] = useState(false);
  const [father, setFather] = useState(false);
  const [mirathResult, setMirathResult] = useState("");

  // hijri date
  const [gregorianDate, setGregorianDate] = useState("");
  const [hijriResult, setHijriResult] = useState("");

  // hijri age
  const [birthDate, setBirthDate] = useState("");
  const [ageResult, setAgeResult] = useState("");

  // prayer
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("India");
  const [prayer, setPrayer] = useState(null);
  const [prayerLoading, setPrayerLoading] = useState(false);

  /* ---------- actions ---------- */

  const calculateZakat = () => {
    const total =
      Number(cash || 0) + Number(gold || 0) + Number(silver || 0) +
      Number(business || 0) + Number(receivable || 0);
    const net = total - Number(debt || 0);
    const nisabValue = Number(nisab || 0);

    const belowNisab = nisabValue > 0 && net < nisabValue;
    const zakat = net > 0 && !belowNisab ? net * 0.025 : 0;

    setZakatResult({ total, net, zakat, belowNisab });
  };

  const calculateMirath = () => {
    setMirathResult(
      "میراث کے حصص کا درست حساب کرنے کے لیے تمام ورثاء اور متعلقہ شرعی حالات کی مکمل تفصیل ضروری ہے۔"
    );
  };

  const convertToHijri = () => {
    if (!gregorianDate) {
      setHijriResult("براہ کرم تاریخ منتخب کریں۔");
      return;
    }
    const h = getHijri(new Date(gregorianDate));
    setHijriResult(`${h.d} ${HIJRI_MONTHS[h.m - 1]} ${h.y} ھ`);
  };

  const calculateAge = () => {
    if (!birthDate) {
      setAgeResult("براہ کرم تاریخ پیدائش منتخب کریں۔");
      return;
    }
    const b = getHijri(new Date(birthDate));
    const t = getHijri(new Date());

    let years = t.y - b.y;
    let months = t.m - b.m;
    let days = t.d - b.d;

    if (days < 0) { months -= 1; days += 30; }
    if (months < 0) { years -= 1; months += 12; }

    if (years < 0) {
      setAgeResult("تاریخ پیدائش آج سے پہلے کی ہونی چاہیے۔");
      return;
    }
    setAgeResult(`آپ کی ہجری عمر ${years} سال، ${months} ماہ اور ${days} دن ہے۔`);
  };

  const fetchPrayer = async () => {
    if (!city.trim()) {
      setPrayer({ error: "براہ کرم شہر کا نام درج کریں۔" });
      return;
    }
    setPrayerLoading(true);
    setPrayer(null);

    try {
      const res = await fetch(
        `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(
          city.trim()
        )}&country=${encodeURIComponent(country.trim() || "India")}&method=1`
      );
      const data = await res.json();

      if (data.code === 200) {
        setPrayer({ city: city.trim(), t: data.data.timings });
      } else {
        setPrayer({ error: "یہ شہر نہیں ملا۔ انگریزی میں نام لکھیں، مثلاً Guwahati" });
      }
    } catch {
      setPrayer({ error: "انٹرنیٹ یا سرور کا مسئلہ ہے، دوبارہ کوشش کریں۔" });
    } finally {
      setPrayerLoading(false);
    }
  };

  const openTool = (id) => {
    setActiveTool(id);
    setTimeout(() => {
      document.getElementById("tools-top")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  const closeTool = () => setActiveTool(null);

  /* ---------- panels ---------- */

  const renderPanel = () => {
    switch (activeTool) {
      case "zakat":
        return (
          <>
            <div className="grid md:grid-cols-2 gap-4">
              <Field label="نقد رقم" value={cash} onChange={setCash} ph="مثلاً 100000" />
              <Field label="سونے کی موجودہ مالیت" value={gold} onChange={setGold} ph="مثلاً 200000" />
              <Field label="چاندی کی موجودہ مالیت" value={silver} onChange={setSilver} ph="مثلاً 50000" />
              <Field label="کاروباری مال" value={business} onChange={setBusiness} ph="مثلاً 300000" />
              <Field label="قابلِ وصول رقم" value={receivable} onChange={setReceivable} ph="مثلاً 50000" />
              <Field label="قابلِ منہا قرض" value={debt} onChange={setDebt} ph="مثلاً 50000" />
              <div className="md:col-span-2">
                <Field
                  label="نصاب کی مالیت (اختیاری)"
                  value={nisab}
                  onChange={setNisab}
                  ph="چاندی کے نصاب (52.5 تولہ) کی آج کی قیمت"
                />
              </div>
            </div>

            <GoButton onClick={calculateZakat}>زکوٰۃ معلوم کریں</GoButton>

            {zakatResult && (
              <Result>
                <Row label="کل اثاثہ" value={`₹${zakatResult.total.toLocaleString()}`} />
                <Row label="قرض منہا کرنے کے بعد" value={`₹${zakatResult.net.toLocaleString()}`} />
                <div className="mt-4 rounded-2xl bg-white/80 border border-[#D4AF37]/40 p-4">
                  {zakatResult.belowNisab ? (
                    <p className="text-[#8a6d00]" style={{ fontSize: "19px", lineHeight: "34px" }}>
                      آپ کا مال نصاب سے کم ہے، اس لیے زکوٰۃ واجب نہیں۔
                    </p>
                  ) : (
                    <>
                      <p className="text-[#777]" style={{ fontSize: "16px" }}>اندازاً واجب زکوٰۃ</p>
                      <p className="text-4xl font-bold text-[#2F8F4A] mt-1">
                        ₹{zakatResult.zakat.toLocaleString()}
                      </p>
                    </>
                  )}
                </div>
              </Result>
            )}
          </>
        );

      case "mirath":
        return (
          <>
            <div className="grid md:grid-cols-2 gap-4">
              <Check label="شوہر موجود ہے" checked={husband} onChange={setHusband} />
              <Field label="بیویوں کی تعداد" value={wife} onChange={setWife} ph="0" />
              <Field label="بیٹوں کی تعداد" value={sons} onChange={setSons} ph="0" />
              <Field label="بیٹیوں کی تعداد" value={daughters} onChange={setDaughters} ph="0" />
              <Check label="والدہ موجود ہے" checked={mother} onChange={setMother} />
              <Check label="والد موجود ہے" checked={father} onChange={setFather} />
            </div>

            <GoButton onClick={calculateMirath}>میراث کا حساب کریں</GoButton>

            {mirathResult && (
              <Result>
                <p className="text-[#555]" style={{ fontSize: "19px", lineHeight: "36px" }}>
                  {mirathResult}
                </p>
                <p className="text-[#888] mt-3" style={{ fontSize: "15px", lineHeight: "28px" }}>
                  حتمی شرعی حساب کے لیے مستند مفتی صاحب سے رجوع کرنا ضروری ہے۔
                </p>
              </Result>
            )}
          </>
        );

      case "hijri-date":
        return (
          <>
            <DateField value={gregorianDate} onChange={setGregorianDate} />
            <GoButton onClick={convertToHijri}>ہجری تاریخ معلوم کریں</GoButton>

            {hijriResult && (
              <Result>
                <p className="text-[#777]" style={{ fontSize: "16px" }}>ہجری تاریخ</p>
                <p className="text-3xl font-bold text-[#2F8F4A] mt-2" style={{ lineHeight: "52px" }}>
                  {hijriResult}
                </p>
              </Result>
            )}
          </>
        );

      case "hijri-age":
        return (
          <>
            <DateField value={birthDate} onChange={setBirthDate} />
            <GoButton onClick={calculateAge}>عمر معلوم کریں</GoButton>

            {ageResult && (
              <Result>
                <p className="font-bold text-[#2F8F4A]" style={{ fontSize: "22px", lineHeight: "40px" }}>
                  {ageResult}
                </p>
              </Result>
            )}
          </>
        );

      case "prayer-times":
        return (
          <>
            <div className="grid grid-cols-2 gap-3">
              <TextField label="شہر (انگریزی)" value={city} onChange={setCity} ph="Guwahati" />
              <TextField label="ملک (انگریزی)" value={country} onChange={setCountry} ph="India" />
            </div>

            <GoButton onClick={fetchPrayer} disabled={prayerLoading}>
              {prayerLoading ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="w-5 h-5 animate-spin" /> لوڈ ہو رہا ہے...
                </span>
              ) : (
                "نماز کے اوقات دیکھیں"
              )}
            </GoButton>

            {prayer?.error && (
              <p className="mt-5 rounded-2xl bg-red-50 border border-red-100 p-3 text-center text-red-600" style={{ fontSize: "18px" }}>
                {prayer.error}
              </p>
            )}

            {prayer?.t && (
              <div className="mt-6">
                <p className="text-center text-[#333] mb-4" style={{ fontSize: "26px", lineHeight: "44px" }}>
                  {prayer.city}
                </p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  <PrayerCard icon={Moon} name="فجر" time={to12(prayer.t.Fajr)} />
                  <PrayerCard icon={Sunrise} name="طلوعِ آفتاب" time={to12(prayer.t.Sunrise)} />
                  <PrayerCard icon={Sun} name="ظہر" time={to12(prayer.t.Dhuhr)} />
                  <PrayerCard icon={CloudSun} name="عصر" time={to12(prayer.t.Asr)} />
                  <PrayerCard icon={Sunset} name="مغرب" time={to12(prayer.t.Maghrib)} />
                  <PrayerCard icon={Moon} name="عشاء" time={to12(prayer.t.Isha)} />
                </div>
                <p className="text-center text-gray-400 mt-3" style={{ fontSize: "14px" }}>
                  طریقہ: کراچی (حنفی)
                </p>
              </div>
            )}
          </>
        );

      default:
        return null;
    }
  };

  const current = TOOLS.find((t) => t.id === activeTool);

  /* ---------- render ---------- */

  return (
    <section
      id="tools-top"
      dir="rtl"
      className="relative overflow-hidden rounded-[2rem] border border-[#D6EBD8] bg-gradient-to-b from-[#F5FAF5] to-[#E6F3E7] px-3 sm:px-5 py-6 md:py-8 shadow-[0_20px_50px_-20px_rgba(40,122,53,0.35)]"
      style={{ fontFamily: font, scrollMarginTop: "70px" }}
    >
      <AnimatePresence mode="wait" initial={false}>
        {!activeTool ? (
          /* ================= HOME SCREEN ================= */
          <motion.div
            key="home"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.25 }}
          >
            {/* Banner */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#3F9A47] via-[#2F8F4A] to-[#1C6B33] p-5 md:p-7 text-white shadow-[0_14px_34px_-10px_rgba(28,107,51,0.6)]">
              <span className="absolute -top-10 -left-10 h-36 w-36 rounded-full bg-white/10" />
              <span className="absolute -bottom-14 left-16 h-40 w-40 rounded-full bg-[#F5D76E]/15" />

              <div className="relative flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/20 ring-2 ring-[#F5D76E]/70 backdrop-blur">
                  <Sparkles className="h-7 w-7 text-[#F5D76E]" />
                </span>
                <div>
                  <h2 style={{ fontSize: "30px", lineHeight: "50px" }}>اسلامی سہولیات</h2>
                  <p className="text-white/85" style={{ fontSize: "17px", lineHeight: "30px" }}>
                    روزمرہ ضروریات کے لیے مفید اسلامی ٹولز
                  </p>
                </div>
              </div>
            </div>

            {/* App tiles */}
            <div className="mt-5 grid grid-cols-2 lg:grid-cols-5 gap-3 max-w-5xl mx-auto">
              {TOOLS.map((tool, i) => {
                const Icon = tool.icon;
                const lastOdd = i === TOOLS.length - 1;
                return (
                  <motion.button
                    key={tool.id}
                    type="button"
                    onClick={() => openTool(tool.id)}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`group relative flex flex-col items-center rounded-3xl border border-white bg-white p-4 pt-5 text-center shadow-[0_8px_24px_-8px_rgba(40,122,53,0.25)] transition-shadow hover:shadow-[0_14px_30px_-8px_rgba(40,122,53,0.4)] ${
                      lastOdd ? "col-span-2 lg:col-span-1" : ""
                    }`}
                  >
                    <span
                      className={`flex h-16 w-16 items-center justify-center rounded-[1.4rem] bg-gradient-to-br ${tool.grad} text-white shadow-[0_8px_18px_-6px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3`}
                    >
                      <Icon size={30} strokeWidth={2} />
                    </span>
                    <p className="mt-3 text-[#2B2B2B]" style={{ fontSize: "20px", lineHeight: "34px" }}>
                      {tool.title}
                    </p>
                    <p className="text-[#888]" style={{ fontSize: "14px", lineHeight: "24px" }}>
                      {tool.subtitle}
                    </p>
                  </motion.button>
                );
              })}
            </div>

            {/* Note */}
            <div className="mt-5 max-w-3xl mx-auto flex items-start gap-3 rounded-2xl border border-[#D6EBD8] bg-white/80 p-4 text-[#666]" style={{ fontSize: "15px", lineHeight: "28px" }}>
              <Info className="mt-1 h-5 w-5 shrink-0 text-[#C99A1E]" />
              <p>
                ان ٹولز کا مقصد عمومی معلومات اور سہولت فراہم کرنا ہے۔ زکوٰۃ اور میراث کے حتمی شرعی حکم کے لیے مستند علماء کرام سے رجوع کریں۔
              </p>
            </div>
          </motion.div>
        ) : (
          /* ================= TOOL SCREEN ================= */
          <motion.div
            key={activeTool}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ duration: 0.25 }}
            className="max-w-3xl mx-auto"
          >
            {/* App bar */}
            <div className="flex items-center gap-3 rounded-3xl bg-white p-3 shadow-[0_8px_24px_-8px_rgba(40,122,53,0.25)]">
              <button
                type="button"
                onClick={closeTool}
                aria-label="واپس"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EEF7EE] text-[#287A35] transition active:scale-90 hover:bg-[#DFF0E0]"
              >
                <ArrowRight className="h-5 w-5" />
              </button>

              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${current.grad} text-white`}
              >
                <current.icon size={22} />
              </span>

              <div className="min-w-0 flex-1">
                <p className="truncate text-[#2B2B2B]" style={{ fontSize: "22px", lineHeight: "36px" }}>
                  {current.title}
                </p>
                <p className="truncate text-[#888]" style={{ fontSize: "14px", lineHeight: "22px" }}>
                  {current.subtitle}
                </p>
              </div>

              <ChevronLeft className="h-5 w-5 text-[#D4AF37]" />
            </div>

            {/* Content card */}
            <div className="mt-4 overflow-hidden rounded-3xl border border-white bg-white p-5 md:p-7 shadow-[0_14px_36px_-12px_rgba(0,0,0,0.18)]">
              <div className="-mx-5 -mt-5 md:-mx-7 md:-mt-7 mb-5 h-1.5 bg-gradient-to-l from-transparent via-[#D4AF37] to-transparent" />
              {renderPanel()}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* =====================================================
   SMALL PARTS
===================================================== */

const inputCls =
  "w-full rounded-2xl border border-[#D6EBD8] bg-[#F5FAF5] text-[#333] px-4 py-3.5 outline-none transition focus:border-[#75C178] focus:bg-white focus:ring-4 focus:ring-[#75C178]/20";

function Label({ children }) {
  return (
    <label className="block text-[#3f8f46] mb-1 pr-1" style={{ fontSize: "17px", lineHeight: "30px" }}>
      {children}
    </label>
  );
}

function Field({ label, value, onChange, ph }) {
  return (
    <div>
      <Label>{label}</Label>
      <input
        type="number"
        min="0"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={ph}
        className={inputCls}
      />
    </div>
  );
}

function TextField({ label, value, onChange, ph }) {
  return (
    <div>
      <Label>{label}</Label>
      <input
        type="text"
        dir="ltr"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={ph}
        className={inputCls}
      />
    </div>
  );
}

function DateField({ value, onChange }) {
  return (
    <input
      type="date"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={inputCls}
    />
  );
}

function Check({ label, checked, onChange }) {
  return (
    <label
      className={`flex items-center gap-3 rounded-2xl border p-4 cursor-pointer transition ${
        checked
          ? "bg-[#EAF5EA] border-[#75C178]"
          : "bg-[#F5FAF5] border-[#D6EBD8] hover:border-[#75C178]"
      }`}
      style={{ fontSize: "19px" }}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-5 w-5 rounded-md accent-[#2F8F4A]"
      />
      {label}
    </label>
  );
}

function GoButton({ onClick, children, disabled }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      whileTap={{ scale: 0.97 }}
      className="mt-6 w-full rounded-2xl border border-[#D4AF37]/60 bg-gradient-to-br from-[#4DB158] via-[#2F8F4A] to-[#1C6B33] py-3.5 text-white shadow-[0_10px_24px_-8px_rgba(28,107,51,0.7),inset_0_1px_0_rgba(255,255,255,0.3)] transition hover:brightness-110 disabled:opacity-70"
      style={{ fontSize: "22px", lineHeight: "38px" }}
    >
      {children}
    </motion.button>
  );
}

function Result({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-6 rounded-3xl border border-[#C6E2C8] bg-gradient-to-br from-[#EAF5EA] to-[#F7FBF1] p-5 text-center"
    >
      {children}
    </motion.div>
  );
}

function Row({ label, value }) {
  return (
    <p className="text-[#666] mt-2" style={{ fontSize: "19px", lineHeight: "34px" }}>
      {label}: <span className="font-bold text-[#2F8F4A] mr-2">{value}</span>
    </p>
  );
}

function PrayerCard({ icon: Icon, name, time }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-[#D6EBD8] bg-[#F5FAF5] p-4 text-center transition hover:border-[#D4AF37] hover:bg-[#EAF5EA]">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#2F8F4A] shadow-sm">
        <Icon size={20} />
      </span>
      <p className="mt-2 text-[#777]" style={{ fontSize: "18px", lineHeight: "30px" }}>{name}</p>
      <p className="text-xl font-bold text-[#2F8F4A]" style={{ fontFamily: "sans-serif" }}>
        {time}
      </p>
    </div>
  );
}