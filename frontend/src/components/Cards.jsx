import axios from "axios";
import React, { useEffect, useState } from "react";
import socket from "../Socket.jsx";

function Cards() {
  const [data, setData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  

  const fetchData = async () => {
    try {
      const response = await axios.get("/api/v1/response");
      if (response.data.data) {
        setData(response.data.data);
      }
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  useEffect(() => {
    fetchData();

    // ✅ Real-time updates from socket
    socket.on("cardAdded", (newCard) => {
      setData((prev) => {
        const exists = prev.some((item) => item._id === newCard._id);
        if (exists) return prev; // avoid duplicates
        return [newCard, ...prev];
      });
    });

    socket.on("cardDeleted", (deletedId) => {
      setData((prev) => prev.filter((item) => item._id !== deletedId));
    });

    return () => {
      socket.off("cardAdded");
      socket.off("cardDeleted");
    };
  }, []);

  const handleDelete = async () => {
    try {
      await axios.delete(`/api/v1/response/${selectedId}`);
      setData((prev) => prev.filter((item) => item._id !== selectedId));
      setShowModal(false);
      setSelectedId(null);
    } catch (err) {
      console.log("Error while deleting the response", err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-100 p-6">
      {data.length === 0 ? (
        <div className="flex items-center justify-center h-[70vh] text-gray-500 text-xl">
          No entries found ✨
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map((item) => (
            <div
              key={item._id}
              className="rounded-2xl shadow-lg overflow-hidden bg-white/80 backdrop-blur-md border border-gray-200 hover:shadow-2xl transition"
            >
              {/* Image */}
              <div className="h-64 w-full overflow-hidden">
                <img
                  src={item.image || "https://via.placeholder.com/400x300"}
                  alt={item.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-4 flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-bold text-gray-800">
                    {item.title}
                  </h2>
                  <p className="text-sm text-gray-600 mt-1">@{item.name}</p>
                </div>

                {/* Delete Button with Trash Icon */}
                <button
                  onClick={() => {
                    setSelectedId(item._id);
                    setShowModal(true);
                  }}
                  className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-full shadow-md transition"
                >
                  {/* Trash SVG Icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7h6m2 0H7m4-4h2a1 1 0 011 1v2H8V4a1 1 0 011-1z"
                    />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Confirmation Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full text-center">
            <div className="text-red-500 text-5xl">⚠️</div>
            <h3 className="text-2xl font-bold text-gray-800 mt-4">
              Delete Confirmation
            </h3>
            <p className="text-gray-600 mt-2">
              Are you sure you want to delete this card? This action cannot be
              undone.
            </p>

            <div className="mt-6 flex justify-center gap-4">
              <button
                onClick={() => setShowModal(false)}
                className="px-6 py-2 bg-gray-300 hover:bg-gray-400 rounded-lg font-semibold transition"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cards;
