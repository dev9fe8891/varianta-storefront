import { formatPrice, generateQuantityOptions } from "../utils";

function CartItem({
  item,
  availableQuantity,
  changes,
  onQuantityChange,
  onRemove,
}) {
  const { variantId, title, image, price, quantity, options } = item;

  return (
    <>
      {changes?.priceChanged && (
        <div>
          The price has changed from{" "}
          {formatPrice(changes.priceChanged.oldValue)} to{" "}
          {formatPrice(changes.priceChanged.newValue)}.
        </div>
      )}

      {changes?.stockChanged && (
        <div>
          The quantity has been reduced from {changes.stockChanged.oldValue} to{" "}
          {changes.stockChanged.newValue} due to limited stock.
        </div>
      )}

      {changes?.outOfStock && <p>This product is currently out of stock.</p>}

      <img src={image} alt={title} />

      <div>{title}</div>
      <div>{formatPrice(price)}</div>

      {options.map((option) => (
        <div key={option.optionId}>
          {option.optionName}: {option.valueName}
        </div>
      ))}

      {availableQuantity > 0 && (
        <>
          <label htmlFor={`quantity-${variantId}`}>Quantity</label>

          <select
            id={`quantity-${variantId}`}
            value={quantity}
            onChange={(e) => onQuantityChange(variantId, e.target.value)}
          >
            {generateQuantityOptions(availableQuantity)}
          </select>
        </>
      )}

      <button onClick={() => onRemove(variantId)}>Remove</button>
    </>
  );
}

export default CartItem;
