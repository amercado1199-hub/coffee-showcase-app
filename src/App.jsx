import { useEffect, useMemo, useState } from "react";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import AdminPortal from "./pages/AdminPortal";

const API_URL = "http://localhost:3001/products";

function App() {
const [products, setProducts] = useState([
{
id: 1,
name: "Colombian",
description: "Smooth and rich",
origin: "Colombia",
price: 12,
},
{
id: 2,
name: "Ethiopian",
description: "Fruity flavor",
origin: "Ethiopia",
price: 14,
},
{
id: 3,
name: "Brazilian",
description: "Nutty taste",
origin: "Brazil",
price: 10,
},
]);

const [searchTerm, setSearchTerm] = useState("");

useEffect(() => {
fetch(API_URL)
.then((response) => response.json())
.then((data) => {
if (Array.isArray(data) && data.length > 0) {
setProducts(data);
}
})
.catch((error) => console.error("Fetch error:", error));
}, []);

function addProduct(newProduct) {
fetch(API_URL, {
method: "POST",
headers: {
"Content-Type": "application/json",
},
body: JSON.stringify(newProduct),
})
.then((response) => response.json())
.then((addedProduct) => {
setProducts((currentProducts) => [...currentProducts, addedProduct]);
})
.catch((error) => {
console.error("Add error:", error);
const fallbackProduct = {
...newProduct,
id: Date.now(),
};
setProducts((currentProducts) => [...currentProducts, fallbackProduct]);
});
}

function updateProduct(id, updatedFields) {
fetch(`${API_URL}/${id}`, {
method: "PATCH",
headers: {
"Content-Type": "application/json",
},
body: JSON.stringify(updatedFields),
})
.then((response) => response.json())
.then((updatedProduct) => {
setProducts((currentProducts) =>
currentProducts.map((product) =>
product.id === id ? updatedProduct : product
)
);
})
.catch((error) => {
console.error("Update error:", error);
setProducts((currentProducts) =>
currentProducts.map((product) =>
product.id === id ? { ...product, ...updatedFields } : product
)
);
});
}

const filteredProducts = useMemo(() => {
return products.filter((product) =>
product.name.toLowerCase().includes(searchTerm.toLowerCase())
);
}, [products, searchTerm]);

return (
<>
<NavBar />
<Routes>
<Route path="/" element={<Home />} />
<Route
path="/shop"
element={
<Shop
products={filteredProducts}
searchTerm={searchTerm}
setSearchTerm={setSearchTerm}
updateProduct={updateProduct}
/>
}
/>
<Route
path="/admin"
element={<AdminPortal addProduct={addProduct} />}
/>
</Routes>
</>
);
}

export default App;


