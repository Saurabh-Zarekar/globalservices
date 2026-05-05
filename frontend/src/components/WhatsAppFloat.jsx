import React from "react";
import { MessageCircle } from "lucide-react";

const phone = "918856984024"; // country code + number, no +
const message = encodeURIComponent(
  "Hi, I'd like to know more about admission counselling at GlobalAdmissionService."
);

const WhatsAppFloat = () => {
  return (
    <a
      href={`https://wa.me/${phone}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      data-testid="whatsapp-float-button"
      className="fixed bottom-6 left-6 md:bottom-8 md:left-8 z-40 group"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping" />
      <div className="relative h-14 w-14 md:h-16 md:w-16 rounded-full bg-[#25D366] hover:bg-[#1ebe57] shadow-xl flex items-center justify-center transition-transform group-hover:scale-105">
        <MessageCircle className="h-6 w-6 md:h-7 md:w-7 text-white" strokeWidth={2.2} fill="white" />
      </div>
      <span className="absolute left-full ml-3 top-1/2 -translate-y-1/2 whitespace-nowrap bg-[#0B2046] text-white text-xs font-medium px-3 py-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hidden md:block">
        Chat with counsellor
      </span>
    </a>
  );
};

export default WhatsAppFloat;
