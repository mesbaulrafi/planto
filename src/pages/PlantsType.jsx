import React, { useState, useMemo } from "react";
import Container from "../components/Container";
import Images from "../components/Images";
import PlTree1 from "/src/assets/plTee1.webp";
import Button from "../components/Button";
import Product from "../components/Product";
import { plantTypes } from "../data/products";
import { useStore } from "../context/StoreContext";

const PlantsType = () => {
  const { products, allCategories } = useStore();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [priceRange, setPriceRange] = useState("all");

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const matchCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchType =
        selectedType === "All" || item.plantType === selectedType;

      let matchPrice = true;
      if (priceRange === "under-400") matchPrice = item.price < 400;
      else if (priceRange === "400-600")
        matchPrice = item.price >= 400 && item.price <= 600;
      else if (priceRange === "above-600") matchPrice = item.price > 600;

      return matchCategory && matchType && matchPrice;
    });
  }, [products, selectedCategory, selectedType, priceRange]);

  return (
    <>
      <Container className={"pt-20 sm:pt-24 pb-10"}>
        <div className="">
          {/* Our Top Selling Heading */}
          <div className="py-10 sm:py-17.5 text-center flex justify-center">
            <div className="relative inline-block">
              <div className="absolute top-0 right-0 w-10 h-10 sm:w-16 sm:h-16 border-t-4 border-r-4 border-[#abffb369] rounded-tr-[20px]"></div>
              <div className="absolute bottom-0 left-0 w-10 h-10 sm:w-16 sm:h-16 border-b-4 border-l-4 border-[#abffb3aa] rounded-bl-[20px]"></div>
              <h2 className="text-[32px] sm:text-[42px] lg:text-[55px] font-semibold px-5">
                Our Top Selling
              </h2>
            </div>
          </div>
          {/* Our Top Selling Heading End */}

          <div className="">
            {/* Product Details */}
            <div className="border-2 border-white/10 p-5 sm:p-8 rounded-[30px] sm:rounded-[45px] bg-white/5 backdrop-blur-[5px]">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                {/* Image */}
                <div className="w-full lg:w-auto flex justify-center">
                  <Images imgSrc={PlTree1} className={"max-w-[300px] sm:max-w-[400px] lg:max-w-none w-full"} />
                </div>
                {/* Text */}
                <div className="w-full lg:w-[610px]">
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl opacity-75 text-center lg:text-left">
                    We Have Small And Best O2 Plants Collection's
                  </h3>
                  <p className="py-6 sm:py-10.5 text-lg sm:text-xl lg:text-2xl opacity-75 text-center lg:text-left">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua
                  </p>
                  <p className="text-lg sm:text-xl lg:text-2xl opacity-75 text-center lg:text-left">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua. Ut enim ad minim veniam.
                  </p>
                  <div className="flex justify-center lg:justify-start">
                    <Button btnText={"Explore"} className={"mt-8 sm:mt-10.5"} />
                  </div>
                </div>
              </div>
            </div>
            {/* Product Details End */}

            {/* Category, Price & Plant Type Filters */}
            <div className="mt-12 border-2 border-white/10 p-4 sm:p-6 rounded-3xl bg-white/5 backdrop-blur-[5px] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
              {/* Category Pills */}
              <div className="flex flex-wrap gap-2.5">
                {allCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-sm sm:text-base border transition-colors cursor-pointer ${
                      selectedCategory === cat
                        ? "bg-white text-black border-white font-semibold"
                        : "border-white/25 text-white/80 hover:bg-white/10"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Price & Plant Type Dropdowns */}
              <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  aria-label="Filter by plant type"
                  className="bg-[#1b2316] text-white border border-white/25 rounded-xl px-4 py-2 text-sm sm:text-base outline-none cursor-pointer"
                >
                  {plantTypes.map((type) => (
                    <option key={type} value={type}>
                      Type: {type}
                    </option>
                  ))}
                </select>

                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  aria-label="Filter by price"
                  className="bg-[#1b2316] text-white border border-white/25 rounded-xl px-4 py-2 text-sm sm:text-base outline-none cursor-pointer"
                >
                  <option value="all">Price: All</option>
                  <option value="under-400">Under Rs. 400</option>
                  <option value="400-600">Rs. 400 - Rs. 600</option>
                  <option value="above-600">Above Rs. 600</option>
                </select>
              </div>
            </div>

            {/* Top Selling Product Part */}
            <div className="py-20 sm:py-40">
              {filteredProducts.length === 0 ? (
                <div className="text-center py-12 text-white/75">
                  <p className="text-xl mb-4">No plants match the selected filters.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("All");
                      setSelectedType("All");
                      setPriceRange("all");
                    }}
                    className="border border-white/50 px-6 py-2.5 rounded-xl text-white hover:bg-white/10 cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center sm:justify-between gap-y-32 sm:gap-y-16 gap-x-4">
                  {filteredProducts.map((item) => (
                    <Product key={item.id} product={item} />
                  ))}
                </div>
              )}
            </div>
            {/* Top Selling Product Part End */}
          </div>
        </div>
      </Container>
    </>
  );
};

export default PlantsType;
