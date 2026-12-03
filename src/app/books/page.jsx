import Link from "next/link";
import { BookOpen } from "lucide-react";

const URDU_FONT = "'Jameel Noori Nastaleeq', serif";

/* Render free tier so jata hai, isliye retry */
async function getBooks() {
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(
        "https://f-backend-vdi1.onrender.com/api/books",
        { cache: "no-store" }
      );
      if (!res.ok) throw new Error("bad response");
      const data = await res.json();
      return data.books || [];
    } catch {
      await new Promise((r) => setTimeout(r, 2000));
    }
  }
  return [];
}

function getFileId(pdf = "") {
  if (pdf.includes("/d/")) {
    return pdf.split("/d/")[1]?.split("/")[0] || "";
  }
  if (pdf.includes("id=")) {
    try {
      return new URLSearchParams(pdf.split("?")[1]).get("id") || "";
    } catch {
      return "";
    }
  }
  return "";
}

function getCover(book) {
  if (book.image) return book.image;
  const fileId = getFileId(book.pdf || "");
  return fileId
    ? `https://drive.google.com/thumbnail?id=${fileId}&sz=w400`
    : "";
}

export default async function BooksPage() {
  const books = await getBooks();

  return (
    <div className="min-h-screen bg-[#fdfaf3] px-2 py-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h1
          className="text-4xl text-[#8b6b1b]"
          style={{ fontFamily: URDU_FONT }}
        >
          📚 اسلامی کتب
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Read & Download Islamic Books
        </p>
      </div>

      {books.length === 0 && (
        <p className="text-center text-gray-500">
          کتب لوڈ نہیں ہو سکیں، تھوڑی دیر بعد دوبارہ کوشش کریں۔
        </p>
      )}

      {/* Books Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 w-full max-w-6xl mx-auto">
        {books.map((book) => {
          const cover = getCover(book);

          return (
            <Link
              key={book._id}
              href={`/books/${book._id}`}
              aria-label={book.title}
              className="block w-full bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition"
            >
              {/* Cover: icon peeche, image upar.
                  Image fail ho to icon dikhta rahega */}
              <div className="relative w-full h-64 bg-[#EAF5EA] overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <BookOpen size={48} className="text-[#75C178]" />
                </div>

                {cover && (
                  <img
                    src={cover}
                    alt=""
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )}
              </div>

              {/* Content */}
              <div className="p-4">
                <h2
                  className="text-[24px] text-[#8b6b1b] leading-9"
                  style={{ fontFamily: URDU_FONT }}
                >
                  {book.title}
                </h2>

                {/* <a> ke andar <button> invalid hai, isliye div */}
                <div className="mt-4 w-full bg-[#c9a227] text-white py-3 rounded-xl text-sm text-center">
                  Read Book
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}