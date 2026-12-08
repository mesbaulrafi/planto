import React from "react";
import Images from "./Images";
import { IoBagHandleSharp } from "react-icons/io5";
import { Link } from "react-router-dom";

const Product = ({
  productImg,
  productTitle,
  productPrice,
  productDesription,
}) => {
  return (
    <div className="grid grid-cols-1 w-full">
      {/* Text Part  */}
      <div className="mt-8 border-2 border-white/10 p-5 sm:p-8 rounded-[35px] sm:rounded-[45px] bg-white/5 backdrop-blur-[5px] w-full max-w-[450px] mx-auto flex flex-col justify-between gap-4">
        {/* Images Part  */}
        <div className="w-full flex justify-center">
          <Images
            imgSrc={productImg}
            className={"w-full max-w-[240px] aspect-square object-contain"}
          />
        </div>
        <div className="">
          <h5 className="opacity-75 text-[24px] sm:text-[30px] lg:text-[38px] my-3 sm:my-5">{productTitle}</h5>
          <p className="opacity-75 text-lg sm:text-xl lg:text-2xl py-3 sm:py-5 lg:py-4">{productDesription}</p>
          <div className="flex justify-between opacity-75 items-center">
            <div className="">
              <p className="opacity-75 text-[24px] sm:text-[30px] lg:text-[38px]">{productPrice}</p>
            </div>
            <div className="border-2 p-3 sm:p-3.5 rounded-xl cursor-pointer">
              <Link to={""}>
                <IoBagHandleSharp className="text-xl sm:text-2xl opacity-75" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;