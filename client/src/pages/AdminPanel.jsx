import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";


export default function AdminPanel() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  const loadItems = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/items/admin/all");
      setItems(response.data.items);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Could not load items. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    loadItems();
  }, []);


  async function removeItem(itemId) {
    try {
      await api.put(`/items/${itemId}/remove`);
      await loadItems();
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Could not remove item. Please try again."
      );
    }
  }


  return (
    <div className="min-h-screen bg-gray-100">
      <main className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Admin Moderation
        </h1>

        <p className="text-gray-600 mt-2">
          Review all reported items and remove inappropriate listings.
        </p>

        {loading && (
          <p className="mt-6 text-gray-600">Loading items...</p>
        )}

        {error && (
          <p className="mt-6 text-red-600 font-medium">{error}</p>
        )}

        <div className="mt-6 space-y-4">
          {items.map((item) => (
            <div
              key={item.ItemId}
              className="bg-white rounded-lg shadow p-5 flex flex-wrap items-center justify-between gap-4"
            >
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  {item.Title}
                </h2>

                <p className="text-gray-600 text-sm mt-1">
                  {item.ItemType} · {item.Category} · {item.Location}
                </p>

                <p className="text-gray-600 text-sm mt-1">
                  Reported by {item.ReportedBy} · Status: {item.Status}
                </p>
              </div>

              {item.Status !== "Removed" && (
                <button
                  type="button"
                  onClick={() => removeItem(item.ItemId)}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8">
          <Link to="/" className="text-blue-600 hover:text-blue-700">
            ← Back to Home
          </Link>
        </div>
      </main>
    </div>
  );
}