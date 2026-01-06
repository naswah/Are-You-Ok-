import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Recommendation } from '@/types/wellness';
import MemoryGame from './games/MemoryGame';
import BrainPuzzle from './games/BrainPuzzle';
import ActivityWheel from './games/ActivityWheel';
import PuzzleGame from './games/PuzzleGame';
import ConfettiAnimation from './animations/ConfettiAnimation';
import BreathingAnimation from './animations/BreathingAnimation';
import VirtualHug from './animations/VirtualHug';
import MeditationScene from './animations/MeditationScene';
import GratitudeCard from './cards/GratitudeCard';
import AffirmationClicker from './cards/AffirmationClicker';
import QuoteSlider from './cards/QuoteSlider';
import MoodTracker from './cards/MoodTracker';
import WaterBottle from './cards/WaterBottle';
import DanceChallenge from './challenges/DanceChallenge';
import DoodleChallenge from './challenges/DoodleChallenge';
import WalkReminder from './challenges/WalkReminder';
import StretchChallenge from './challenges/StretchChallenge';
import KindnessChallenge from './challenges/KindnessChallenge';
import FunFactGame from './quizzes/FunFactGame';
import MindfulnessQuiz from './quizzes/MindfulnessQuiz';
import MusicSelector from './quizzes/MusicSelector';
import HabitQuiz from './quizzes/HabitQuiz';
import HappyMessage from './social/HappyMessage';
import InviteFriend from './social/InviteFriend';
import SmileSelfie from './social/SmileSelfie';
import SimpleActivity from './SimpleActivity';

interface ActivityWrapperProps {
  recommendation: Recommendation;
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

const ActivityWrapper = ({ recommendation, isOpen, onClose, onComplete }: ActivityWrapperProps) => {
  const { interactiveType, interactiveData } = recommendation;

  const renderActivity = () => {
    if (!interactiveType || interactiveType === 'simple') {
      return (
        <SimpleActivity
          recommendation={recommendation}
          onComplete={onComplete}
        />
      );
    }

    const data = interactiveData || {};

    switch (interactiveType) {
      case 'game':
        switch (data.type) {
          case 'memory':
            return <MemoryGame onComplete={onComplete} difficulty={data.difficulty} />;
          case 'puzzle':
            return <BrainPuzzle onComplete={onComplete} difficulty={data.difficulty} />;
          case 'wheel':
            return <ActivityWheel onComplete={onComplete} options={data.options} />;
          case 'riddle':
            return <BrainPuzzle onComplete={onComplete} difficulty={data.difficulty} type="riddle" />;
          case 'music':
            return <MusicSelector onComplete={onComplete} mood={data.mood} />;
          default:
            return <SimpleActivity recommendation={recommendation} onComplete={onComplete} />;
        }

      case 'animation':
        switch (data.type) {
          case 'confetti':
            return <ConfettiAnimation onComplete={onComplete} duration={data.duration} />;
          case 'breathing':
            return <BreathingAnimation onComplete={onComplete} duration={data.duration} visualization={data.visualization} circle={data.circle} progress={data.progress} />;
          case 'hug':
            return <VirtualHug onComplete={onComplete} />;
          case 'meditation':
            return <MeditationScene onComplete={onComplete} scenes={data.scenes} />;
          case 'yoga':
            return <StretchChallenge onComplete={onComplete} animated={data.animated} duration={data.duration} />;
          case 'stretch':
            return <StretchChallenge onComplete={onComplete} count={data.count} animated={data.animated} />;
          case 'celebration':
            return <ConfettiAnimation onComplete={onComplete} points={data.points} />;
          default:
            return <SimpleActivity recommendation={recommendation} onComplete={onComplete} />;
        }

      case 'quiz':
        switch (data.type) {
          case 'facts':
            return <FunFactGame onComplete={onComplete} points={data.points} />;
          case 'mindfulness':
            return <MindfulnessQuiz onComplete={onComplete} questions={data.questions} />;
          case 'habits':
            return <HabitQuiz onComplete={onComplete} interactive={data.interactive} />;
          default:
            return <SimpleActivity recommendation={recommendation} onComplete={onComplete} />;
        }

      case 'challenge':
        switch (data.type) {
          case 'dance':
            return <DanceChallenge onComplete={onComplete} duration={data.duration} />;
          case 'doodle':
            return <DoodleChallenge onComplete={onComplete} duration={data.duration} />;
          case 'walk':
            return <WalkReminder onComplete={onComplete} duration={data.duration} checkbox={data.checkbox} />;
          case 'combo':
            return <SimpleActivity recommendation={recommendation} onComplete={onComplete} />;
          case 'kindness':
            return <KindnessChallenge onComplete={onComplete} random={data.random} />;
          case 'yoga':
            return <StretchChallenge onComplete={onComplete} duration={data.duration} guided={data.guided} />;
          default:
            return <SimpleActivity recommendation={recommendation} onComplete={onComplete} />;
        }

      case 'tracker':
        switch (data.type) {
          case 'streak':
            return <MoodTracker onComplete={onComplete} type="streak" />;
          case 'mood':
            return <MoodTracker onComplete={onComplete} graph={data.graph} emojis={data.emojis} animation={data.animation} />;
          case 'hydration':
            return <WaterBottle onComplete={onComplete} visual={data.visual} clickable={data.clickable} />;
          default:
            return <SimpleActivity recommendation={recommendation} onComplete={onComplete} />;
        }

      case 'social':
        switch (data.type) {
          case 'message':
            return <HappyMessage onComplete={onComplete} shareable={data.shareable} />;
          case 'invite':
            return <InviteFriend onComplete={onComplete} shareable={data.shareable} />;
          case 'selfie':
            return <SmileSelfie onComplete={onComplete} shareable={data.shareable} />;
          default:
            return <SimpleActivity recommendation={recommendation} onComplete={onComplete} />;
        }

      default:
        return <SimpleActivity recommendation={recommendation} onComplete={onComplete} />;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0 border-0">
        <div className="wellness-card p-0 overflow-hidden">
          {renderActivity()}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ActivityWrapper;
