import { Link, useLoaderData } from "react-router-dom";
import api from "../lib/axios";
import { findVariant, formatPrice, generateQuantityOptions } from "../utils";
import { useEffect, useState } from "react";
import ProductOptions from "../components/ProductOptions";

export const loader = async ({ params }) => {
  const productId = params.id;

  const [productResponse, optionsResponse, variantsResponse] =
    await Promise.all([
      api.get(`products/${productId}`),
      api.get(`products/${productId}/options`),
      api.get(`products/${productId}/variants`),
    ]);

  const product = productResponse.data;
  const options = optionsResponse.data;
  const variants = variantsResponse.data;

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

  return { product, productOptions, variants };
};

function SingleProductPage() {
  const { product, productOptions, variants } = useLoaderData();
  const { image, title, description } = product;

  const [selectedOptions, setSelectedOptions] = useState({});
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedOptions(
      Object.fromEntries(
        productOptions.map((option) => [
          option.id,
          option.values.toSorted((a, b) => a.position - b.position)[0]?.id,
        ]),
      ),
    );
  }, [product.id, productOptions]);

  const selectedVariant = findVariant(variants, selectedOptions);

  const maxQuantity = selectedVariant ? Math.min(selectedVariant.stock, 10) : 0;

  useEffect(() => {
    setQuantity((prev) => (maxQuantity > 0 ? Math.min(prev, maxQuantity) : 1));
  }, [maxQuantity]);

  return (
    <>
      <Link to="/">Home</Link>
      <Link to="/products">Products</Link>

      <img src={image} alt={title} />
      <div>{title}</div>
      <div>{description}</div>

      {productOptions.length > 0 && (
        <ProductOptions
          productOptions={productOptions}
          selectedOptions={selectedOptions}
          setSelectedOptions={setSelectedOptions}
        />
      )}

      {selectedVariant && (
        <>
          <div>{formatPrice(selectedVariant.price)}</div>

          <div>
            {selectedVariant.stock > 0
              ? `${selectedVariant.stock} items in stock`
              : "Out of stock"}
          </div>

          {maxQuantity > 0 && (
            <>
              <label htmlFor="quantity">Quantity</label>

              <select
                id="quantity"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
              >
                {generateQuantityOptions(maxQuantity)}
              </select>
            </>
          )}
        </>
      )}

      <button
        disabled={!selectedVariant || selectedVariant.stock === 0}
        onClick={() => console.log("Add to Cart")}
      >
        Add to Cart
      </button>
    </>
  );
}

export default SingleProductPage;
