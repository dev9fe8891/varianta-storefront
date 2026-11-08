import ProductOption from "./ProductOption";

const ProductOptions = ({
  productOptions,
  selectedOptions,
  setSelectedOptions,
}) => {
  return (
    <>
      {productOptions
        .toSorted((a, b) => a.position - b.position)
        .map((productOption) => (
          <ProductOption
            key={productOption.id}
            productOption={productOption}
            selectedOptions={selectedOptions}
            setSelectedOptions={setSelectedOptions}
          />
        ))}
    </>
  );
};

export default ProductOptions;
