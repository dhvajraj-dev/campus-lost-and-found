import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";


export default function ItemDetails({ isLoggedIn }) {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  const [description, setDescription] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [claimMessage, setClaimMessage] = useState("");
  const [claimError, setClaimError] = useState("");
  const [submitting, setSubmitting] = useState(false);


  useEffect(() => {
    const loadItem = async () => {
      try {
        const response = await api.get(`/items/${id}`);
        setItem(response.data.item);
      } catch (error) {
        setError("Could not load item details. Please try again.");
      } finally {
        setLoading(false);
      }
    };


    loadItem();
  }, [id]);


  async function handleSubmit(event) {
    event.preventDefault();
    setClaimMessage("");
    setClaimError("");


    if (!description || !contactInfo) {
      setClaimError("Please fill in both fields.");
      return;
    }


    try {
      setSubmitting(true);


      await api.post(`/claims/${id}`, {
        description,
        contactInfo,
      });


      setClaimMessage("Claim submitted successfully.");
      setDescription("");
      setContactInfo("");
    } catch (error) {
      setClaimError(
        error.response?.data?.message ||
          "Could not submit claim. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }


  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-gray-600">Loading item details...</p>
      </div>
    );
  }


  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-red-600 font-medium">{error}</p>
      </div>
    );
  }


  if (!item) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-gray-600">Item not found.</p>
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-gray-100">
      <main className="max-w-3xl mx-auto px-4 py-8">
        <Link
          to="/"
          className="text-blue-600 hover:text-blue-700"
        >
          ← Back to Home
        </Link>


        <div className="bg-white rounded-lg shadow p-6 mt-4">
          <span
            className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-4 ${
              item.ItemType === "Lost"
                ? "bg-red-100 text-red-700"
                : "bg-green-100 text-green-700"
            }`}
          >
            {item.ItemType}
          </span>


          <h1 className="text-3xl font-bold text-gray-900">
            {item.Title}
          </h1>


          <p className="text-gray-600 mt-4">
            {item.Description || "No description provided."}
          </p>


          <div className="mt-6 space-y-2 text-gray-700">
            <p>
              <strong>Category:</strong> {item.Category}
            </p>


            <p>
              <strong>Location:</strong> {item.Location}
            </p>


            <p>
              <strong>Date:</strong> {item.ItemDate?.split("T")[0]}
            </p>


            <p>
              <strong>Status:</strong> {item.Status}
            </p>


            <p>
              <strong>Reported by:</strong> {item.ReportedBy}
            </p>
          </div>
        </div>


        {isLoggedIn && item.ItemType === "Found" && item.Status === "Active" && (
          <div className="bg-white rounded-lg shadow p-6 mt-6">
            <h2 className="text-xl font-bold text-gray-900">
              Submit a Claim
            </h2>


            <p className="text-gray-600 mt-2">
              If this item belongs to you, explain why and provide contact
              information.
            </p>


            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Why does this item belong to you?
                </label>


                <textarea
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  rows="4"
                  className="mt-1 w-full border border-gray-300 rounded-lg px-4 py-2"
                  placeholder="Describe the item and explain why it belongs to you."
                />
              </div>


              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Contact information
                </label>


                <input
                  type="text"
                  value={contactInfo}
                  onChange={(event) => setContactInfo(event.target.value)}
                  className="mt-1 w-full border border-gray-300 rounded-lg px-4 py-2"
                  placeholder="Email or phone number"
                />
              </div>


              {claimError && (
                <p className="text-red-600 font-medium">{claimError}</p>
              )}


              {claimMessage && (
                <p className="text-green-600 font-medium">{claimMessage}</p>
              )}


              <button
                type="submit"
                disabled={submitting}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                {submitting ? "Submitting..." : "Submit Claim"}
              </button>
            </form>
          </div>
        )}


        {!isLoggedIn && item.ItemType === "Found" && item.Status === "Active" && (
          <div className="bg-white rounded-lg shadow p-6 mt-6">
            <p className="text-gray-600">
              Please log in to submit a claim for this item.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}