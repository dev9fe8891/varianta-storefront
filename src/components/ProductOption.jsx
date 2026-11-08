const ProductOption = ({
  productOption,
  selectedOptions,
  setSelectedOptions,
}) => {
  const { id, name, values } = productOption;

  const sortedValues = values.toSorted((a, b) => a.position - b.position);

  return (
    <div>
      <div>{name}</div>

      <select
        value={selectedOptions[id]}
        onChange={(e) =>
          setSelectedOptions((prev) => ({
            ...prev,
            [id]: e.target.value,
          }))
        }
      >
        {sortedValues.map((value) => (
          <option key={value.id} value={value.id}>
            {value.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default ProductOption;
