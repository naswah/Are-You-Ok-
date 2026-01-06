import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Play, Pause } from 'lucide-react';

const musicTracks = [
  { name: 'Calm Ocean Waves', emoji: '🌊', mood: 'calm' },
  { name: 'Forest Sounds', emoji: '🌲', mood: 'calm' },
  { name: 'Peaceful Piano', emoji: '🎹', mood: 'calm' },
  { name: 'Uplifting Beats', emoji: '🎵', mood: 'uplifting' },
  { name: 'Nature Ambience', emoji: '🍃', mood: 'calm' },
];

interface MusicSelectorProps {
  onComplete: () => void;
  mood?: string;
  playable?: boolean;
}

const MusicSelector = ({ onComplete, mood, playable }: MusicSelectorProps) => {
  const [selectedTrack, setSelectedTrack] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [completed, setCompleted] = useState(false);

  const filteredTracks = mood
    ? musicTracks.filter((t) => t.mood === mood)
    : musicTracks;

  const handleSelect = (index: number) => {
    setSelectedTrack(index);
    if (playable) {
      setPlaying(true);
      setTimeout(() => {
        setPlaying(false);
        setCompleted(true);
        setTimeout(() => onComplete(), 2000);
      }, 5000);
    } else {
      setCompleted(true);
      setTimeout(() => onComplete(), 2000);
    }
  };

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Music Selection 🎵</h2>
        <p className="text-muted-foreground">Choose a track to soothe your mind</p>
      </div>

      {!completed ? (
        <div className="wellness-card p-6 max-w-lg mx-auto">
          <div className="grid grid-cols-2 gap-4">
            {filteredTracks.map((track, index) => (
              <motion.button
                key={index}
                onClick={() => handleSelect(index)}
                disabled={playing}
                whileHover={{ scale: selectedTrack === index ? 1 : 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`p-4 rounded-xl border-2 transition-all ${
                  selectedTrack === index
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="text-4xl mb-2">{track.emoji}</div>
                <p className="text-sm font-semibold text-foreground">{track.name}</p>
                {playing && selectedTrack === index && (
                  <div className="mt-2">
                    <Pause className="w-4 h-4 mx-auto text-primary" />
                  </div>
                )}
              </motion.button>
            ))}
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-8"
        >
          <CheckCircle2 className="w-12 h-12 mx-auto mb-2 text-primary" />
          <h3 className="text-xl font-bold text-foreground mb-2">Music Selected! 🎵</h3>
          <p className="text-muted-foreground">Enjoy your calming sounds!</p>
        </motion.div>
      )}
    </div>
  );
};

export default MusicSelector;
