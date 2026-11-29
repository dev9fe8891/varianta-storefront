import { Link, useParams } from "react-router-dom";
import { findVariant, formatPrice, generateQuantityOptions } from "../utils";
import { useEffect, useState } from "react";
import { ProductOptions } from "../components";
import { addItem } from "../features/cart/cartSlice";
import { useDispatch, useSelector } from "react-redux";
import { selectCartItemByVariantId } from "../features/cart/cartSelectors";
import { singleProductQuery } from "../queries/products";
import { useQuery } from "@tanstack/react-query";

export const loader =
  (queryClient) =>
  async ({ params }) => {
    await queryClient.ensureQueryData(singleProductQuery(params.id));

    return null;
  };

function SingleProductPage() {
  const { id } = useParams();

  const {
    data: { product, productOptions, variants },
  } = useQuery(singleProductQuery(id));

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
