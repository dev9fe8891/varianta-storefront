import { Link, useLoaderData } from "react-router-dom";
import api from "../lib/axios";
import { formatPrice } from "../utils";

export const loader = async ({ params }) => {
  const productId = params.id;

  const [productResponse, optionsResponse] = await Promise.all([
    api.get(`products/${productId}`),
    api.get(`products/${productId}/options`),
  ]);

  const product = productResponse.data;
  const options = optionsResponse.data;

  const productOptions = await Promise.all(
    options.map(async (option) => {
      const response = await api.get(
        `products/${productId}/options/${option.id}/values`,
      );

      return {
        id: option.id,
        name: option.name,
        position: option.position,
        values: response.data.map((value) => ({
          id: value.id,
          name: value.name,
          position: value.position,
        })),
      };
    }),
  );

  return { product, productOptions };
};

function SingleProductPage() {
  const { product, productOptions } = useLoaderData();
  const { image, title, description, basePrice } = product;
  return (
    <>
      <Link to="/">Home</Link>
      <Link to="/products">Products</Link>
      <img src={image} alt={title} />
      <div>{title}</div>
      <div>{description}</div>
      <div>{formatPrice(basePrice)}</div>
    </>
  );
}

export default SingleProductPage;
