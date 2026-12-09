import React from "react";
import { Link } from "react-router-dom";
import Container from "../components/Container";

const Error = () => {
  return (
    <Container className="pt-32 pb-20 text-white">
      <div className="max-w-xl mx-auto border-2 border-white/15 rounded-[35px] sm:rounded-[45px] bg-white/5 backdrop-blur-md p-8 sm:p-12 text-center">
        <p className="text-7xl sm:text-8xl font-bold text-emerald-400 tracking-tight">
          404
        </p>
        <h1 className="text-2xl sm:text-3xl font-semibold mt-4 mb-3">
          Page Not Found
        </h1>
        <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-8">
          Looks like this branch grew in another direction. The page you are
          looking for does not exist or has been moved.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="bg-white text-black font-semibold px-7 py-3 rounded-xl hover:bg-white/90 transition-colors"
          >
            Back to Home
          </Link>
          <Link
            to="/plants-type"
            className="border border-white/50 px-7 py-3 rounded-xl hover:bg-white/10 transition-colors"
          >
            Explore Plants
          </Link>
        </div>
      </div>
    </Container>
  );
};

export default Error;
