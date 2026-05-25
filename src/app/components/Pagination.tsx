"use client";

export const Pagination = ({page, totalPages, setPage,}: {page: number; totalPages: number; setPage: React.Dispatch<React.SetStateAction<number>>;}) => {
  
    const pages: number[] = [];

  for (let i = 1; i <= 3 && i <= totalPages; i++) {
    pages.push(i);
  }

  pages.push(page);

  for (let i = totalPages - 2; i <= totalPages; i++) {
    if (i >= 1) {
      pages.push(i);
    }
  }

  const uniquePages = Array.from(new Set(pages)).sort((a, b) => a - b);

  return (
    <div className="Pagination">
      <button
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      >
        Anterior
      </button>

      {uniquePages.map((p) => (
        <button
          key={p}
          onClick={() => setPage(p)}
          className={p === page ? "activePage" : ""}
        >
          {p}
        </button>
      ))}

      <button
        disabled={page === totalPages}
        onClick={() => setPage(page + 1)}
      >
        Siguiente
      </button>
    </div>
  );
};