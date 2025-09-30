import { useState, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Upload, Home, CheckCircle } from "lucide-react";

function Create() {
  const [form, setForm] = useState({ name: "", phone: "", title: "" });
  const [errors, setErrors] = useState({});
  const [image, setImage] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const fileInputRef = useRef();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleImageChange = (e) => {
    const file = e.target.files;
    if (file && file.length > 0) {
      setImage(file);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.phone.trim()) newErrors.phone = "Phone is required";
    if (!form.title.trim()) newErrors.title = "Title is required";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("phone", form.phone);
    formData.append("title", form.title);
    if (fileInputRef.current.files[0]) {
      formData.append("image", fileInputRef.current.files[0]);
    }

    try {
      await axios.post("/api/v1/response/create", formData);
      setForm({ name: "", phone: "", title: "" });
      setImage(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      setShowModal(true); // show success modal
    } catch (error) {
      console.error("Submission failed:", error);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    navigate("/"); // move to home after closing modal
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-100 flex flex-col items-center p-6">
      {/* Top bar */}
      <div className="w-full flex justify-end max-w-2xl">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg shadow transition-colors"
        >
          <Home size={18} /> Home
        </button>
      </div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md mt-10 p-8 bg-white rounded-2xl shadow-xl"
      >
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Create Entry
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Inputs */}
          {["name", "phone", "title"].map((field) => (
            <div key={field} className="relative">
              <input
                type="text"
                name={field}
                value={form[field]}
                onChange={handleChange}
                className={`peer w-full border-b-2 ${
                  errors[field]
                    ? "border-red-500 focus:border-red-600"
                    : "border-gray-300 focus:border-blue-600"
                } outline-none p-3 bg-transparent text-gray-800 placeholder-transparent`}
                placeholder={field}
              />
              <label className="absolute left-3 top-2 text-gray-500 text-sm peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-sm transition-all capitalize">
                {field}
              </label>
              {errors[field] && (
                <p className="text-red-500 text-sm mt-1">{errors[field]}</p>
              )}
            </div>
          ))}

          {/* File Upload */}
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-500 transition cursor-pointer">
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleImageChange}
              className="hidden"
              id="fileUpload"
            />
            <label
              htmlFor="fileUpload"
              className="flex flex-col items-center gap-2 cursor-pointer"
            >
              <Upload size={24} className="text-gray-500" />
              <span className="text-gray-600">Click to upload image (optional)</span>
              <span className="text-xs text-gray-400">PNG, JPG, JPEG allowed</span>
            </label>
          </div>

          {/* Image Preview */}
          {image && (
            <div className="flex justify-center mt-4">
              <img
                src={URL.createObjectURL(image[0])}
                alt="Preview"
                className="w-32 h-32 object-cover rounded-xl shadow"
              />
            </div>
          )}

          {/* Submit */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl shadow-lg transition-all"
          >
            Submit
          </motion.button>
        </form>
      </motion.div>

      {/* Success Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full text-center"
          >
            <CheckCircle className="mx-auto text-green-500" size={50} />
            <h3 className="text-2xl font-bold text-gray-800 mt-4">
              Success!
            </h3>
            <p className="text-gray-600 mt-2">
              Your data has been saved successfully.
            </p>
            <button
              onClick={handleCloseModal}
              className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg shadow"
            >
              OK
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default Create;
