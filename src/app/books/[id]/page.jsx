const URDU_FONT = "'Jameel Noori Nastaleeq', serif";

/* Render free tier so jata hai, isliye retry */
async function getBook(id) {
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(
        `https://f-backend-vdi1.onrender.com/api/books/${id}`,
        { cache: "no-store" }
      );
      if (!res.ok) throw new Error("bad response");
      const data = await res.json();
      return data.book || null;
    } catch {
      await new Promise((r) => setTimeout(r, 2000));
    }
  }
  return null;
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

export default async function BookDetail({ params }) {
  const { id } = await params;

  const book = await getBook(id);

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center text-lg px-4 text-center">
        کتاب نہیں مل سکی، تھوڑی دیر بعد دوبارہ کوشش کریں۔
      </div>
    );
  }

  const fileId = getFileId(book.pdf || "");

  const embedUrl = `https://drive.google.com/file/d/${fileId}/preview`;
  const viewUrl = `https://drive.google.com/file/d/${fileId}/view`;
  const downloadUrl = `https://drive.google.com/uc?export=download&id=${fileId}`;

  return (
    <div className="min-h-screen bg-[#fdfaf3] px-2 sm:px-4 py-4">
      <div className="w-full max-w-6xl mx-auto bg-white rounded-2xl shadow-sm overflow-hidden">
        {/* Title */}
        <div className="p-4 sm:p-6">
          <h1
            className="text-3xl sm:text-4xl text-[#8b6b1b] leading-[60px]"
            style={{ fontFamily: URDU_FONT }}
          >
            {book.title}
          </h1>
        </div>

        <div className="px-2 sm:px-4 pb-4">
          {fileId ? (
            <>
              {/* MOBILE: Drive iframe third-party cookies ki wajah se
                  fail hota hai, isliye seedha alag tab me kholne ka button */}
              <div className="md:hidden rounded-xl bg-[#fdfaf3] border border-[#e8dcb8] p-6 text-center">
                <p
                  className="text-xl text-[#8b6b1b] leading-[2] mb-4"
                  style={{ fontFamily: URDU_FONT }}
                >
                  کتاب پڑھنے کے لیے نیچے بٹن دبائیں
                </p>
                <a
                  href={viewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-[#8b6b1b] hover:bg-[#6f5515] text-white px-6 py-4 rounded-xl text-lg transition"
                >
                  📖 کتاب کھولیں
                </a>
              </div>

              {/* DESKTOP / TABLET: embedded PDF viewer */}
              <iframe
                src={embedUrl}
                title={book.title}
                className="hidden md:block w-full h-[85vh] rounded-xl border-0"
                allow="autoplay"
              />

              {/* Buttons: mobile pe iframe blank ho to ye kaam aayenge */}
              <div className="mt-4 flex flex-col sm:flex-row gap-3">
                <a
                  href={viewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto text-center bg-[#8b6b1b] hover:bg-[#6f5515] text-white px-6 py-3 rounded-xl transition"
                >
                  PDF الگ ٹیب میں کھولیں
                </a>

                <a
                  href={downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto text-center bg-[#c9a227] hover:bg-[#b8911d] text-white px-6 py-3 rounded-xl transition"
                >
                  Download PDF
                </a>
              </div>
            </>
          ) : (
            <p className="text-center text-gray-500 py-10">
              اس کتاب کا PDF لنک درست نہیں ہے۔
            </p>
          )}
        </div>
      </div>
    </div>
  );
}