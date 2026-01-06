import { motion } from 'framer-motion';
import { recommendationsByScoreRange } from '@/data/recommendations';
import { ScoreRange } from '@/types/wellness';

interface ScoreCard {
  range: ScoreRange;
  title: string;
  emoji: string;
  description: string;
  color: string;
  bgColor: string;
}

const scoreCards: ScoreCard[] = [
  {
    range: '0-30',
    title: 'Doing Great!',
    emoji: '😊',
    description: "You're in a positive mental state. Keep nurturing your wellness with fun activities!",
    color: 'text-green-600',
    bgColor: '#86efac',
  },
  {
    range: '31-60',
    title: 'Doing Okay',
    emoji: '😐',
    description: "You're doing alright but could use some gentle activities to boost your mood.",
    color: 'text-blue-600',
    bgColor: '#9dc2ee',
  },
  {
    range: '61-80',
    title: 'Needs Extra Care',
    emoji: '😔',
    description: "You deserve some extra attention. Try calming activities to help you feel better.",
    color: 'text-purple-600',
    bgColor: '#beb8e3',
  },
  {
    range: '81-100',
    title: 'Needs Support',
    emoji: '💙',
    description: "It's okay to not be okay. Here are gentle, soothing activities to help you through.",
    color: 'text-teal-600',
    bgColor: '#9dc2ee',
  },
];

const ScoreMeaningsSection = () => {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{
            fontFamily: '"Dancing Script", cursive, "Brush Script MT", "Lucida Handwriting", serif',
            color: '#9dc2ee',
          }}>
            Score Meanings & Activities
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {scoreCards.map((card, index) => {
            const activities = recommendationsByScoreRange[card.range] || [];
            const sampleActivities = activities.slice(0, 3);

            return (
              <motion.div
                key={card.range}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="wellness-card p-6"
                style={{
                  backgroundColor: card.range === '0-30' ? '#f0f9f4' :
                    card.range === '31-60' ? '#f0f7ff' :
                    card.range === '61-80' ? '#f5f3ff' :
                    '#f0f7ff',
                }}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div 
                    className="w-20 h-20 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{
                      backgroundColor: card.range === '0-30' ? '#86efac' :
                        card.range === '31-60' ? '#9dc2ee' :
                        card.range === '61-80' ? '#beb8e3' :
                        '#9dc2ee',
                    }}
                  >
                    <span className="text-2xl font-bold text-white">{card.range}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className={`text-2xl font-bold mb-2 ${card.color} flex items-center gap-2`}>
                      {card.title} {card.emoji}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {card.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
                    {sampleActivities.map((activity, idx) => (
                      <div key={activity.id} className="contents">
                        <span className={`font-semibold ${card.color}`}>
                          {idx + 1}.
                        </span>
                        <span className="text-muted-foreground">
                          {activity.title} – {activity.description}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ScoreMeaningsSection;
