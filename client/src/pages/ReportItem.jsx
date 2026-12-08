import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const initialForm = {
  itemType: "Lost",
  title: "",
  description: "",
  category: "",
  location: "",
  itemDate: "",
};

export default function ReportItem() {
  const [form, setForm] = useState({ ...initialForm });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (loading) return;

    setError("");
    setSuccess("");

    const payload = {
      itemType: form.itemType,
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category.trim(),
      location: form.location.trim(),
      itemDate: form.itemDate,
    };

    if (
      !payload.title ||
      !payload.category ||
      !payload.location ||
      !payload.itemDate
    ) {
      setError("Please complete all required fields.");
      return;
    }

    setLoading(true);

    try {
      await api.post("/items", payload);

      setSuccess(
        `Your ${payload.itemType.toLowerCase()} item report was submitted successfully.`
      );

      setForm({ ...initialForm });
    } catch (error) {
      if (!error.response) {
        setError(
          "Could not reach the server. Make sure the backend is running on port 5000."
        );
      } else if (
        error.response.status === 401 ||
        error.response.status === 403
      ) {
        setError(
          "You are not authorized to submit this report. Please sign out and log in again."
        );
      } else {
        const message = error.response.data?.message;

        setError(
          typeof message === "string"
            ? message
            : "Could not submit your report. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200";

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto max-w-2xl rounded-xl bg-white p-6 shadow sm:p-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Report an item
        </h1>

        <p className="mt-2 text-gray-600">
          Lost something or found an item on campus? Add a report below.
        </p>

        <p className="mt-2 text-sm text-gray-500">
          Fields marked with * are required. Do not include passwords,
          student numbers, or other sensitive information.
        </p>

        {error && (
          <div
            role="alert"
            className="mt-6 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        {success ? (
          <div
            role="status"
            className="mt-6 rounded-lg border border-green-200 bg-green-50 p-5 text-green-800"
          >
            <p>{success}</p>

            <div className="mt-4 flex flex-wrap gap-4">
              <Link
                to="/"
                className="font-medium text-blue-700 underline"
              >
                View item listings
              </Link>

              <button
                type="button"
                onClick={() => setSuccess("")}
                className="font-medium text-green-800 underline"
              >
                Report another item
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="itemType"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Report type *
              </label>

              <select
                id="itemType"
                name="itemType"
                value={form.itemType}
                onChange={handleChange}
                required
                className={inputClass}
              >
                <option value="Lost">I lost an item</option>
                <option value="Found">I found an item</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="title"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Item title *
              </label>

              <input
                id="title"
                name="title"
                type="text"
                value={form.title}
                onChange={handleChange}
                required
                maxLength={150}
                placeholder="Example: Black water bottle"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="description"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Description
              </label>

              <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={4}
                placeholder="Add a general description of the item."
                className={inputClass}
              />

              <p className="mt-1 text-sm text-gray-500">
                For found items, keep some identifying details private
                so an owner can describe them when claiming.
              </p>
            </div>

            <div>
              <label
                htmlFor="category"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Category *
              </label>

              <select
                id="category"
                name="category"
                value={form.category}
                onChange={handleChange}
                required
                className={inputClass}
              >
                <option value="">Select a category</option>
                <option value="Bag">Bag</option>
                <option value="Electronics">Electronics</option>
                <option value="Keys">Keys</option>
                <option value="Wallet">Wallet</option>
                <option value="Clothing">Clothing</option>
                <option value="Bottle">Bottle</option>
                <option value="Books">Books</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="location"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Location lost or found *
              </label>

              <input
                id="location"
                name="location"
                type="text"
                value={form.location}
                onChange={handleChange}
                required
                maxLength={150}
                placeholder="Example: Campus library, second floor"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="itemDate"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Date lost or found *
              </label>

              <input
                id="itemDate"
                name="itemDate"
                type="date"
                value={form.itemDate}
                onChange={handleChange}
                required
                className={inputClass}
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="submit"
                disabled={loading}
                className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Submitting..." : "Submit report"}
              </button>

              <Link
                to="/"
                className="text-gray-600 hover:underline"
              >
                Cancel
              </Link>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}