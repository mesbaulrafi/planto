import React from "react";
import Images from "./Images";
import Start from "/src/assets/Start.png";

const ReviewCard = ({reveiewImg,reveiewTitle,reveiewText}) => {
  return (
    <div className="w-full h-full border border-white/15 py-8 md:py-10 px-6 md:px-8 rounded-[35px] md:rounded-[45px] bg-white/[0.04] backdrop-blur-md flex flex-col justify-between">
      <div className="flex items-center gap-x-5 md:gap-x-6 pb-5 md:pb-6">
        {reveiewImg && (
          <Images
            imgSrc={reveiewImg}
            className="w-12 h-12 md:w-[58px] md:h-[58px] rounded-full object-cover"
          />
        )}
        <div>
          <p className="text-lg md:text-[22px] font-medium text-white">{reveiewTitle}</p>
          <Images imgSrc={Start} />
        </div>
      </div>
      <p className="text-white/70 font-light leading-relaxed text-sm md:text-base">{reveiewText}</p>
    </div>
  );
};

export default ReviewCard;
