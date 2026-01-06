import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Droplet } from 'lucide-react';

interface WaterBottleProps {
  onComplete: () => void;
  visual?: boolean;
  clickable?: boolean;
}

const WaterBottle = ({ onComplete, visual, clickable }: WaterBottleProps) => {
  const [waterLevel, setWaterLevel] = useState(0);
  const [completed, setCompleted] = useState(false);
  const targetLevel = 8;

  const handleDrink = () => {
    if (waterLevel < targetLevel) {
      setWaterLevel((level) => {
        const newLevel = level + 1;
        if (newLevel >= targetLevel) {
          setCompleted(true);
          setTimeout(() => onComplete(), 2000);
        }
        return newLevel;
      });
    }
  };

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Hydration Tracker 💧</h2>
        <p className="text-muted-foreground">Stay hydrated throughout the day!</p>
      </div>

      <div className="wellness-card p-6 max-w-lg mx-auto">
        {visual ? (
          <div className="flex flex-col items-center gap-6">
            <div className="relative w-32 h-48 border-4 border-primary rounded-b-2xl overflow-hidden">
              <motion.div
                animate={{ height: `${(waterLevel / targetLevel) * 100}%` }}
                className="absolute bottom-0 w-full bg-primary/60"
                transition={{ duration: 0.3 }}
              />
              <div className="absolute inset-0 flex items-center justify-center text-2xl">
                {waterLevel >= targetLevel ? '💧' : '🥤'}
              </div>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground mb-2">
                {waterLevel} / {targetLevel}
              </p>
              <p className="text-sm text-muted-foreground">Glasses of water</p>
            </div>
          </div>
        ) : (
          <div className="text-center space-y-4">
            <div className="flex justify-center gap-2 flex-wrap">
              {Array.from({ length: targetLevel }).map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    scale: waterLevel > i ? 1 : 0.5,
                    opacity: waterLevel > i ? 1 : 0.3,
                  }}
                  className="text-3xl"
                >
                  <Droplet className={`w-8 h-8 ${waterLevel > i ? 'text-primary' : 'text-muted'}`} />
                </motion.div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              {waterLevel} / {targetLevel} glasses
            </p>
          </div>
        )}

        {!completed && (
          <motion.button
            onClick={handleDrink}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full mt-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <Droplet className="w-5 h-5" />
            {clickable ? 'Drink Water' : 'Mark as Drank'}
          </motion.button>
        )}

        {completed && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center mt-6"
          >
            <CheckCircle2 className="w-12 h-12 mx-auto mb-2 text-primary" />
            <h3 className="text-xl font-bold text-foreground mb-2">Hydration Goal Met! 💧</h3>
            <p className="text-muted-foreground">Great job staying hydrated!</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default WaterBottle;
