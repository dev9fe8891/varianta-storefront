import { useQuery } from "@tanstack/react-query";
import { latestProductsQuery } from "../queries/products";
import ProductsGrid from "./ProductsGrid";
import SectionTitle from "./SectionTitle";

function LatestProducts() {
  const { data: products } = useQuery(latestProductsQuery);

  return (
    <>
      <SectionTitle title="Latest Products" />
      <ProductsGrid products={products} />
    </>
  );
}

export default LatestProducts;
