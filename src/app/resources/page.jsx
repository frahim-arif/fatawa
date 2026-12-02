import Link from "next/link";
import { ArrowRight, Library } from "lucide-react";
import ResourceSections from "../components/ResourceSections";

const font = "'Jameel Noori Nastaleeq', serif";

export const metadata = {
  title: "وسائل و مضامین | مسلکِ دیوبند",
  description: "رسائل، مضامین، کتب اور خبروں کا مجموعہ",
};

export default function ResourcesPage() {
  return (
    <main
      dir="rtl"
      className="min-h-screen bg-gradient-to-b from-[#F5FAF5] to-[#E6F3E7] pb-10"
      style={{ fontFamily: font }}
    >
      {/* App bar */}
      <div className="sticky top-0 z-20 px-3 pt-3">
        <div className="flex items-center gap-3 rounded-3xl bg-white/95 p-3 shadow-[0_8px_24px_-8px_rgba(40,122,53,0.25)] backdrop-blur">
          <Link
            href="/"
            aria-label="ہوم پیج"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EEF7EE] text-[#287A35] transition hover:bg-[#DFF0E0] active:scale-90"
          >
            <ArrowRight className="h-5 w-5" />
          </Link>

          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7ED084] to-[#3F9A47] text-white">
            <Library size={22} />
          </span>

          <div className="min-w-0 flex-1">
            <h1 className="truncate text-[#2B2B2B]" style={{ fontSize: "22px", lineHeight: "36px" }}>
              وسائل و مضامین
            </h1>
            <p className="truncate text-[#888]" style={{ fontSize: "14px", lineHeight: "22px" }}>
              رسائل، مضامین، کتب اور خبریں
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-3xl">
        <ResourceSections />
      </div>
    </main>
  );
}