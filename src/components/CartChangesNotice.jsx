function CartChangesNotice({ changes, includeAvailableChanges = true }) {
  const entries = Object.entries(changes).filter(
    ([, itemChanges]) =>
      itemChanges.outOfStock ||
      itemChanges.unavailable ||
      (includeAvailableChanges &&
        (itemChanges.priceChanged || itemChanges.stockChanged)),
  );

  if (entries.length === 0) return null;

  return (
    <>
      <div>Cart Changes</div>

      {entries.map(([variantId, itemChanges]) => (
        <div key={variantId}>
          <div>{itemChanges.productTitle}</div>

          {itemChanges.unavailable && (
            <div>
              This product is no longer available and has been removed from your
              cart.
            </div>
          )}

          {itemChanges.outOfStock && (
            <div>
              This product is out of stock and has been removed from your cart.
            </div>
          )}

          {itemChanges.priceChanged && (
            <div>
              Price changed from {itemChanges.priceChanged.oldValue} to{" "}
              {itemChanges.priceChanged.newValue}.
            </div>
          )}

          {itemChanges.stockChanged && (
            <div>
              Available quantity changed from{" "}
              {itemChanges.stockChanged.oldValue} to{" "}
              {itemChanges.stockChanged.newValue}.
            </div>
          )}
        </div>
      ))}
    </>
  );
}

export default CartChangesNotice;
