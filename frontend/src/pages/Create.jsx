import { useState, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function Create() {
  const [form, setForm] = useState({ name: "", phone: "", title: "" });
  const [image, setImage] = useState(null);
  const fileInputRef = useRef();
  const navigate = useNavigate();
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    console.log(form);
  };

  const handleImageChange = (e) => {
    const file = e.target.files;
    console.log(file);
    setImage(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("phone", form.phone);
    formData.append("title", form.title);
    formData.append("image", fileInputRef.current.files[0]);

    console.log(formData);
    const res = await axios.post("/api/v1/response/create", formData);

    console.log(res);
    setForm({ name: "", phone: "", title: "" });
    setImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <>
      <div className="flex justify-end">
        <button
          onClick={(e) => navigate("/")}
          className="bg-blue-600  text-white font-bold text-xl p-3 rounded-md m-2"
        >
          Home
        </button>
      </div>
      <div className=" flex justify-center  ">
        <div className="grid grid-cols-1 content-center h-screen">
          <div className="border p-2 rounded-md">
            <div>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="border p-3 text-md m-1 w-55 rounded-md"
                placeholder="enter name"
              ></input>
            </div>
            <div>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className="border p-3 text-md m-1 w-55 rounded-md"
                placeholder="enter phone number"
              ></input>
            </div>
            <div>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                className="border p-3 text-md m-1 w-55 rounded-md "
                placeholder="enter title"
              ></input>
            </div>
            <div>
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleImageChange}
                className="border p-3 text-md m-1 w-55 rounded-md hover:bg-gray-100"
              />
            </div>
            <div>
              <button
                onClick={handleSubmit}
                className="p-3 text-white font-bold text-xl rounded-md bg-blue-500 w-full my-2"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Create;
