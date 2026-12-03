"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Layers,
  ArrowLeft,
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  Eye,
} from "lucide-react";

/* ek baar me kitni books dikhani hain */
const PAGE_SIZE = 5;

const URDU_FONT = "'Jameel Noori Nastaleeq', serif";

/* header ke peeche halka Islamic star pattern */
const STAR_PATTERN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56' viewBox='0 0 56 56'%3E%3Cg fill='none' stroke='%23E2C46B' stroke-opacity='0.13' stroke-width='1'%3E%3Crect x='14' y='14' width='28' height='28'/%3E%3Crect x='14' y='14' width='28' height='28' transform='rotate(45 28 28)'/%3E%3C/g%3E%3C/svg%3E\")";

/* ================= TABS ================= */

const TABS = [
  { key: "new", label: "نئی کتب" },
  { key: "popular", label: "زیادہ پڑھی گئی کتب" },
];

/* ================= HELPERS ================= */

/* "zyada padhi gayi" ke liye jo bhi count field aapke backend me ho */
const getReads = (book) =>
  Number(
    book.views ?? book.reads ?? book.readCount ?? book.downloads ?? 0
  ) || 0;

/* naya pehle: createdAt ho to wo, warna Mongo _id (usme time hota hai) */
const byNewest = (a, b) => {
  if (a.createdAt && b.createdAt) {
    return new Date(b.createdAt) - new Date(a.createdAt);
  }
  return String(b._id).localeCompare(String(a._id));
};

const getCover = (book) => {
  if (book.image) return book.image;

  const pdf = book.pdf || "";
  let fileId = "";

  if (pdf.includes("/d/")) {
    fileId = pdf.split("/d/")[1]?.split("/")[0] || "";
  } else if (pdf.includes("id=")) {
    try {
      fileId = new URLSearchParams(pdf.split("?")[1]).get("id") || "";
    } catch {
      fileId = "";
    }
  }

  return fileId
    ? `https://drive.google.com/thumbnail?id=${fileId}&sz=w400`
    : "";
};

export default function LatestBooksList() {
  const [books, setBooks] = useState([]);
  const [tab, setTab] = useState("new");
  const [visible, setVisible] = useState(PAGE_SIZE);

  /* =====================================================
     SLOW GREEN BORDER ANIMATION
  ===================================================== */

  useEffect(() => {
    const style = document.createElement("style");

    style.innerHTML = `
      @keyframes slow-spin {
        from { transform: rotate(0deg); }
        to   { transform: rotate(360deg); }
      }

      .animate-slow-spin {
        animation: slow-spin 10s linear infinite;
      }

      @media (prefers-reduced-motion: reduce) {
        .animate-slow-spin { animation: none; }
      }
    `;

    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  /* =====================================================
     FETCH BOOKS  (Render sleep ke liye 3 baar retry)
  ===================================================== */

  useEffect(() => {
    let cancelled = false;

    async function load() {
      for (let i = 0; i < 3; i++) {
        try {
          const res = await fetch(
            "https://f-backend-vdi1.onrender.com/api/books"
          );
          if (!res.ok) throw new Error("bad response");
          const data = await res.json();
          if (!cancelled) setBooks(data.books || []);
          return;
        } catch {
          await new Promise((r) => setTimeout(r, 2000));
        }
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  /* =====================================================
     SORTED LISTS
  ===================================================== */

  const sortedBooks = useMemo(() => {
    const newest = [...books].sort(byNewest);

    if (tab === "popular") {
      /* sort stable hai, barabar reads par naya pehle rahega */
      return [...newest].sort((a, b) => getReads(b) - getReads(a));
    }

    return newest;
  }, [books, tab]);

  const switchTab = (key) => {
    setTab(key);
    setVisible(PAGE_SIZE); /* tab badalne par dobara 5 se shuru */
  };

  if (!books.length) return null;

  const shownBooks = sortedBooks.slice(0, visible);
  const hasMore = visible < sortedBooks.length;
  const canCollapse = !hasMore && sortedBooks.length > PAGE_SIZE;

  /* =====================================================
     UI
  ===================================================== */

  return (
    <section className="w-full px-2 pb-5 mt-7 relative z-10">
      <div
        className="
          relative
          overflow-hidden
          border
          border-[#C6E2C8]
          bg-[#F5FAF5]
          shadow-[0_8px_28px_rgba(0,0,0,0.10)]
        "
      >
        {/* =================================================
            HEADER  (deep emerald + gold + bronze tabs)
        ================================================= */}

        <div
          className="
            relative
            px-3
            sm:px-4
            pt-6
            pb-6
            text-center
            bg-gradient-to-br
            from-[#0B2E22]
            via-[#0F3D2E]
            to-[#14573F]
          "
        >
          {/* faint islamic star pattern */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{ backgroundImage: STAR_PATTERN }}
          />

          {/* soft gold glow behind the title */}
          <div
            aria-hidden="true"
            className="
              absolute
              left-1/2
              top-[58%]
              -translate-x-1/2
              -translate-y-1/2
              w-[70%]
              h-24
              rounded-full
              bg-[#E2C46B]/10
              blur-2xl
              pointer-events-none
            "
          />

          {/* gold hairline on top */}
          <div
            className="
              absolute
              top-0
              left-0
              right-0
              h-[3px]
              bg-gradient-to-r
              from-transparent
              via-[#F0D58A]
              to-transparent
            "
          />

          {/* ---------- [ LEFT TAB ] [ RIGHT TAB ] ---------- */}
          <div
            dir="ltr"
            role="tablist"
            className="
              relative
              mx-auto
              grid
              grid-cols-2
              gap-1
              w-full
              max-w-[420px]
              p-1
              border
              border-[#E2C46B]/50
              bg-black/25
              shadow-[inset_0_1px_6px_rgba(0,0,0,0.35)]
            "
          >
            <TabButton
              active={tab === "new"}
              onClick={() => switchTab("new")}
              label={TABS[0].label}
            />

            <TabButton
              active={tab === "popular"}
              onClick={() => switchTab("popular")}
              label={TABS[1].label}
            />
          </div>

          <h2
            className="
              relative
              mt-5
              text-[26px]
              leading-[2]
              font-bold
              bg-gradient-to-b
              from-[#FFF4CF]
              to-[#E2C46B]
              bg-clip-text
              text-transparent
            "
            style={{ fontFamily: URDU_FONT, direction: "rtl" }}
          >
            {tab === "new" ? "تازہ ترین اسلامی کتب" : "سب سے زیادہ پڑھی گئی کتب"}
          </h2>

          <p
            className="relative text-xs text-[#BFE3CB]"
            style={{ fontFamily: URDU_FONT, direction: "rtl" }}
          >
            اسلامی مطالعہ کے لیے منتخب کتب
          </p>

          {/* gold fade line at the bottom */}
          <div
            className="
              absolute
              bottom-0
              left-0
              right-0
              h-px
              bg-gradient-to-r
              from-transparent
              via-[#E2C46B]/80
              to-transparent
            "
          />
        </div>

        {/* =================================================
            BOOK LIST  (cover = right, name = left)
        ================================================= */}

        <ul className="flex flex-col gap-2 p-2 sm:p-3">
          {shownBooks.map((book) => {
            const cover = getCover(book);
            const reads = getReads(book);

            return (
              <li key={`${tab}-${book._id}`}>
                <Link
                  href={`/books/${book._id}`}
                  dir="ltr"
                  className="
                    group
                    relative
                    flex
                    flex-row-reverse
                    items-center
                    gap-3
                    overflow-hidden
                    border
                    border-[#C6E2C8]
                    bg-white
                    p-2
                    shadow-[0_2px_8px_rgba(0,0,0,0.06)]
                    transition-all
                    duration-300
                    hover:border-[#75C178]
                    hover:bg-[#F0F9F0]
                    hover:shadow-[0_6px_16px_rgba(0,0,0,0.12)]
                    focus-visible:outline
                    focus-visible:outline-2
                    focus-visible:outline-[#2F6B3A]
                  "
                >
                  {/* green edge accent on the cover side */}
                  <span
                    className="
                      absolute
                      right-0
                      top-0
                      bottom-0
                      w-[3px]
                      bg-[#75C178]
                      transition-all
                      duration-300
                      group-hover:w-[5px]
                      group-hover:bg-[#2F6B3A]
                    "
                  />

                  {/* ---------- COVER (RIGHT) ---------- */}
                  <div className="relative shrink-0 w-[58px] h-[80px] mx-1">
                    <div
                      className="
                        absolute
                        inset-0
                        bg-[conic-gradient(from_0deg,#63B56A,#C6E2C8,#75C178,#63B56A,#EAF5EA)]
                        animate-slow-spin
                      "
                    />

                    <div className="absolute inset-[2px] overflow-hidden bg-[#EAF5EA]">
                      {/* icon hamesha peeche, image upar.
                          Image fail ho to icon dikhta rahega */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <BookOpen size={24} className="text-[#75C178]" />
                      </div>

                      {cover && (
                        <img
                          src={cover}
                          alt=""
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                          className="
                            absolute
                            inset-0
                            w-full
                            h-full
                            object-cover
                            transition-transform
                            duration-500
                            group-hover:scale-105
                          "
                        />
                      )}

                      <div
                        className="
                          absolute
                          inset-0
                          bg-gradient-to-t
                          from-black/15
                          via-transparent
                          to-transparent
                          pointer-events-none
                        "
                      />
                    </div>
                  </div>

                  {/* ---------- NAME (LEFT of cover) ---------- */}
                  <div className="flex-1 min-w-0 pr-1">
                    <h3
                      className="
                        text-[15px]
                        leading-[2]
                        text-[#2B2B2B]
                        line-clamp-2
                        transition-colors
                        duration-300
                        group-hover:text-[#2F6B3A]
                      "
                      style={{ fontFamily: URDU_FONT, direction: "rtl" }}
                    >
                      {book.title}
                    </h3>

                    {book.author && (
                      <p
                        className="text-[11px] text-[#63B56A] line-clamp-1"
                        style={{ fontFamily: URDU_FONT, direction: "rtl" }}
                      >
                        {book.author}
                      </p>
                    )}

                    {/* sirf "زیادہ پڑھی گئی" tab me, jab count maujood ho */}
                    {tab === "popular" && reads > 0 && (
                      <p
                        className="mt-0.5 flex items-center justify-end gap-1 text-[11px] text-[#7B4B2A]"
                        style={{ direction: "rtl" }}
                      >
                        <Eye size={12} />
                        <span>{reads}</span>
                      </p>
                    )}
                  </div>

                  {/* ---------- ARROW (far LEFT) ---------- */}
                  <span
                    className="
                      shrink-0
                      flex
                      items-center
                      justify-center
                      w-8
                      h-8
                      border
                      border-[#C6E2C8]
                      bg-[#EAF5EA]
                      text-[#63B56A]
                      transition-all
                      duration-300
                      group-hover:bg-[#2F6B3A]
                      group-hover:border-[#2F6B3A]
                      group-hover:text-white
                      group-hover:-translate-x-1
                    "
                  >
                    <ChevronLeft size={18} />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* =================================================
            MORE / LESS + VIEW ALL
        ================================================= */}

        <div className="flex flex-wrap items-center justify-center gap-3 px-3 pt-1 pb-5">
          {hasMore && (
            <button
              type="button"
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="
                inline-flex
                items-center
                gap-2
                border
                border-[#E2C46B]
                bg-gradient-to-b
                from-[#8B5A33]
                to-[#6B4226]
                px-6
                py-2
                text-sm
                text-white
                shadow-[0_3px_12px_rgba(75,45,20,0.30)]
                transition-all
                duration-300
                hover:from-[#9C6840]
                hover:to-[#7B4B2A]
                active:scale-[0.98]
                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-[#6B4226]
              "
              style={{ fontFamily: URDU_FONT, direction: "rtl" }}
            >
              <ChevronDown size={16} />
              <span>مزید کتب</span>
            </button>
          )}

          {canCollapse && (
            <button
              type="button"
              onClick={() => setVisible(PAGE_SIZE)}
              className="
                inline-flex
                items-center
                gap-2
                border
                border-[#6B4226]
                bg-[#F3E8DA]
                px-6
                py-2
                text-sm
                text-[#6B4226]
                transition-all
                duration-300
                hover:bg-[#E9D8C2]
                active:scale-[0.98]
                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-[#6B4226]
              "
              style={{ fontFamily: URDU_FONT, direction: "rtl" }}
            >
              <ChevronUp size={16} />
              <span>کم دکھائیں</span>
            </button>
          )}

          <Link
            href="/books"
            className="
              group
              inline-flex
              items-center
              gap-2
              border
              border-[#E2C46B]
              bg-gradient-to-b
              from-[#14573F]
              to-[#0B2E22]
              px-6
              py-2
              text-sm
              text-[#FFF4CF]
              shadow-[0_3px_12px_rgba(0,0,0,0.20)]
              transition-all
              duration-300
              hover:from-[#1B6B4D]
              hover:to-[#0F3D2E]
            "
            style={{ fontFamily: URDU_FONT, direction: "rtl" }}
          >
            <Layers size={16} />
            <span>تمام کتب دیکھیں</span>
            <ArrowLeft
              size={15}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* =====================================================
   BRONZE SEGMENTED TAB
   active   = bronze gradient + gold border
   inactive = transparent, cream text
===================================================== */

function TabButton({ active, onClick, label }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`
        min-w-0
        border
        px-2
        sm:px-4
        py-1.5
        text-[13px]
        sm:text-sm
        leading-[2]
        whitespace-nowrap
        transition-all
        duration-300
        focus-visible:outline
        focus-visible:outline-2
        focus-visible:outline-offset-1
        focus-visible:outline-[#F0D58A]
        ${
          active
            ? "border-[#F0D58A] bg-gradient-to-b from-[#C9935A] via-[#A5693A] to-[#7B4B2A] text-white shadow-[0_3px_10px_rgba(0,0,0,0.45)]"
            : "border-transparent text-[#EAD9B8] hover:bg-white/10 hover:text-white"
        }
      `}
      style={{ fontFamily: URDU_FONT, direction: "rtl" }}
    >
      {label}
    </button>
  );
}