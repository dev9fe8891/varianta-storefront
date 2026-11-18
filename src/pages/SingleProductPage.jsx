import { Link, useLoaderData } from "react-router-dom";
import api from "../lib/axios";
import { findVariant, formatPrice, generateQuantityOptions } from "../utils";
import { useEffect, useState } from "react";
import ProductOptions from "../components/ProductOptions";
import { addItem } from "../features/cart/cartSlice";
import { useDispatch, useSelector } from "react-redux";
import { selectCartItemByVariantId } from "../features/cart/cartSelectors";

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

  const existingCartItem = useSelector((state) =>
    selectCartItemByVariantId(state, selectedVariant?.id),
  );

  const availableQuantity = selectedVariant
    ? Math.max(0, selectedVariant.stock - (existingCartItem?.quantity ?? 0))
    : 0;

  useEffect(() => {
    setQuantity((prev) =>
      availableQuantity > 0 ? Math.min(prev, availableQuantity) : 1,
    );
  }, [availableQuantity]);

  const dispatch = useDispatch();

  const selectedOptionsData = Object.entries(selectedOptions).map(
    ([optionId, valueId]) => {
      const option = productOptions.find((option) => option.id === optionId);

      const value = option.values.find((value) => value.id === valueId);

      return {
        optionId,
        optionName: option.name,
        valueId,
        valueName: value.name,
      };
    },
  );

  const cartItem = selectedVariant
    ? {
        productId: product.id,
        variantId: selectedVariant.id,
        title: product.title,
        image: product.image,
        price: selectedVariant.price,
        quantity,
        options: selectedOptionsData,
      }
    : null;

  const handleAddToCart = () => {
    if (!cartItem) return;

    dispatch(addItem(cartItem));
  };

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
            {availableQuantity > 0
              ? `${availableQuantity} items available`
              : "Out of stock"}
          </div>

          {availableQuantity > 0 && (
            <>
              <label htmlFor="quantity">Quantity</label>

              <select
                id="quantity"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
              >
                {generateQuantityOptions(availableQuantity)}
              </select>
            </>
          )}
        </>
      )}

      <button
        disabled={!selectedVariant || availableQuantity === 0}
        onClick={handleAddToCart}
      >
        Add to Cart
      </button>
    </>
  );
}

export default SingleProductPage;
