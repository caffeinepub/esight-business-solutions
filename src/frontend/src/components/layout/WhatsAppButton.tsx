import { motion } from "motion/react";
import { SiWhatsapp } from "react-icons/si";

export function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hi eSight! I'd like to discuss a project. Can we connect?",
  );
  const whatsappUrl = `https://wa.me/919876543210?text=${message}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      data-ocid="whatsapp.button"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center text-white shadow-lg"
      style={{ backgroundColor: "#25D366" }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Pulse ring */}
      <span
        className="absolute inset-0 rounded-full animate-ping opacity-30"
        style={{ backgroundColor: "#25D366" }}
      />
      <SiWhatsapp className="w-7 h-7 relative z-10" />
    </motion.a>
  );
}
