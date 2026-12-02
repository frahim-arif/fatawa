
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
  GraduationCap,
  ScrollText,
  Scale,
  ChevronLeft,
} from "lucide-react";

const font = "'Jameel Noori Nastaleeq', serif";

const MAGAZINES = [
  {
    href: "/magazines",
    badge: "دینی و علمی رسائل",
    title: "دینی رسائل و جرائد",
    desc: "علمی، اصلاحی اور دینی رسائل",
    icon: BookOpen,
    grad: "from-[#7ED084] to-[#3F9A47]",
  },
  {
    href: "/books",
    badge: "کتب و تصانیف",
    title: "علمائے دیوبند کی کتب",
    desc: "اکابر علماء کی علمی و تحقیقی تصانیف",
    icon: BookMarked,
    grad: "from-[#F5D76E] to-[#C99A1E]",
  },
  {
    href: "/articles",
    badge: "اردو و عربی مضامین",
    title: "مقالات و مضامین",
    desc: "مستند علمی، فقہی اور اصلاحی مضامین",
    icon: Newspaper,
    grad: "from-[#5FC3A5] to-[#2A8F77]",
  },
];

const SECTIONS = [
  {
    href: "/masail",
    title: "فتاویٰ و مسائل",
    lines: ["روزمرہ کے شرعی مسائل", "فقہ حنفی کی روشنی میں مستند جوابات"],
    icon: Scale,
    grad: "from-[#8FD3A0] to-[#2F8F4A]",
  },
  {
    href: "/research",
    title: "تحقیقی مضامین",
    lines: ["علمی و تحقیقی مقالات", "قرآن، حدیث اور فقہ سے متعلق تحقیقات"],
    icon: FileText,
    grad: "from-[#F0B27A] to-[#D4772C]",
  },
  {
    href: "/ulama",
    title: "اکابر علمائے دیوبند",
    lines: ["علماء و مشائخ کا تعارف", "علمی خدمات اور تصانیف"],
    icon: GraduationCap,
    grad: "from-[#7ED084] to-[#3F9A47]",
  },
  {
    href: "/library",
    title: "اسلامی کتب خانہ",
    lines: ["اردو، عربی اور دیگر کتب", "مستند علمی کتابوں کا ذخیرہ"],
    icon: Library,
    grad: "from-[#F5D76E] to-[#C99A1E]",
  },
  {
    href: "/downloads",
    title: "کتب و رسائل ڈاؤن لوڈ",
    lines: ["پی ڈی ایف کتب اور رسائل", "علمی مواد بآسانی حاصل کریں"],
    icon: Download,
    grad: "from-[#5FC3A5] to-[#2A8F77]",
  },
  {
    href: "/news",
    title: "خبریں و اعلانات",
    lines: ["اہم دینی خبریں", "علمی و اصلاحی اعلانات"],
    icon: Megaphone,
    grad: "from-[#F0B27A] to-[#D4772C]",
  },
];

export default function ResourceSections() {
  return (
    <section
      dir="rtl"
      className="px-3 mt-6 space-y-6"
      style={{ fontFamily: font }}
    >
      {/* رسائل و علمی ذخیرہ */}
      <div>
        <h3
          className="mb-3 pr-1 text-[#2B2B2B]"
          style={{ fontSize: "26px", lineHeight: "44px" }}
        >
          علمی و دینی ذخیرہ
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
                    className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-[1.4rem] bg-gradient-to-br ${m.grad} text-white shadow-lg`}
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

                    <p
                      className="text-[#2B2B2B]"
                      style={{ fontSize: "26px", lineHeight: "44px" }}
                    >
                      {m.title}
                    </p>

                    <p
                      className="text-[#888]"
                      style={{ fontSize: "15px", lineHeight: "24px" }}
                    >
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

      {/* دیگر علمی شعبے */}
      <div>
        <h3
          className="mb-3 pr-1 text-[#2B2B2B]"
          style={{ fontSize: "26px", lineHeight: "44px" }}
        >
          دینی علوم و دیگر شعبے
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
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${s.grad} text-white shadow-lg`}
                  >
                    <Icon size={26} />
                  </span>

                  <div className="min-w-0 flex-1">
                    <p
                      className="text-[#2B2B2B]"
                      style={{ fontSize: "23px", lineHeight: "40px" }}
                    >
                      {s.title}
                    </p>

                    {s.lines.map((l) => (
                      <p
                        key={l}
                        className="text-[#888]"
                        style={{ fontSize: "15px", lineHeight: "27px" }}
                      >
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
