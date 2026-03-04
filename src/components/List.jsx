import axios from "axios";
import React, { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";

const List = () => {
  const [products, setProducts] = useState([]);
  const url = "http://localhost:7000";
  const fetchProductsn = async () => {
    const res = await axios.get(`${url}/api/product/list`);
    if (res.data.success) {
      setProducts(res.data.data);
    } else {
      console.log("Error");
    }
  };
  useEffect(() => {
    fetchProductsn();
  }, []);
  const handeleDelete = async (id) => {
    const token = localStorage.getItem("adminToken");
    const res = await axios.post(
      `${url}/api/product/remove`,
      { id: id },
      {
        headers: { Authorization: `Bearer ${token}` },
      },
    );
    await fetchProductsn();
    if (res.data.success) {
      console.log("success");
    } else {
      console.log("Error");
    }
  };

  return (
    <section className="relative w-full md:ml-64 min-h-screen  bg-linear-to-r from-indigo-900 via-purple-800 to-pink-900 text-white py-24 px-6 sm:px-10">
      <div className="relative z-10 max-w-6xl mx-auto ">
        <h2 className="text-3xl font-bold mb-8  text-center">List products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product._id}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 flex flex-col justify-between shadow-lg "
            >
              <img
                src={`${url}/images/` + product.images[0]}
                className="w-full h-48 object-contain md-4 rounded-xl"
              />
              <h3 className="text-lg font-semibold">{product.name}</h3>
              <p className="text-gray-400 text-sm md-2 truncate">
                {product.description}
              </p>
              <p className="text-cyan-300 font-bold md-2">${product.price}</p>
              <p className="text-gray-200  mb-4">{product.category}</p>
              <button
                onClick={() => handeleDelete(product._id)}
                className=" bg-red-500 px-4 py-2 rounded -xl text-white font-semibold hover:bg-red-600 transition-all   "
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default List;
