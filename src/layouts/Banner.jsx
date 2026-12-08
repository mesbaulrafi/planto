import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaAngleRight } from "react-icons/fa6";
import { IoBagHandleSharp } from "react-icons/io5";

import Container from "../components/Container";
import Button from "../components/Button";
import Images from "../components/Images";
import Blurdiv from "../components/Blurdiv";

import ReveiwOne from "/src/assets/reviewImg1.png";
import Tree1 from "/src/assets/tree1.png";
import Tree2 from "/src/assets/tree2.png";
import Tree3 from "/src/assets/tree3.png";
import Start from "/src/assets/Start.png";
import PlayBtn from "/src/assets/playBtn.png";


// Topproduct (image LEFT, info RIGHT)
const Topproduct = ({ productImg, productTitle, productDesription, productPrice }) => {
  return (
    <div className="mt-10 md:mt-20 lg:mt-35 px-4 md:px-8 py-6 lg:py-8 border-2 border-white/10 rounded-[60px] md:rounded-[100px] lg:rounded-[151px] bg-white/5 backdrop-blur-md">
      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-6">
        {/* Image */}
        <div className="w-full flex justify-center">
          <Images
            imgSrc={productImg}
            className={"w-full max-w-[280px] aspect-square object-contain mx-auto"}
          />
        </div>
        {/* Info */}
        <div className="py-4 md:py-8 text-center md:text-left">
          <h4 className="text-2xl md:text-3xl lg:text-[38px] font-semibold">{productTitle}</h4>
          <p className="text-base md:text-lg lg:text-[20px] py-4 md:py-6">
            {productDesription}
          </p>
          <p className="text-2xl md:text-3xl lg:text-[38px] font-semibold pb-4 md:pb-6">{productPrice}</p>
          <div className="flex gap-x-5 md:gap-x-8 justify-center md:justify-start">
            <Button btnText={"Explore"} />
            <div className="border-2 p-3 md:p-3.5 rounded-xl cursor-pointer">
              <IoBagHandleSharp />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


// Buttomproduct (info LEFT, image RIGHT)
const Buttomproduct = ({ productImg, productTitle, productDesription, productPrice }) => {
  return (
    <div className="mt-10 md:mt-20 lg:mt-50 px-4 md:px-14 lg:px-28 border-2 border-white/10 p-6 md:p-8 rounded-[60px] md:rounded-[100px] lg:rounded-[151px] bg-white/5 backdrop-blur-md">
      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-6">
        {/* Info */}
        <div className="py-6 md:py-10 lg:py-15 text-center md:text-left order-2 md:order-1">
          <h4 className="text-2xl md:text-3xl lg:text-[38px] font-semibold">{productTitle}</h4>
          <p className="text-base md:text-lg lg:text-[20px] w-full max-w-[700px] py-4 md:py-6 mx-auto md:mx-0">
            {productDesription}
          </p>
          <p className="text-2xl md:text-3xl lg:text-[38px] font-semibold pb-4 md:pb-6">{productPrice}</p>
          <div className="flex gap-x-5 md:gap-x-8 justify-center md:justify-start">
            <Button btnText={"Explore"} />
            <div className="border-2 p-3 md:p-3.5 rounded-xl cursor-pointer">
              <IoBagHandleSharp />
            </div>
          </div>
        </div>
        {/* Image */}
        <div className="w-full flex justify-center order-1 md:order-2">
          <Images
            imgSrc={productImg}
            className={"w-full max-w-[280px] aspect-square object-contain mx-auto"}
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
      <div className="bg-[url('/src/assets/bg_home.png')] bg-center bg-cover bg-no-repeat py-5">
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-end mb-10 md:mb-20 mt-16 md:mt-28 lg:mt-40 gap-8 md:gap-6">

            {/* Review Card */}
            <div className="w-full border-2 border-white/10 py-8 md:py-11 px-6 md:px-9 rounded-[35px] md:rounded-[45px] bg-white/5 backdrop-blur-md">
              <div className="flex items-center gap-x-5 md:gap-x-7 pb-5 md:pb-7">
                <Images
                  imgSrc={ReveiwOne}
                  className="w-12 h-12 md:w-[58px] md:h-[58px] rounded-full object-cover"
                />
                <div>
                  <p className="text-lg md:text-[22px]">Zila</p>
                  <Images imgSrc={Start} />
                </div>
              </div>
              <p className="opacity-75 font-light leading-relaxed text-sm md:text-base">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt...
              </p>
            </div>

            {/* Calathea Product Card */}
            <div className="w-full sm:col-span-1 lg:col-start-3">
              <Blurdiv className={"p-6 md:p-8"}>
                <div className="flex flex-col">
                  <Images
                    imgSrc={currentHeroProduct.productImg}
                    className={"w-full max-w-[240px] aspect-square object-contain mx-auto mb-4"}
                  />
                  <p className="text-lg md:text-2xl font-light opacity-75">
                    {currentHeroProduct.productSubtitle}
                  </p>
                  <p className="opacity-75 text-2xl md:text-[38px] my-3 md:my-5">
                    {currentHeroProduct.productTitle}
                  </p>
                  <div className="flex items-center justify-between pr-3 md:pr-4">
                    <Button btnText={"Buy Now"} />
                    <FaAngleRight />
                  </div>
                  {/* Slide dots */}
                  <div className="flex gap-2 mt-4 md:mt-5">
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
