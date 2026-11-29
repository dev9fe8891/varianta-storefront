import { Hero, LatestProducts } from "../components";
import { latestProductsQuery } from "../queries/products";

export const loader = (queryClient) => async () => {
  await queryClient.ensureQueryData(latestProductsQuery);
  return null;
};

function HomePage() {
  return (
    <>
      <Hero />
      <LatestProducts />
    </>
  );
}

export default HomePage;
