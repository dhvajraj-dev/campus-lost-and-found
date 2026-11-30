import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";


export default function MyClaims() {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);


  const loadClaims = async () => {
    try {
      setLoading(true);
      setError("");


      const response = await api.get("/claims");
      setClaims(response.data.claims);
    } catch (error) {
      setError("Could not load claims. Please try again.");
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    loadClaims();
  }, []);


  async function updateClaim(claimId, status) {
    try {
      setUpdatingId(claimId);


      await api.put(`/claims/${claimId}`, {
        status,
      });


      await loadClaims();
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Could not update claim. Please try again."
      );
    } finally {
      setUpdatingId(null);
    }
  }


  return (
    <div className="min-h-screen bg-gray-100">
      <main className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900">
          My Claims
        </h1>


        <p className="text-gray-600 mt-2">
          Review claims submitted for your items.
        </p>


        {loading && (
          <p className="mt-6 text-gray-600">Loading claims...</p>
        )}


        {error && (
          <p className="mt-6 text-red-600 font-medium">{error}</p>
        )}


        {!loading && !error && claims.length === 0 && (
          <p className="mt-6 text-gray-600">
            No claims have been submitted for your items yet.
          </p>
        )}


        <div className="mt-6 space-y-4">
          {claims.map((claim) => (
            <div
              key={claim.ClaimId}
              className="bg-white rounded-lg shadow p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="text-lg font-semibold text-gray-900">
                  {claim.ItemTitle}
                </h2>


                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    claim.Status === "Pending"
                      ? "bg-yellow-100 text-yellow-700"
                      : claim.Status === "Approved"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {claim.Status}
                </span>
              </div>


              <p className="text-gray-600 mt-3">
                <strong>Claimant:</strong> {claim.ClaimantName}
              </p>


              <p className="text-gray-600 mt-2">
                <strong>Contact:</strong> {claim.ContactInfo}
              </p>


              <p className="text-gray-600 mt-2">
                <strong>Reason:</strong> {claim.Description}
              </p>


              {claim.Status === "Pending" && (
                <div className="mt-4 flex gap-3">
                  <button
                    type="button"
                    disabled={updatingId === claim.ClaimId}
                    onClick={() => updateClaim(claim.ClaimId, "Approved")}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50"
                  >
                    Approve
                  </button>


                  <button
                    type="button"
                    disabled={updatingId === claim.ClaimId}
                    onClick={() => updateClaim(claim.ClaimId, "Rejected")}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 disabled:opacity-50"
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>


        <div className="mt-8">
          <Link
            to="/"
            className="text-blue-600 hover:text-blue-700"
          >
            ← Back to Home
          </Link>
        </div>
      </main>
    </div>
  );
}