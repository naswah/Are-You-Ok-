import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Play, Pause } from 'lucide-react';

interface MeditationSceneProps {
  onComplete: () => void;
  scenes?: string[];
}

const scenesData = {
  forest: { emoji: '🌲', colors: ['#2d5016', '#3d7a2e', '#5ba34f'] },
  beach: { emoji: '🏖️', colors: ['#87CEEB', '#FFE4B5', '#F0E68C'] },
  clouds: { emoji: '☁️', colors: ['#E0E0E0', '#F5F5F5', '#FFFFFF'] },
};

const MeditationScene = ({ onComplete, scenes = ['forest', 'beach', 'clouds'] }: MeditationSceneProps) => {
  const [currentScene, setCurrentScene] = useState(scenes[0]);
  const [isActive, setIsActive] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const duration = 300; // 5 minutes default

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setTimeElapsed((t) => {
        if (t >= duration) {
          setIsActive(false);
          setTimeout(() => onComplete(), 1000);
          return duration;
        }
        return t + 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, duration, onComplete]);

  const scene = scenesData[currentScene as keyof typeof scenesData] || scenesData.forest;
  const progress = (timeElapsed / duration) * 100;

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Meditation Scene 🧘</h2>
        <p className="text-muted-foreground">Relax and breathe with a calming visualization.</p>
      </div>

      <div className="space-y-6">
        {/* Scene Selector */}
        <div className="flex justify-center gap-3">
          {scenes.map((sceneName) => (
            <motion.button
              key={sceneName}
              onClick={() => setCurrentScene(sceneName)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={`px-4 py-2 rounded-lg transition-all ${
                currentScene === sceneName
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {scenesData[sceneName as keyof typeof scenesData]?.emoji} {sceneName}
            </motion.button>
          ))}
        </div>

        {/* Meditation Scene */}
        <div
          className="wellness-card p-12 rounded-2xl min-h-[300px] flex items-center justify-center relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${scene.colors[0]}, ${scene.colors[1]}, ${scene.colors[2]})`,
          }}
        >
          <motion.div
            animate={{
              scale: isActive ? [1, 1.1, 1] : 1,
            }}
            transition={{
              duration: 4,
              repeat: isActive ? Infinity : 0,
            }}
            className="text-8xl"
          >
            {scene.emoji}
          </motion.div>

          {isActive && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="absolute inset-0 bg-white/10"
            />
          )}
        </div>

        {/* Controls */}
        <div className="space-y-4">
          <div className="flex justify-center gap-4">
            <motion.button
              onClick={() => setIsActive(!isActive)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all flex items-center gap-2"
            >
              {isActive ? (
                <>
                  <Pause className="w-5 h-5" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-5 h-5" />
                  Start Meditation
                </>
              )}
            </motion.button>
          </div>

          {isActive && (
            <div className="space-y-2">
              <div className="w-full bg-muted rounded-full h-2">
                <motion.div
                  className="bg-primary h-2 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <p className="text-sm text-center text-muted-foreground">
                {Math.floor(timeElapsed / 60)}:{(timeElapsed % 60).toString().padStart(2, '0')} / {Math.floor(duration / 60)}:{(duration % 60).toString().padStart(2, '0')}
              </p>
            </div>
          )}

          {!isActive && timeElapsed >= duration && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center"
            >
              <CheckCircle2 className="w-12 h-12 mx-auto mb-2 text-primary" />
              <p className="text-sm text-muted-foreground">Meditation complete!</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MeditationScene;
