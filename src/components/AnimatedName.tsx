import { motion } from 'framer-motion';

interface AnimatedNameProps {
  name: string;
}

export default function AnimatedName({ name }: AnimatedNameProps) {
  return (
    <div className="inline-block">
      {name.split('').map((letter, index) => (
        <motion.span
          key={index}
          className="hover-letter"
          whileHover={{
            y: -5,
            rotate: Math.random() * 20 - 10,
            scale: 1.2,
            transition: { duration: 0.2 }
          }}
          style={{ display: 'inline-block' }}
        >
          {letter}
        </motion.span>
      ))}
    </div>
  );
}