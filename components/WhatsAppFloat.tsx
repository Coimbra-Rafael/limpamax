import WhatsAppIcon from "@/components/WhatsAppIcon";

export default function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/5511999999999"
      title="Fale pelo WhatsApp"
      aria-label="Fale pelo WhatsApp"
      className="fixed bottom-7 right-7 z-[999] w-14 h-14 bg-[#25d366] rounded-full flex items-center justify-center text-white shadow-[0_4px_20px_rgba(37,211,102,0.5)] hover:scale-110 transition-transform"
    >
      <WhatsAppIcon className="w-7 h-7" />
    </a>
  );
}
