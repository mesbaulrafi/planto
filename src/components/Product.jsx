import React from "react";
import Images from "./Images";
import { IoBagHandleSharp, IoHeart, IoHeartOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Product = ({
  product,
  productImg,
  productTitle,
  productPrice,
  productDesription,
}) => {
  const { addToCart, toggleWishlist, isInWishlist, setIsCartOpen } = useCart();

  const img = product?.image ?? productImg;
  const title = product?.name ?? productTitle;
  const desc = product?.description ?? productDesription;
  const priceText = product ? `Rs. ${product.price}/-` : productPrice;
  const productId = product?.id;
  const wishlisted = productId ? isInWishlist(productId) : false;

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, 1);
    setIsCartOpen(true);
  };

  return (
    <div className="flex flex-col items-center w-full sm:w-[48%] lg:w-[30%]">
      {/* Text Part  */}
      <div className="mt-20 sm:mt-25 border-2 border-white/10 p-5 sm:p-8 rounded-[35px] sm:rounded-[45px] bg-white/5 backdrop-blur-[5px] w-full max-w-[450px] h-[330px] sm:h-[630px] lg:h-[500px] flex flex-col justify-end relative [clip-path:polygon(51%_7%,85%_0,100%_0,100%_100%,0_100%,0_0,15%_0)] ">
        <div className="">
          <h5 className="opacity-75 text-[24px] sm:text-[30px] lg:text-[38px] my-3  sm:my-5">
            {productId ? <Link to={`/product/${productId}`}>{title}</Link> : title}
          </h5>
          <p className="opacity-75 text-lg sm:text-xl lg:text-2xl py-5 sm:py-9 lg:py-4">{desc}</p>
          <div className="flex justify-between opacity-75 items-center">
            <div className="">
              <p className="opacity-75 text-[24px] sm:text-[30px] lg:text-[38px]">{priceText}</p>
            </div>
            <div className="flex items-center gap-2">
              {product && (
                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  aria-label={wishlisted ? `Remove ${title} from wishlist` : `Add ${title} to wishlist`}
                  className="border-2 p-3 sm:p-3.5 rounded-xl cursor-pointer"
                >
                  {wishlisted ? (
                    <IoHeart className="text-xl sm:text-2xl text-emerald-400" />
                  ) : (
                    <IoHeartOutline className="text-xl sm:text-2xl opacity-75" />
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={handleAddToCart}
                aria-label={`Add ${title} to cart`}
                className="border-2 p-3 sm:p-3.5 rounded-xl cursor-pointer"
              >
                <IoBagHandleSharp className="text-xl sm:text-2xl opacity-75" />
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Images Part  */}
      <div className="relative w-full">
        <Images
          imgSrc={img}
          className={"absolute bottom-[220px] lg:bottom-[260px] sm:bottom-[430px] left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0 w-[200px] sm:w-auto pointer-events-none"}
        />
      </div>
    </div>
  );
};

export default Product;
