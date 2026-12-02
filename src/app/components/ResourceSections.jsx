"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  BookOpen,
  BookMarked,
  Newspaper,
  Library,
  FileText,
  Download,
  Megaphone,
  ChevronLeft,
} from "lucide-react";

const font = "'Jameel Noori Nastaleeq', serif";

/* ⚠️ href apne site ke hisab se badal lein.
   Jo section aap ki site mein pehle se hai, us ka object yahan se delete kar dein. */

const MAGAZINES = [
  {
    href: "/magazines/al-dai",
    badge: "عربی ماہنامہ",
    title: "الداعی",
    desc: "عربی اسلامی ماہنامہ",
    icon: BookOpen,
    grad: "from-[#7ED084] to-[#3F9A47]",
  },
  {
    href: "/magazines/al-nahda",
    badge: "عربی سہ ماہی",
    title: "النہضۃ الأدبیۃ",
    desc: "عربی ادبی سہ ماہی مجلہ",
    icon: BookMarked,
    grad: "from-[#F5D76E] to-[#C99A1E]",
  },
  {
    href: "/magazines/darul-uloom",
    badge: "اردو ماہنامہ",
    title: "ماہنامہ دارالعلوم",
    desc: "اردو ماہنامہ ترجمان",
    icon: Newspaper,
    grad: "from-[#5FC3A5] to-[#2A8F77]",
  },
];

const SECTIONS = [
  {
    href: "/research",
    title: "البحوث والمقالات",
    lines: ["المنشورة في مجلة الداعي من 1426هـ", "أرشيفات أعداد المجلة من 1426هـ"],
    icon: FileText,
    grad: "from-[#8FD3A0] to-[#2F8F4A]",
  },
  {
    href: "/articles",
    title: "مقالات و مضامین",
    lines: ["مضامین ماہنامہ دارالعلوم کا موضوع واری بلاگ", "شمارہ جات کا ٹیکسٹ اور پی ڈی ایف آرکائیوز"],
    icon: Library,
    grad: "from-[#F0B27A] to-[#D4772C]",
  },
  {
    href: "/books",
    title: "کتب و رسائل",
    lines: ["پی ڈی ایف ڈاؤن لوڈ کریں"],
    icon: Download,
    grad: "from-[#7ED084] to-[#3F9A47]",
  },
  {
    href: "/news",
    title: "خبریں و اعلانات",
    lines: ["تازہ خبریں اور اہم اطلاعات"],
    icon: Megaphone,
    grad: "from-[#F5D76E] to-[#C99A1E]",
  },
];

export default function ResourceSections() {
  return (
    <section dir="rtl" className="px-3 mt-6 space-y-5" style={{ fontFamily: font }}>
      {/* ---------- MAGAZINES ---------- */}
      <div>
        <h3 className="mb-3 pr-1 text-[#2B2B2B]" style={{ fontSize: "26px", lineHeight: "44px" }}>
          رسائل و جرائد
        </h3>

        <div className="space-y-3">
          {MAGAZINES.map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.href}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <Link
                  href={m.href}
                  className="group relative flex items-center gap-4 overflow-hidden rounded-3xl border border-white bg-gradient-to-br from-white via-[#F5FAF5] to-[#EAF5EA] p-4 shadow-[0_8px_24px_-8px_rgba(40,122,53,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_-8px_rgba(40,122,53,0.4)] active:scale-[0.98]"
                >
                  <span className="absolute bottom-0 right-0 h-[3px] w-10 rounded-full bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />

                  <span
                    className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-[1.4rem] bg-gradient-to-br ${m.grad} text-white shadow-[0_8px_18px_-6px_rgba(0,0,0,0.35)]`}
                  >
                    <Icon size={30} />
                  </span>

                  <div className="min-w-0 flex-1">
                    <span
                      className="inline-block rounded-full bg-[#EAF5EA] px-3 text-[#287A35]"
                      style={{ fontSize: "14px", lineHeight: "26px" }}
                    >
                      {m.badge}
                    </span>
                    <p className="text-[#2B2B2B]" style={{ fontSize: "26px", lineHeight: "44px" }}>
                      {m.title}
                    </p>
                    <p className="text-[#888]" style={{ fontSize: "15px", lineHeight: "24px" }}>
                      {m.desc}
                    </p>
                  </div>

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF7EE] text-[#287A35] transition-transform duration-300 group-hover:-translate-x-1">
                    <ChevronLeft className="h-5 w-5" />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ---------- OTHER SECTIONS ---------- */}
      <div>
        <h3 className="mb-3 pr-1 text-[#2B2B2B]" style={{ fontSize: "26px", lineHeight: "44px" }}>
          مضامین، کتب اور خبریں
        </h3>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {SECTIONS.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.href}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <Link
                  href={s.href}
                  className="group relative flex h-full items-start gap-4 overflow-hidden rounded-3xl border border-white bg-white p-4 shadow-[0_8px_24px_-8px_rgba(40,122,53,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_-8px_rgba(40,122,53,0.4)] active:scale-[0.98]"
                >
                  <span className="absolute bottom-0 right-0 h-[3px] w-10 rounded-full bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />

                  <span
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${s.grad} text-white shadow-[0_8px_18px_-6px_rgba(0,0,0,0.35)]`}
                  >
                    <Icon size={26} />
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="text-[#2B2B2B]" style={{ fontSize: "23px", lineHeight: "40px" }}>
                      {s.title}
                    </p>
                    {s.lines.map((l) => (
                      <p key={l} className="text-[#888]" style={{ fontSize: "15px", lineHeight: "27px" }}>
                        {l}
                      </p>
                    ))}
                  </div>

                  <ChevronLeft className="mt-3 h-5 w-5 shrink-0 text-[#D4AF37] transition-transform duration-300 group-hover:-translate-x-1" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}