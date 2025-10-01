import axios from "axios";
import React, { useEffect, useState } from "react";
import socket from "../Socket.jsx";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, XCircle } from "lucide-react";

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

    socket.on("cardAdded", (newCard) => {
<<<<<<< HEAD
      console.log("Socket says card added:", newCard);
      setData((prev) => {
        const exists = prev.some((item) => item._id === newCard._id);
        if (exists) return prev; // don’t add duplicates
        return [...prev, newCard];
      });
    });

    socket.on("cardDeleted", (deleted) => {
      console.log("Soket says card is deleted", deleted);
      setData((prev) => prev.filter((item) => item._id !== deleted));
    });
=======
    console.log("Socket says card added:", newCard);
    setData((prev) => [newCard, ...prev]); 
  });

    socket.on("cardDeleted", (deletedId) => {
      setData((prev) => prev.filter((item) => item._id !== deletedId));
    });

    return () => {
      socket.off("cardDeleted");
    };
>>>>>>> 5b43ff8e1f3546aa054cdbb8884a6136d0f944be
  }, []);

  const handleDelete = async () => {
    try {
      await axios.delete(`/api/v1/response/${selectedId}`);
      fetchData();
      setShowModal(false);
      setSelectedId(null);
    } catch (err) {
      console.log("err while deleting the response", err);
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
          <AnimatePresence>
            {data.map((item) => (
              <motion.div
                key={item._id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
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

                  {/* Delete Button */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => {
                      setSelectedId(item._id);
                      setShowModal(true);
                    }}
                    className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-full shadow-md transition"
                  >
                    <Trash2 size={18} />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Confirmation Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full text-center"
            >
              <XCircle className="mx-auto text-red-500" size={60} />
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Cards;
