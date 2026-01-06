import { motion } from 'framer-motion';
import { Heart, Brain, Sparkles, Users } from 'lucide-react';

const AboutSection = () => {
  const features = [
    {
      icon: Heart,
      title: 'Check In',
      description: 'Answer 11 simple questions about how you feel',
    },
    {
      icon: Brain,
      title: 'Get Your Score',
      description: 'Receive a wellness score from 0-100',
    },
    {
      icon: Sparkles,
      title: 'Get Activities',
      description: 'Personalized activities based on your mood',
    },
    {
      icon: Users,
      title: 'Track Progress',
      description: 'Monitor your wellness journey over time',
    },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-muted/30">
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
            About Our Wellness System
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Our mental wellness check-in helps you understand your current emotional state through simple, thoughtful questions. Based on your responses, we calculate a wellness score and provide personalized activities to support your journey.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="wellness-card p-6 text-center hover:scale-105 transition-transform"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
