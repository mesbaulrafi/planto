import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaAngleRight } from "react-icons/fa6";
import { IoBagHandleSharp } from "react-icons/io5";

import Container from "../components/Container";
import Button from "../components/Button";
import Images from "../components/Images";
import Blurdiv from "../components/Blurdiv";

import ReveiwOne from "/src/assets/reviewImg1.png";
import Tree1 from "/src/assets/tree1.webp";
import Tree2 from "/src/assets/tree2.webp";
import Tree3 from "/src/assets/tree3.webp";
import Start from "/src/assets/Start.png";
import PlayBtn from "/src/assets/playBtn.png";


// Topproduct (image LEFT, info RIGHT)
const Topproduct = ({ productImg, productTitle, productDesription, productPrice }) => {
  return (
    <div className="mt-20 md:mt-28 lg:mt-36 px-6 md:px-10 py-6 md:py-8 border border-white/15 rounded-[45px] md:rounded-[90px] lg:rounded-[151px] bg-white/[0.04] backdrop-blur-md">
      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-6 md:gap-10">
        {/* Image */}
        <div className="w-full flex justify-center -mt-20 md:-mt-28">
          <Images
            imgSrc={productImg}
            className={"w-56 h-56 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 object-contain mx-auto drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)]"}
          />
        </div>
        {/* Info */}
        <div className="py-4 md:py-6 text-center md:text-left">
          <h4 className="text-2xl md:text-3xl lg:text-[38px] font-semibold text-white">{productTitle}</h4>
          <p className="text-base md:text-lg lg:text-[20px] text-white/75 py-4 md:py-6 leading-relaxed">
            {productDesription}
          </p>
          <p className="text-2xl md:text-3xl lg:text-[38px] font-semibold text-white pb-4 md:pb-6">{productPrice}</p>
          <div className="flex items-center gap-x-4 md:gap-x-6 justify-center md:justify-start">
            <Button btnText={"Explore"} />
            <button
              type="button"
              aria-label="Add to bag"
              className="border border-white/70 w-12 h-12 rounded-xl flex items-center justify-center text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <IoBagHandleSharp className="text-xl" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};


// Buttomproduct (info LEFT, image RIGHT)
const Buttomproduct = ({ productImg, productTitle, productDesription, productPrice }) => {
  return (
    <div className="mt-20 md:mt-28 lg:mt-36 px-6 md:px-12 lg:px-20 py-6 md:py-8 border border-white/15 rounded-[45px] md:rounded-[90px] lg:rounded-[151px] bg-white/[0.04] backdrop-blur-md">
      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-6 md:gap-10">
        {/* Info */}
        <div className="py-4 md:py-8 text-center md:text-left order-2 md:order-1">
          <h4 className="text-2xl md:text-3xl lg:text-[38px] font-semibold text-white">{productTitle}</h4>
          <p className="text-base md:text-lg lg:text-[20px] text-white/75 w-full max-w-[700px] py-4 md:py-6 mx-auto md:mx-0 leading-relaxed">
            {productDesription}
          </p>
          <p className="text-2xl md:text-3xl lg:text-[38px] font-semibold text-white pb-4 md:pb-6">{productPrice}</p>
          <div className="flex items-center gap-x-4 md:gap-x-6 justify-center md:justify-start">
            <Button btnText={"Explore"} />
            <button
              type="button"
              aria-label="Add to bag"
              className="border border-white/70 w-12 h-12 rounded-xl flex items-center justify-center text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <IoBagHandleSharp className="text-xl" />
            </button>
          </div>
        </div>
        {/* Image */}
        <div className="w-full flex justify-center order-1 md:order-2 -mt-20 md:-mt-28">
          <Images
            imgSrc={productImg}
            className={"w-56 h-56 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 object-contain mx-auto drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)]"}
          />
        </div>
      </div>
    </div>
  );
};


// Banner (main component)
const Banner = () => {
  const [activePage, setActivePage] = useState(0);

  const trendyProducts = [
    {
      id: 1,
      type: "top",
      productImg: Tree2,
      productTitle: "For Small Decs Ai Plat",
      productDesription:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
      productPrice: "Rs. 599/-",
    },
    {
      id: 2,
      type: "bottom",
      productImg: Tree3,
      productTitle: "For Fresh Decs Ai Plat",
      productDesription:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
      productPrice: "Rs. 579/-",
    },
  ];

  const currentProduct = trendyProducts[activePage];

  const [activeHeroPage, setActiveHeroPage] = useState(0);

  const heroProducts = [
    {
      id: 1,
      productImg: Tree1,
      productSubtitle: "Trendy House Plant",
      productTitle: "Calathea plant",
    },
    {
      id: 2,
      productImg: Tree2,
      productSubtitle: "Trendy House Plant",
      productTitle: "Small Deco plant",
    },
    {
      id: 3,
      productImg: Tree3,
      productSubtitle: "Trendy House Plant",
      productTitle: "Fresh Deco plant",
    },
  ];

  const currentHeroProduct = heroProducts[activeHeroPage];

  return (
    <>
      <div className="bg-[url('/src/assets/bg_home.webp')] bg-center bg-cover bg-no-repeat py-5">
        <Container>

          {/* ── Hero Text ── */}
          <div className="pt-26 md:pt-24 lg:pt-[171px]">
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[118px] text-[#c6c8c5] font-semibold leading-none tracking-tight">
              Breath Natural
            </h1>
            <p className="text-[#c6c8c5] text-base sm:text-lg md:text-xl lg:text-2xl font-medium w-full max-w-[880px] pb-5 opacity-90 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <div className="flex items-center gap-x-6 md:gap-x-9">
              <Button btnText={"Explore"} className={"text-[#c6c8c5]"} />
              <Link to={""} className="flex items-center gap-x-3 text-[#c6c8c5]">
                <Images imgSrc={PlayBtn} />
              </Link>
            </div>
          </div>

          {/* Hero Cards  */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-end mb-12 md:mb-24 mt-16 md:mt-28 lg:mt-36 gap-8 md:gap-6">

            {/* Review Card */}
            <div className="w-full border border-white/15 py-7 md:py-9 px-6 md:px-8 rounded-[35px] md:rounded-[45px] bg-white/[0.04] backdrop-blur-md">
              <div className="flex items-center gap-x-5 md:gap-x-6 pb-5">
                <Images
                  imgSrc={ReveiwOne}
                  className="w-12 h-12 md:w-[58px] md:h-[58px] rounded-full object-cover"
                />
                <div>
                  <p className="text-lg md:text-[22px] text-white">Zila</p>
                  <Images imgSrc={Start} />
                </div>
              </div>
              <p className="opacity-75 font-light leading-relaxed text-sm md:text-base text-white">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt...
              </p>
            </div>

            {/* Calathea Product Card */}
            <div className="w-full sm:col-span-1 lg:col-start-3 mt-20 sm:mt-0">
              <Blurdiv className={"border border-white/15 bg-white/[0.04] p-6 md:p-8 pt-0"}>
                <div className="flex flex-col">
                  <div className="w-full flex justify-center -mt-24 md:-mt-28 mb-4">
                    <Images
                      imgSrc={currentHeroProduct.productImg}
                      className={"w-52 h-52 md:w-64 md:h-64 object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)]"}
                    />
                  </div>
                  <p className="text-base md:text-xl font-light text-white/75">
                    {currentHeroProduct.productSubtitle}
                  </p>
                  <div className="flex items-center justify-between my-3 md:my-4">
                    <p className="text-white/85 text-2xl md:text-[34px] font-medium">
                      {currentHeroProduct.productTitle}
                    </p>
                    <FaAngleRight className="text-white/75 text-xl" />
                  </div>
                  <div className="mt-1">
                    <Button btnText={"Buy Now"} />
                  </div>
                  {/* Slide dots */}
                  <div className="flex justify-center gap-2 mt-5">
                    {heroProducts.map((_, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => setActiveHeroPage(index)}
                        className={`h-[5px] rounded-full transition-all duration-300 ${
                          activeHeroPage === index
                            ? "w-6 bg-white/70"
                            : "w-3 bg-white/25 hover:bg-white/40"
                        }`}
                        aria-label={`Slide ${index + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </Blurdiv>
            </div>

          </div>

          {/* ── Trendy Plants Section ── */}
          <div className="mb-10">

            {/* Section Title */}
            <div className="text-center mb-10 md:mb-16 flex justify-center">
              <div className="relative inline-block">
                <div className="absolute top-0 right-0 w-10 md:w-16 h-10 md:h-16 border-t-4 border-r-4 border-[#abffb369] rounded-tr-[20px]" />
                <div className="absolute bottom-0 left-0 w-10 md:w-16 h-10 md:h-16 border-b-4 border-l-4 border-[#abffb3aa] rounded-bl-[20px]" />
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[55px] font-semibold px-5">
                  Our Trendy plants
                </h2>
              </div>
            </div>

            {/* Current Product (Top or Bottom layout depending on type) */}
            {currentProduct.type === "top" ? (
              <Topproduct
                productImg={currentProduct.productImg}
                productTitle={currentProduct.productTitle}
                productDesription={currentProduct.productDesription}
                productPrice={currentProduct.productPrice}
              />
            ) : (
              <Buttomproduct
                productImg={currentProduct.productImg}
                productTitle={currentProduct.productTitle}
                productDesription={currentProduct.productDesription}
                productPrice={currentProduct.productPrice}
              />
            )}

            {/* Pagination dots */}
            <div className="flex justify-center gap-3 mt-8 md:mt-10">
              {trendyProducts.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActivePage(index)}
                  className={`h-1.5 md:h-2 rounded-full transition-all duration-300 ${
                    activePage === index
                      ? "w-7 md:w-8 bg-white/70"
                      : "w-2.5 md:w-3 bg-white/25 hover:bg-white/40"
                  }`}
                  aria-label={`Slide ${index + 1}`}
                />
              ))}
            </div>

          </div>
        </Container>
      </div>
    </>
  );
};

export default Banner;
