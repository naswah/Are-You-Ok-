import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

interface ActivityWheelProps {
  onComplete: () => void;
  options?: string[];
}

const defaultOptions = ['Yoga', 'Doodle', 'Walk', 'Game', 'Meditation', 'Stretch'];

// Color palette for wheel segments - using HSL colors for distinct segments
const getSegmentColor = (index: number, total: number) => {
  const hue = (index * 360) / total;
  return `hsl(${hue}, 70%, 60%)`;
};

const ActivityWheel = ({ onComplete, options = defaultOptions }: ActivityWheelProps) => {
  const [spinning, setSpinning] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [rotation, setRotation] = useState(0);

  const handleSpin = () => {
    if (spinning) return;
    
    setSpinning(true);
    const spins = 5 + Math.random() * 5; // 5-10 full rotations
    const randomIndex = Math.floor(Math.random() * options.length);
    const finalRotation = rotation + spins * 360 + (360 / options.length) * randomIndex;
    
    setRotation(finalRotation);
    
    setTimeout(() => {
      setSelected(options[randomIndex]);
      setSpinning(false);
      setTimeout(() => onComplete(), 2000);
    }, 3000);
  };

  const anglePerOption = 360 / options.length;
  const radius = 95;
  const centerX = 100;
  const centerY = 100;

  const createSegmentPath = (index: number) => {
    const startAngle = (index * anglePerOption - 90) * (Math.PI / 180);
    const endAngle = ((index + 1) * anglePerOption - 90) * (Math.PI / 180);
    
    const x1 = centerX + radius * Math.cos(startAngle);
    const y1 = centerY + radius * Math.sin(startAngle);
    const x2 = centerX + radius * Math.cos(endAngle);
    const y2 = centerY + radius * Math.sin(endAngle);
    
    const largeArc = anglePerOption > 180 ? 1 : 0;
    
    return `M ${centerX} ${centerY} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`;
  };

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Spin the Activity Wheel 🎡</h2>
        <p className="text-muted-foreground">Spin to get a random activity suggestion!</p>
      </div>

      <div className="flex flex-col items-center gap-6">
        <div className="relative w-80 h-80">
          {/* Pointer at top */}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-20">
            <div className="w-0 h-0 border-l-[30px] border-l-transparent border-r-[30px] border-r-transparent border-b-[60px] border-b-primary drop-shadow-2xl" />
          </div>

          {/* Wheel */}
          <div className="relative w-full h-full">
            <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl">
              <motion.g
                animate={{ rotate: rotation }}
                transition={{ duration: 3, ease: 'easeOut' }}
                style={{ transformOrigin: '100px 100px' }}
              >
                {options.map((option, index) => {
                  const midAngle = ((index + 0.5) * anglePerOption - 90) * (Math.PI / 180);
                  const textRadius = radius * 0.7;
                  const textX = centerX + textRadius * Math.cos(midAngle);
                  const textY = centerY + textRadius * Math.sin(midAngle);
                  
                  return (
                    <g key={index}>
                      <path
                        d={createSegmentPath(index)}
                        fill={getSegmentColor(index, options.length)}
                        stroke="white"
                        strokeWidth="2"
                        className="opacity-90"
                      />
                      <text
                        x={textX}
                        y={textY}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="text-sm font-bold fill-white"
                        transform={`rotate(${index * anglePerOption + anglePerOption / 2} ${textX} ${textY})`}
                        style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}
                      >
                        {option}
                      </text>
                    </g>
                  );
                })}
              </motion.g>
            </svg>

            {/* Center circle */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-20 h-20 rounded-full bg-background border-4 border-primary shadow-xl flex items-center justify-center">
                <span className="text-3xl">🎡</span>
              </div>
            </div>
          </div>
        </div>

        {!selected ? (
          <motion.button
            onClick={handleSpin}
            disabled={spinning}
            whileHover={{ scale: spinning ? 1 : 1.05 }}
            whileTap={{ scale: spinning ? 1 : 0.95 }}
            className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {spinning ? 'Spinning...' : 'Spin the Wheel!'}
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <CheckCircle2 className="w-12 h-12 mx-auto mb-2 text-primary" />
            <h3 className="text-xl font-bold text-foreground mb-1">Your Activity:</h3>
            <p className="text-2xl font-semibold text-primary">{selected}</p>
            <p className="text-sm text-muted-foreground mt-2">Have fun with this activity!</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ActivityWheel;
