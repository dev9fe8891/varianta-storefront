import { useState } from "react";
import { formatPrice } from "../utils";

function PriceRange({ id, label, name, price }) {
  const maxPrice = 100000;
  const step = 1000;

  const [selectedMaxPrice, setSelectedMaxPrice] = useState(price ?? maxPrice);

  return (
    <>
      <label htmlFor={id}>
        <div>{label}</div>
        <div>{formatPrice(selectedMaxPrice)}</div>
      </label>

      <input
        type="range"
        name={name}
        id={id}
        min={0}
        max={maxPrice}
        step={step}
        value={selectedMaxPrice}
        onChange={(e) => setSelectedMaxPrice(Number(e.target.value))}
      />

      <div>0</div>
      <div>{formatPrice(maxPrice)}</div>
    </>
  );
}

export default PriceRange;
