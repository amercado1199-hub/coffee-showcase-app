import { useState } from "react";

function AdminPortal({ addProduct }) {
const [formData, setFormData] = useState({
name: "",
description: "",
origin: "",
price: "",
});

function handleChange(event) {
const { name, value } = event.target;

setFormData((currentFormData) => ({
...currentFormData,
[name]: value,
}));
}

function handleSubmit(event) {
event.preventDefault();

if (
!formData.name ||
!formData.description ||
!formData.origin ||
!formData.price
) {
alert("Please fill in all fields.");
return;
}

addProduct({
name: formData.name,
description: formData.description,
origin: formData.origin,
price: Number(formData.price),
});

setFormData({
name: "",
description: "",
origin: "",
price: "",
});
}

return (
<div className="admin-page">
<h2>Add Product</h2>

<form className="admin-form" onSubmit={handleSubmit}>
<input
name="name"
placeholder="Coffee Name"
value={formData.name}
onChange={handleChange}
/>
<input
name="description"
placeholder="Description"
value={formData.description}
onChange={handleChange}
/>
<input
name="origin"
placeholder="Origin"
value={formData.origin}
onChange={handleChange}
/>
<input
name="price"
placeholder="Price"
type="number"
value={formData.price}
onChange={handleChange}
/>
<button type="submit">Add Coffee</button>
</form>
</div>
);
}

export default AdminPortal;


