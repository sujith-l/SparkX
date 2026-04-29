import { motion } from 'framer-motion';

const Card = ({ 
  children, 
  className = '', 
  hover = true,
  delay = 0,
  ...props 
}) => {
  const cardStyles = `
    bg-white rounded-2xl shadow-lg border border-gray-100
    ${hover ? 'transition-all duration-300 hover:shadow-xl hover:-translate-y-2' : ''}
    ${className}
  `;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className={cardStyles}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;
