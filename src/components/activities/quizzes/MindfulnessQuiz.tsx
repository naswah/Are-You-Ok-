import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const questions = [
  {
    question: 'What helps you feel most grounded?',
    options: ['Deep breathing', 'Nature sounds', 'Gentle movement', 'Quiet reflection'],
  },
  {
    question: 'When do you feel most at peace?',
    options: ['Morning', 'Afternoon', 'Evening', 'Night'],
  },
  {
    question: 'What mindfulness practice interests you most?',
    options: ['Meditation', 'Yoga', 'Journaling', 'Walking'],
  },
];

interface MindfulnessQuizProps {
  onComplete: () => void;
  questions?: number;
}

const MindfulnessQuiz = ({ onComplete, questions: questionCount = 3 }: MindfulnessQuizProps) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [completed, setCompleted] = useState(false);

  const displayQuestions = questions.slice(0, questionCount);

  const handleAnswer = (answer: string) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);

    if (currentQuestion < displayQuestions.length - 1) {
      setCurrentQuestion((q) => q + 1);
    } else {
      setCompleted(true);
      setTimeout(() => onComplete(), 2000);
    }
  };

  if (completed) {
    return (
      <div className="p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-8"
        >
          <CheckCircle2 className="w-12 h-12 mx-auto mb-2 text-primary" />
          <h3 className="text-xl font-bold text-foreground mb-2">Quiz Complete! 💭</h3>
          <p className="text-muted-foreground">Thanks for sharing your preferences!</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Mindfulness Quiz 💭</h2>
        <p className="text-muted-foreground">Answer a few questions to get personalized tips</p>
      </div>

      <div className="wellness-card p-6 max-w-lg mx-auto">
        <div className="mb-6">
          <p className="text-lg font-semibold text-foreground mb-4">
            {displayQuestions[currentQuestion].question}
          </p>
          <p className="text-sm text-muted-foreground mb-4">
            Question {currentQuestion + 1} of {displayQuestions.length}
          </p>
        </div>

        <div className="space-y-3">
          {displayQuestions[currentQuestion].options.map((option, index) => (
            <motion.button
              key={index}
              onClick={() => handleAnswer(option)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full p-4 rounded-xl border-2 border-border hover:border-primary hover:bg-primary/10 transition-all text-left"
            >
              {option}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MindfulnessQuiz;
