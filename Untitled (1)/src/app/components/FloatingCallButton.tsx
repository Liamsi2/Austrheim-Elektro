import { Phone } from 'lucide-react';

export default function FloatingCallButton() {
  return (
    <a
      href="tel:+4756162600"
      className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 rounded-full shadow-2xl hover:from-blue-700 hover:to-blue-800 transition-all hover:scale-110 group"
      aria-label="Ring oss"
    >
      <Phone className="w-6 h-6 group-hover:animate-bounce" />
    </a>
  );
}
