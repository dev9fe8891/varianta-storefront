import { useLoaderData, useLocation, useNavigate } from "react-router-dom";

function PaginationWithEllipsis() {
  const { pagination } = useLoaderData();
  const { page, pageCount } = pagination;

  const { pathname, search } = useLocation();
  const navigate = useNavigate();

  const handlePageChange = (pageNumber) => {
    const newSearch = new URLSearchParams(search);
    newSearch.set("page", pageNumber);
    navigate(`${pathname}?${newSearch.toString()}`);
  };

  const addPageButton = (pageNumber) => (
    <button
      key={pageNumber}
      onClick={() => handlePageChange(pageNumber)}
      className={pageNumber === page ? "border" : ""}
      disabled={pageNumber === page}
    >
      {pageNumber}
    </button>
  );

  const renderPageButtons = () => {
    const pageButtons = [];

    // First page
    pageButtons.push(addPageButton(1));

    // Left ellipsis
    if (page > 2) {
      pageButtons.push(
        <span key="dots-left" aria-hidden="true">
          ...
        </span>,
      );
    }

    // Current page
    if (page !== 1 && page !== pageCount) {
      pageButtons.push(addPageButton(page));
    }

    // Right ellipsis
    if (page < pageCount - 1) {
      pageButtons.push(
        <span key="dots-right" aria-hidden="true">
          ...
        </span>,
      );
    }

    // Last page
    pageButtons.push(addPageButton(pageCount));

    return pageButtons;
  };

  if (pageCount <= 1) {
    return null;
  }

  return (
    <div>
      <button disabled={page === 1} onClick={() => handlePageChange(page - 1)}>
        Prev
      </button>

      {renderPageButtons()}

      <button
        disabled={page === pageCount}
        onClick={() => handlePageChange(page + 1)}
      >
        Next
      </button>
    </div>
  );
}

export default PaginationWithEllipsis;
