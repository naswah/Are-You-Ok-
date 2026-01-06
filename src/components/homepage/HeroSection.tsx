import { motion } from 'framer-motion';
import { ArrowRight, Heart } from 'lucide-react';

interface HeroSectionProps {
  onGetStarted: () => void;
}

const HeroSection = ({ onGetStarted }: HeroSectionProps) => {
  return (
    <section
      className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden"
      style={{
        backgroundImage: "url('/hero-illustration.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Illustration Area */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px] flex items-center justify-center"
          >
            {/* Decorative Elements */}
            <div className="absolute inset-0 flex items-center justify-center">
              {/* (Removed emojis + their motion animations) */}
              <div className="relative z-10" />
            </div>

            {/* Background decorative shapes */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-primary/30 blur-2xl" />
              <div className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-primary/20 blur-3xl" />
            </div>
          </motion.div>

          {/* Right Side - Text and CTA */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8 md:pl-10 lg:pl-16"
          >
            <div>
              <h1
                className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4"
                style={{
                  fontFamily:
                    '"Dancing Script", cursive, "Brush Script MT", "Lucida Handwriting", serif',
                  color: '#0F172A',
                  lineHeight: '1.2',
                }}
              >
                are you ok?
              </h1>
              <p
                className="text-xl md:text-2xl"
                style={{
                  fontFamily:
                    '"Dancing Script", cursive, "Brush Script MT", "Lucida Handwriting", serif',
                  color: '#0F172A',
                }}
              >
                Because being ok matters.
              </p>
            </div>

            <motion.button
              onClick={onGetStarted}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all flex items-center gap-2 text-lg"
              style={{
                backgroundColor: '#7DD3FC',
                color: '#fff',
              }}
            >
              Let's Get Started
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;