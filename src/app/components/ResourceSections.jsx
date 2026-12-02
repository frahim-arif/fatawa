
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  BookOpen,
  BookMarked,
  Newspaper,
  Library,
  FileText,
  Users,
  Sparkles,
  Heart,
  ChevronLeft,
} from "lucide-react";

const font = "'Jameel Noori Nastaleeq', serif";

const SECTIONS = [
  {
    href: "/books",
    badge: "علمی ذخیرہ",
    title: "اسلامی کتب",
    desc: "مستند اسلامی کتب اور اکابر علماء کی تصانیف",
    icon: BookOpen,
    grad: "from-[#7ED084] to-[#3F9A47]",
  },
  {
    href: "/majameen",
    badge: "علمی و تحقیقی",
    title: "مضامین و مقالات",
    desc: "دینی، فقہی، اصلاحی اور تحقیقی مضامین",
    icon: Newspaper,
    grad: "from-[#F5D76E] to-[#C99A1E]",
  },
  {
    href: "/asked-questions",
    badge: "شرعی رہنمائی",
    title: "لوگوں کے سوالات",
    desc: "مختلف دینی مسائل کے مستند جوابات",
    icon: Users,
    grad: "from-[#5FC3A5] to-[#2A8F77]",
  },
  {
    href: "/40-hadith-free",
    badge: "احادیث نبویہ",
    title: "40 احادیث",
    desc: "چالیس احادیث مبارکہ کا مجموعہ",
    icon: BookMarked,
    grad: "from-[#8FD3A0] to-[#2F8F4A]",
  },
  {
    href: "/masnoon-duayee",
    badge: "اذکار و دعائیں",
    title: "مسنون دعائیں",
    desc: "قرآن و سنت سے ثابت مسنون دعائیں",
    icon: Heart,
    grad: "from-[#F0B27A] to-[#D4772C]",
  },
];

export default function ResourceSections() {
  return (
    <section
      dir="rtl"
      className="px-3 mt-6 space-y-5"
      style={{ fontFamily: font }}
    >
      {/* MAIN HEADING */}
      <div className="text-center mb-5">
        <h2
          className="text-[#287A35]"
          style={{ fontSize: "30px", lineHeight: "52px" }}
        >
          علمی و دینی ذخیرہ
        </h2>

        <p
          className="text-[#888]"
          style={{ fontSize: "16px", lineHeight: "30px" }}
        >
          مستند اسلامی تعلیمات اور علمی رہنمائی کا خزانہ
        </p>
      </div>

      {/* FEATURED SECTION */}
      <div className="space-y-3">
        {SECTIONS.slice(0, 2).map((item, i) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <Link
                href={item.href}
                className="group relative flex items-center gap-4 overflow-hidden rounded-3xl border border-white bg-gradient-to-br from-white via-[#F5FAF5] to-[#EAF5EA] p-4 shadow-[0_8px_24px_-8px_rgba(40,122,53,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_-8px_rgba(40,122,53,0.4)] active:scale-[0.98]"
              >
                <span className="absolute bottom-0 right-0 h-[3px] w-10 rounded-full bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />

                <span
                  className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-[1.4rem] bg-gradient-to-br ${item.grad} text-white shadow-lg`}
                >
                  <Icon size={30} />
                </span>

                <div className="min-w-0 flex-1">
                  <span
                    className="inline-block rounded-full bg-[#EAF5EA] px-3 text-[#287A35]"
                    style={{ fontSize: "14px", lineHeight: "26px" }}
                  >
                    {item.badge}
                  </span>

                  <p
                    className="text-[#2B2B2B]"
                    style={{ fontSize: "26px", lineHeight: "44px" }}
                  >
                    {item.title}
                  </p>

                  <p
                    className="text-[#888]"
                    style={{ fontSize: "15px", lineHeight: "24px" }}
                  >
                    {item.desc}
                  </p>
                </div>

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF7EE] text-[#287A35] transition-transform duration-300 group-hover:-translate-x-1">
                  <ChevronLeft size={20} />
                </span>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* OTHER RESOURCES */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <h3
            className="text-[#2B2B2B] whitespace-nowrap"
            style={{ fontSize: "25px", lineHeight: "42px" }}
          >
            مزید دینی مواد
          </h3>
          <span className="flex-1 h-px bg-gradient-to-l from-[#D4AF37] to-transparent" />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SECTIONS.slice(2).map((item, i) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <Link
                  href={item.href}
                  className="group relative flex h-full items-start gap-3 overflow-hidden rounded-3xl border border-[#E8F1E8] bg-white p-4 shadow-[0_8px_24px_-8px_rgba(40,122,53,0.18)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:scale-[0.98]"
                >
                  <span className="absolute bottom-0 right-0 h-[3px] w-10 rounded-full bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />

                  <span
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${item.grad} text-white shadow-md`}
                  >
                    <Icon size={26} />
                  </span>

                  <div className="min-w-0 flex-1">
                    <p
                      className="text-[#2B2B2B]"
                      style={{ fontSize: "22px", lineHeight: "38px" }}
                    >
                      {item.title}
                    </p>

                    <p
                      className="text-[#888]"
                      style={{ fontSize: "14px", lineHeight: "25px" }}
                    >
                      {item.desc}
                    </p>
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
