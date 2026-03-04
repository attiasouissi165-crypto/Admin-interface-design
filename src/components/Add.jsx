
import React, { useState } from "react";
import axios from "axios";

const Add = () => {
  const url = "http://localhost:7000/api/product";
  const [images, setImages] = useState([]);
  const [data, setData] = useState({
    name: "",
    description: "",
    price: "",
    category: "Men",
  });

  const onChangeHandler = (e) =>
    setData({ ...data, [e.target.name]: e.target.value });
  const onImagesChange = (e) => setImages(Array.from(e.target.files));

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (images.length === 0) {
      alert("Please select at least one image");
      return;
    }

    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("description", data.description);
    formData.append("category", data.category);
    formData.append("price", Number(data.price));

    images.forEach((img) => {
      console.log("Appending image:", img.name);
      formData.append("images", img);
    });

    try {
      const token = localStorage.getItem("adminToken");
      console.log("Sending request with", images.length, "images");
      const res = await axios.post(`${url}/add`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        setData({ name: "", description: "", price: "", category: "Men" });
        setImages([]);
        alert("Product added successfully!");
      }
    } catch (err) {
      console.error("Error:", err.response?.data || err.message);
      alert(
        "Failed to add product: " +
          (err.response?.data?.message || err.message),
      );
    }
  };

  return (
    <section className="min-h-screen flex justify-center items-center bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 p-6">
      <form
        onSubmit={onSubmitHandler}
        className="bg-white/10 p-8 rounded-2xl backdrop-blur-xl w-full max-w-md text-white"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Add Product</h2>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={data.name}
          onChange={onChangeHandler}
          className="w-full mb-4 p-3 rounded bg-white/20"
          required
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={data.description}
          onChange={onChangeHandler}
          className="w-full mb-4 p-3 rounded bg-white/20"
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={data.price}
          onChange={onChangeHandler}
          className="w-full mb-4 p-3 rounded bg-white/20"
          required
        />
        <select
          name="category"
          value={data.category}
          onChange={onChangeHandler}
          className="w-full mb-4 p-3 rounded bg-white/20"
        >
          <option>Men</option>
          <option>Women</option>
        </select>
        <input
          type="file"
          name="images"
          accept="image/*"
          multiple
          onChange={onImagesChange}
          className="w-full mb-2"
        />
        <div className="grid grid-cols-2 gap-2 mb-4">
          {images.map((img, idx) => (
            <img
              key={idx}
              src={URL.createObjectURL(img)}
              alt=""
              className="w-full h-24 object-cover rounded"
            />
          ))}
        </div>
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-3 rounded-lg font-semibold"
        >
          Add Product
        </button>
      </form>
    </section>
  );
};

export default Add;
