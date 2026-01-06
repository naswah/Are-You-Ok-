import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Camera, Share2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface SmileSelfieProps {
  onComplete: () => void;
  shareable?: boolean;
}

const SmileSelfie = ({ onComplete, shareable }: SmileSelfieProps) => {
  const { toast } = useToast();
  const [photoTaken, setPhotoTaken] = useState(false);
  const [completed, setCompleted] = useState(false);

  const handleTakePhoto = () => {
    setPhotoTaken(true);
    toast({
      title: 'Photo captured!',
      description: 'Great smile! 😊',
    });
  };

  const handleComplete = () => {
    setCompleted(true);
    setTimeout(() => onComplete(), 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Smile Selfie',
        text: 'Check out my smile! 😊',
      });
    } else {
      toast({
        title: 'Share feature',
        description: 'Use your device\'s share options to share your smile!',
      });
    }
  };

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Share Smile Selfie 📸</h2>
        <p className="text-muted-foreground">Capture your smile with fun stickers!</p>
      </div>

      {!completed ? (
        <div className="wellness-card p-6 max-w-lg mx-auto">
          <div className="text-center mb-6">
            <div className="w-64 h-64 mx-auto bg-muted rounded-xl flex items-center justify-center mb-4 relative overflow-hidden">
              {photoTaken ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-8xl"
                >
                  😊
                </motion.div>
              ) : (
                <div className="text-6xl">📷</div>
              )}
              {photoTaken && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute top-4 right-4 text-4xl"
                >
                  ⭐
                </motion.div>
              )}
            </div>
            {!photoTaken ? (
              <motion.button
                onClick={handleTakePhoto}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all flex items-center gap-2 mx-auto"
              >
                <Camera className="w-5 h-5" />
                Take Photo
              </motion.button>
            ) : (
              <div className="space-y-3">
                <p className="text-foreground mb-4">Great smile! 😊</p>
                <div className="flex gap-3">
                  {shareable && (
                    <motion.button
                      onClick={handleShare}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 py-3 rounded-xl border-2 border-border hover:bg-muted transition-all flex items-center justify-center gap-2"
                    >
                      <Share2 className="w-5 h-5" />
                      Share
                    </motion.button>
                  )}
                  <motion.button
                    onClick={handleComplete}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all"
                  >
                    Done
                  </motion.button>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-8"
        >
          <CheckCircle2 className="w-12 h-12 mx-auto mb-2 text-primary" />
          <h3 className="text-xl font-bold text-foreground mb-2">Selfie Complete! 📸</h3>
          <p className="text-muted-foreground">Keep smiling! 😊</p>
        </motion.div>
      )}
    </div>
  );
};

export default SmileSelfie;
