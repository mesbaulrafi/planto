import React, { useState } from "react";
import Blurdiv from "../components/Blurdiv";
import { useStore } from "../context/StoreContext";
import { useToast } from "../context/ToastContext";

const Contact = () => {
  const { addMessage } = useStore();
  const { showToast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setIsSending(true);
    setTimeout(() => {
      addMessage({ name, email, message });
      setName("");
      setEmail("");
      setMessage("");
      setIsSending(false);
      setSent(true);
      showToast("Message sent successfully!", "success");
    }, 400);
  };

  return (
    <section className="py-24 bg-[#0d110d] flex flex-col items-center">
      <div className="container mx-auto px-4">
        <h2 className="font-inter font-semibold text-[48px] text-center pb-16 text-white">
          Contact Us
        </h2>

        <form onSubmit={handleSubmit}>
          <Blurdiv className="max-w-[500px] m-auto flex flex-col gap-5">
            {sent && (
              <p className="text-sm text-emerald-300 bg-emerald-500/10 border border-emerald-400/30 rounded-2xl px-4 py-3 text-center">
                Message sent! Our team will review it shortly.
              </p>
            )}

            {/* Name Input */}
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setSent(false);
              }}
              placeholder="Name"
              required
              className="w-full bg-[#5e635b] border-none outline-none p-4 rounded-[20px] text-white placeholder:text-[#a0a29e]"
            />

            {/* Email Input */}
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSent(false);
              }}
              placeholder="Email"
              required
              className="w-full bg-[#5e635b] border-none outline-none p-4 rounded-[20px] text-white placeholder:text-[#a0a29e]"
            />

            {/* Message Textarea */}
            <textarea
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setSent(false);
              }}
              placeholder="Message"
              rows="6"
              required
              className="w-full bg-[#3d4339] border-none outline-none p-4 rounded-[25px] text-white placeholder:text-[#a0a29e] resize-none"
            ></textarea>

            {/* Submit Button Centering */}
            <div className="flex justify-center mt-2">
              <button
                type="submit"
                disabled={isSending}
                className="bg-[#373d32] hover:bg-[#464e40] transition-colors text-white text-4xl font-bold rounded-[40px] backdrop-blur-[5px] py-4 px-[70px] cursor-pointer disabled:opacity-60"
              >
                {isSending ? "Sending..." : "Submit"}
              </button>
            </div>
          </Blurdiv>
        </form>
      </div>
    </section>
  );
};

export default Contact;
