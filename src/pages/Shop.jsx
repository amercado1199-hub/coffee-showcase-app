import SearchBar from "../components/SearchBar";
import ProductCard from "../components/ProductCard";

function Shop({ products, searchTerm, setSearchTerm, updateProduct }) {
return (
<div className="shop-page">
<div className="sidebar">
<SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
<p>Location 1</p>
<p>Location 2</p>
<p>Location 3</p>
<p>Location 4</p>
</div>

<div style={{ flex: 1 }}>
<h2 style={{ color: "white", padding: "20px" }}>Shop</h2>

<div className="products-grid">
{products.length === 0 ? (
<p style={{ color: "white", padding: "20px" }}>No coffees found.</p>
) : (
products.map((product) => (
<ProductCard
key={product.id}
product={product}
updateProduct={updateProduct}
/>
))
)}
</div>
</div>
</div>
);
}

export default Shop;
