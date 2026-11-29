import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { ProductsContainer, Pagination, ProductsFilters } from "../components";

import { productsQuery, categoriesQuery } from "../queries/products";

export const loader =
  (queryClient) =>
  async ({ request }) => {
    const params = Object.fromEntries(new URL(request.url).searchParams);

    await Promise.all([
      queryClient.ensureQueryData(productsQuery(params)),
      queryClient.ensureQueryData(categoriesQuery),
    ]);

    return null;
  };

function ProductsPage() {
  const [searchParams] = useSearchParams();
  const params = Object.fromEntries(searchParams);

  const {
    data: { pagination },
  } = useQuery(productsQuery(params));

  return (
    <>
      <ProductsFilters />
      <ProductsContainer />
      <Pagination pagination={pagination} />
    </>
  );
}

export default ProductsPage;
