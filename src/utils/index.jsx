export const formatPrice = (price) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price / 100);
};

export const findVariant = (variants, selectedOptions) => {
  const selectedValueIds = Object.values(selectedOptions);

  return variants.find((variant) => {
    return (
      variant.optionValues.length === selectedValueIds.length &&
      variant.optionValues.every((item) =>
        selectedValueIds.includes(item.optionValueId),
      )
    );
  });
};

export const generateQuantityOptions = (availableQuantity) => {
  return Array.from({ length: availableQuantity }, (_, index) => {
    const quantity = index + 1;

    return (
      <option key={quantity} value={quantity}>
        {quantity}
      </option>
    );
  });
};
