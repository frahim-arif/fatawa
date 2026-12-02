"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpen, Layers, ArrowLeft, ChevronLeft } from "lucide-react";

/* kitni books list me dikhani hain (baqi "تمام کتب دیکھیں" me) */
const MAX_VISIBLE = 8;

const URDU_FONT = "'Jameel Noori Nastaleeq', serif";

export default function LatestBooksList() {
  const [books, setBooks] = useState([]);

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
     FETCH BOOKS
  ===================================================== */

  useEffect(() => {
    fetch("https://f-backend-vdi1.onrender.com/api/books")
      .then((res) => res.json())
      .then((data) => setBooks(data.books || []))
      .catch(() => setBooks([]));
  }, []);

  if (!books.length) return null;

  /* =====================================================
     BOOK COVER
  ===================================================== */

  const getCover = (book) => {
    if (book.image) return book.image;

    let fileId = "";

    if (book.pdf?.includes("/d/")) {
      fileId = book.pdf.split("/d/")[1]?.split("/")[0];
    } else if (book.pdf?.includes("id=")) {
      try {
        fileId = new URLSearchParams(book.pdf.split("?")[1]).get("id");
      } catch {
        fileId = "";
      }
    }

    return fileId
      ? `https://drive.google.com/thumbnail?id=${fileId}&sz=w400`
      : "";
  };

  const visibleBooks = books.slice(0, MAX_VISIBLE);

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
            HEADER (deep green band)
        ================================================= */}

        <div
          className="
            relative
            px-4
            py-5
            text-center
            bg-gradient-to-b
            from-[#2F6B3A]
            to-[#3F8A4B]
          "
        >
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
              via-[#E2C46B]
              to-transparent
            "
          />

          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#E2C46B]/70" />

            <div
              className="
                flex
                items-center
                justify-center
                w-10
                h-10
                rotate-45
                border
                border-[#E2C46B]
                bg-[#2F6B3A]
              "
            >
              <BookOpen size={20} className="-rotate-45 text-[#E2C46B]" />
            </div>

            <span className="h-px w-10 bg-[#E2C46B]/70" />
          </div>

          <h2
            className="mt-3 text-2xl font-bold text-white"
            style={{ fontFamily: URDU_FONT, direction: "rtl" }}
          >
            تازہ ترین اسلامی کتب
          </h2>

          <p
            className="mt-1 text-xs text-[#DDF0DE]"
            style={{ fontFamily: URDU_FONT, direction: "rtl" }}
          >
            اسلامی مطالعہ کے لیے منتخب کتب
          </p>
        </div>

        {/* =================================================
            BOOK LIST  (cover = right, name = left)
        ================================================= */}

        <ul className="flex flex-col gap-2 p-2 sm:p-3">
          {visibleBooks.map((book) => {
            const cover = getCover(book);

            return (
              <li key={book._id}>
                <Link
                  href={`/books/${book._id}`}
                  /* ltr + flex-row-reverse => pehla child (cover) RIGHT par */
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
                  <div className="relative shrink-0 w-[58px] h-[80px] ml-1 mr-1">
                    {/* animated green frame */}
                    <div
                      className="
                        absolute
                        inset-0
                        bg-[conic-gradient(from_0deg,#63B56A,#C6E2C8,#75C178,#63B56A,#EAF5EA)]
                        animate-slow-spin
                      "
                    />

                    <div className="absolute inset-[2px] overflow-hidden bg-[#EAF5EA]">
                      {cover ? (
                        <img
                          src={cover}
                          alt={book.title}
                          loading="lazy"
                          className="
                            w-full
                            h-full
                            object-cover
                            transition-transform
                            duration-500
                            group-hover:scale-105
                          "
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <BookOpen size={24} className="text-[#75C178]" />
                        </div>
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
            VIEW ALL
        ================================================= */}

        <div className="text-center px-3 pt-1 pb-5">
          <Link
            href="/books"
            className="
              group
              inline-flex
              items-center
              gap-2
              border
              border-[#2F6B3A]
              bg-[#2F6B3A]
              px-6
              py-2
              text-sm
              text-white
              shadow-[0_3px_12px_rgba(0,0,0,0.10)]
              transition-all
              duration-300
              hover:bg-[#3F8A4B]
              hover:border-[#3F8A4B]
              hover:shadow-[0_5px_16px_rgba(47,107,58,0.30)]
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