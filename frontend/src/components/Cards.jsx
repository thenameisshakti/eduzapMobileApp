import axios from "axios";
import React, { useEffect, useState } from "react";

function Cards() {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    try {
      // console.log("here")
      const response = await axios.get("/api/v1/response");
      console.log(response.data.data);
      if (response.data.data) {
        setData(response.data.data);
        // console.log('here')
      }
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [data]);

  const handleDelete = async (id) => {
    try {
      //   console.log("click", id);
      const res = await axios.delete(`/api/v1/response/${id}`);
      console.log(res.data);
      fetchData();
    } catch (err) {
      console.log("err while deleting the response", err);
    }
  };

  return (
    <div className="grid grid-cols-3 gap-4">
      {data.map((item) => (
        <div
          key={item._id}
          className="m-3 border rounded-lg overflow-hidden shadow"
        >
          <div className="h-80">
            <img
              src={item.image}
              alt="Image"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="border-t  p-2 grid grid-cols-2 items-center">
            <div className="">
              <div className="font-bold text-2xl">{item.title}</div>
              <div className="text-sm text-gray-600">@{item.name}</div>
            </div>
            <div className=" text-right ">
              <button
                onClick={() => handleDelete(item._id)}
                className="p-2   bg-red-700 text-white rounded font-bold text-xl hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Cards;
