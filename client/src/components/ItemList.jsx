import { useEffect, useState } from "react";

function ItemList() {
    const [items, setItems] = useState([]);
    const [search, setSearch] = useState("");
    const [type, setType] = useState("");

    const deleteItem = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this item?"
        );

        if (!confirmDelete) return;

        try {
            const response = await fetch(`/api/items/${id}`, {
                method: "DELETE",
            });

            if (!response.ok) {
                throw new Error("Failed to delete item");
            }

            alert("Item deleted successfully!");
            fetchItems();

        } catch (error) {
            alert(error.message);
        }
    };
    const fetchItems = () => {
        const params = new URLSearchParams();

        if (search) params.append("search", search);
        if (type) params.append("type", type);

        fetch(`/api/items?${params.toString()}`)
            .then((response) => response.json())
            .then((data) => setItems(data))
            .catch((error) => console.error("Error fetching items:", error));
    };

    useEffect(() => {
        fetchItems();
    }, [search, type]);

    return (
        <section id="items" className="items-section">
            <h2>Lost & Found Items</h2>

            <div className="filters">
                <input
                    type="text"
                    placeholder="Search by name, description or location..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select value={type} onChange={(e) => setType(e.target.value)}>
                    <option value="">All Items</option>
                    <option value="Lost">Lost Items</option>
                    <option value="Found">Found Items</option>
                </select>
            </div>

            {items.length === 0 ? (
                <p>No items found.</p>
            ) : (
                <div className="items-container">
                    {items.map((item) => (
                        <div className="item-card" key={item._id}>
                            <h3>{item.itemName}</h3>
                            <p><strong>Type:</strong> {item.type}</p>
                            <p><strong>Category:</strong> {item.category}</p>
                            <p><strong>Description:</strong> {item.description}</p>
                            <p><strong>Location:</strong> {item.location}</p>
                            <p><strong>Contact:</strong> {item.contactName}</p>
                            <button onClick={() => deleteItem(item._id)}>
                                Delete Item
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}

export default ItemList;