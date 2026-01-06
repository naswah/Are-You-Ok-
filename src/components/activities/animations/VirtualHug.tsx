import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, CheckCircle2 } from 'lucide-react';

interface VirtualHugProps {
  onComplete: () => void;
}

const VirtualHug = ({ onComplete }: VirtualHugProps) => {
  const [hugged, setHugged] = useState(false);

  const handleHug = () => {
    setHugged(true);
    setTimeout(() => onComplete(), 3000);
  };

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Virtual Hug 🤗</h2>
        <p className="text-muted-foreground">You deserve comfort and care.</p>
      </div>

      <div className="flex flex-col items-center justify-center min-h-[300px] gap-6">
        {!hugged ? (
          <>
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="text-8xl"
            >
              🤗
            </motion.div>
            <motion.button
              onClick={handleHug}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all flex items-center gap-2"
            >
              <Heart className="w-5 h-5" />
              Receive a Hug
            </motion.button>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
              }}
              className="text-8xl mb-4"
            >
              💙
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <CheckCircle2 className="w-12 h-12 mx-auto mb-2 text-primary" />
              <h3 className="text-xl font-bold text-foreground mb-2">You are loved 💙</h3>
              <p className="text-muted-foreground">Take care of yourself.</p>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default VirtualHug;
