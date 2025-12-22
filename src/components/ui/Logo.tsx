import { Pizza } from 'lucide-react';

interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

const Logo = ({ variant = 'dark', className = '' }: LogoProps) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-gray-900';
  
  return (
    <div className={`flex items-center ${className}`}>
      <Pizza size={28} className="text-red-700 mr-2" />
      <div className="flex flex-col">
        <span className={`font-bold text-xl ${textColor}`}>La Storia</span>
        <span className={`text-xs -mt-1 ${variant === 'light' ? 'text-gray-300' : 'text-gray-600'}`}>
          Pizzeria Italienne
        </span>
      </div>
    </div>
  );
};

export default Logo;