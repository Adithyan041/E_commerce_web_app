import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// Default images for each category
import ShirtImg from "../assets/Shirts.jpg";
import TshirtImg from "../assets/Tshirts.jpg";
import HoodieImg from "../assets/Hoodie.jpg";
import JeansImg from "../assets/Jeans.jpg";
import ShortsImg from "../assets/shorts.jpg";
import OthersImg from "../assets/others.jpg";

const FeaturedCollections = () => {
  const navigate = useNavigate();

  const collections = [
    { id: 1, title: "Shirts", desc: "Premium formal and casual shirts.", img: ShirtImg },
    { id: 2, title: "TShirts", desc: "Trendy graphic and plain tees.", img: TshirtImg },
    { id: 3, title: "Hoodies", desc: "Warm & stylish hoodies for all seasons.", img: HoodieImg },
    { id: 4, title: "Jeans", desc: "Slim fit, regular fit, and more.", img: JeansImg },
    { id: 5, title: "Shorts", desc: "Comfortable wear for casual outings.", img: ShortsImg },
    { id: 6, title: "Others", desc: "More exciting fashion categories.", img: OthersImg },
  ];

  return (
    <section className="max-w-7xl w-full mt-16 mx-auto px-4">
      <h2 className="text-white text-3xl font-bold mb-6 tracking-wide">
        Featured Collections
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {collections.map((collection) => (
          <div
            key={collection.id}
            className="bg-white rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
            onClick={() =>
              navigate(`/products?category=${collection.title.toLowerCase()}`)
            }
          >
            <img
              src={collection.img} // Always use default category image
              alt={collection.title}
              className="w-full h-48 object-cover transition-transform duration-500 hover:scale-110"
            />
            <div className="p-4">
              <h3 className="text-gray-800 font-semibold text-lg">{collection.title}</h3>
              <p className="text-gray-600 text-sm mt-2">{collection.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedCollections;
