import { LucideIcon } from 'lucide-react';
import { ArrowRight } from 'lucide-react';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function ServiceCard({ icon: Icon, title, description }: ServiceCardProps) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200 group cursor-pointer">
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        <Icon className="w-8 h-8 text-blue-600" />
      </div>
      <h3 className="text-xl mb-3 text-gray-900">{title}</h3>
      <p className="text-gray-600 mb-4 leading-relaxed">{description}</p>
      <button className="flex items-center gap-2 text-blue-600 group-hover:gap-3 transition-all">
        <span>Les mer</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
