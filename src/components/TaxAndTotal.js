export default function TaxAndTotal({ items, taxRate, setTaxRate }) {
  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const taxAmount = (subtotal * taxRate) / 100;
  const total = subtotal + taxAmount;

  return (
    <div className="section">
      <h2>Tax & Total</h2>
      <label>
        Tax Rate (%):
        <input
          type="number"
          value={taxRate}
          onChange={(e) => setTaxRate(parseFloat(e.target.value) || 0)}
        />
      </label>
      <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
      <p>Tax: ₹{taxAmount.toFixed(2)}</p>
      <h3>Total: ₹{total.toFixed(2)}</h3>
    </div>
  );
}
