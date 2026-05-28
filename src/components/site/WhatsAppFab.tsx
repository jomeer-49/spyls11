import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "./Footer";

export function WhatsAppFab() {
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring" }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-6 end-6 z-40 h-14 w-14 rounded-full bg-gradient-brand grid place-items-center shadow-brand-glow"
      aria-label="WhatsApp"
    >
      <span className="absolute inset-0 rounded-full bg-[var(--brand-cyan)] animate-ping opacity-30" />
      <MessageCircle className="relative h-6 w-6 text-primary-foreground" />
    </motion.a>
  );
}
