import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  icon,
  href,
  onClick,
  ...props 
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-full transition-all duration-300';
  
  const variants = {
    primary: 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:shadow-lg hover:scale-105',
    secondary: 'bg-white text-gray-900 border border-gray-200 hover:bg-gray-50 hover:shadow-md',
    outline: 'border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white',
    ghost: 'text-gray-600 hover:text-purple-600 hover:bg-purple-50',
    whatsapp: 'bg-green-500 text-white hover:bg-green-600 hover:shadow-lg',
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };
  
  const buttonStyles = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;
  
  const MotionComponent = href ? 'a' : motion.button;
  const motionProps = href ? { href, whileHover: { scale: 1.05 }, whileTap: { scale: 0.95 } } : { whileHover: { scale: 1.05 }, whileTap: { scale: 0.95 }, onClick, ...props };
  
  return (
    <MotionComponent className={buttonStyles} {...motionProps}>
      {children}
      {icon && <span className="ml-2">{icon}</span>}
    </MotionComponent>
  );
};

export default Button;
