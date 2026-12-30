import { useState } from "react";

function ItemForm() {
    const [formData, setFormData] = useState({
        itemName: "",
        type: "Lost",
        category: "",
        description: "",
        location: "",
        date: "",
        contactName: "",
        contactInfo: "",
        imageUrl: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch("/api/items", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to submit item");
            }

            alert("Item reported successfully!");
            window.location.reload();

        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <section id="report" className="form-section">
            <h2>Report a Lost or Found Item</h2>

            <form onSubmit={handleSubmit}>
                <input
                    name="itemName"
                    placeholder="Item Name"
                    value={formData.itemName}
                    onChange={handleChange}
                    required
                />

                <select name="type" value={formData.type} onChange={handleChange}>
                    <option value="Lost">Lost</option>
                    <option value="Found">Found</option>
                </select>

                <input
                    name="category"
                    placeholder="Category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                />

                <textarea
                    name="description"
                    placeholder="Description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                />

                <input
                    name="location"
                    placeholder="Location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                />

                <label>Date (optional)</label>
                <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                />

                <input
                    name="contactName"
                    placeholder="Contact Name"
                    value={formData.contactName}
                    onChange={handleChange}
                    required
                />

                <input
                    name="contactInfo"
                    placeholder="Contact Information"
                    value={formData.contactInfo}
                    onChange={handleChange}
                    required
                />

                <input
                    name="imageUrl"
                    placeholder="Image URL (optional)"
                    value={formData.imageUrl}
                    onChange={handleChange}
                />

                <button type="submit">Submit Item</button>
            </form>
        </section>
    );
}

export default ItemForm;