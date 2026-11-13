import { useLoaderData, useLocation, useNavigate } from "react-router-dom";

function Pagination() {
  const { pagination } = useLoaderData();
  const { page, pageCount } = pagination;

  const pages = Array.from({ length: pageCount }, (_, i) => i + 1);

  const { pathname, search } = useLocation();
  const navigate = useNavigate();

  const handlePageChange = (pageNumber) => {
    const newSearch = new URLSearchParams(search);
    newSearch.set("page", pageNumber);
    navigate(`${pathname}?${newSearch.toString()}`);
  };

  if (pageCount <= 1) {
    return null;
  }

  return (
    <>
      <button disabled={page === 1} onClick={() => handlePageChange(page - 1)}>
        Prev
      </button>

      {pages.map((p) => (
        <button
          key={p}
          className={p === page ? "border" : ""}
          disabled={p === page}
          onClick={() => handlePageChange(p)}
        >
          {p}
        </button>
      ))}

      <button
        disabled={page === pageCount}
        onClick={() => handlePageChange(page + 1)}
      >
        Next
      </button>
    </>
  );
}

export default Pagination;
