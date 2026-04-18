function ProductCard({ product, updateProduct }) {
function handlePriceChange(amount) {
const newPrice = product.price + amount;
if (newPrice < 1) return;
updateProduct(product.id, { price: newPrice });
}

return (
<div className="card">
<h3>{product.name}</h3>
<p>{product.description}</p>
<p>{product.origin}</p>
<p><strong>Price:</strong> ${product.price}</p>

<div
style={{
display: "flex",
gap: "10px",
justifyContent: "center",
marginTop: "10px",
}}
>
<button onClick={() => handlePriceChange(-1)}>- $1</button>
<button onClick={() => handlePriceChange(1)}>+ $1</button>
</div>
</div>
);
}

export default ProductCard;
