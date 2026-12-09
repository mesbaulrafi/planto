import React from "react";
import { Link } from "react-router-dom";
import Container from "../components/Container";

const sections = [
  {
    title: "1. Information We Collect",
    body: "When you browse Planto, create an account, or place an order, we collect basic details such as your name, email address, phone number, and shipping address so we can deliver your plants smoothly.",
  },
  {
    title: "2. How We Use Your Data",
    body: "Your information is used strictly to process orders, provide order status updates, save your wishlist and delivery addresses, and respond to customer support inquiries.",
  },
  {
    title: "3. Local Storage & Preferences",
    body: "Planto uses browser local storage to remember your shopping cart, wishlist, and signed-in session across visits so your selections are never lost.",
  },
  {
    title: "4. Data Protection & Contact",
    body: "We never sell or rent your personal information to third parties. If you have any privacy questions or wish to update your details, please reach out via our Contact page.",
  },
];

const Privacy = () => {
  return (
    <Container className="pt-28 pb-16 text-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10 flex justify-center">
          <div className="relative inline-block">
            <div className="absolute top-0 right-0 w-10 h-10 sm:w-14 sm:h-14 border-t-4 border-r-4 border-[#abffb369] rounded-tr-[20px]"></div>
            <div className="absolute bottom-0 left-0 w-10 h-10 sm:w-14 sm:h-14 border-b-4 border-l-4 border-[#abffb3aa] rounded-bl-[20px]"></div>
            <h1 className="text-3xl sm:text-5xl font-semibold px-6 py-2">
              Privacy Policy
            </h1>
          </div>
        </div>

        <div className="border-2 border-white/10 rounded-[35px] sm:rounded-[45px] bg-white/5 backdrop-blur-md p-6 sm:p-10 space-y-8">
          <p className="text-white/70 text-sm sm:text-base leading-relaxed">
            Last updated: December 2026. At Planto, we respect your privacy and
            are committed to protecting the personal details you share while
            shopping for indoor and outdoor plants.
          </p>

          <div className="space-y-6">
            {sections.map((sec) => (
              <div
                key={sec.title}
                className="border border-white/10 rounded-2xl bg-white/[0.03] p-5 sm:p-6"
              >
                <h2 className="text-xl sm:text-2xl font-semibold text-emerald-300 mb-2">
                  {sec.title}
                </h2>
                <p className="text-white/75 text-sm sm:text-base leading-relaxed">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="border border-white/50 px-6 py-2.5 rounded-xl hover:bg-white/10 transition-colors"
            >
              Contact Support
            </Link>
            <Link
              to="/plants-type"
              className="bg-white text-black font-semibold px-6 py-2.5 rounded-xl hover:bg-white/90 transition-colors"
            >
              Browse Plants
            </Link>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default Privacy;
