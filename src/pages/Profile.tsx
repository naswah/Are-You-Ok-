import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Calendar, TrendingUp, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { getMoodResult, getMoodFromScore } from '@/utils/scoring';
import Header from '@/components/wellness/Header';
import FloatingShapes from '@/components/wellness/FloatingShapes';
import { useToast } from '@/hooks/use-toast';

interface ScoreHistory {
  id: string;
  score: number;
  created_at: string;
  mood: string;
}

const Profile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [scores, setScores] = useState<ScoreHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    average: 0,
    latest: 0,
  });

  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }
    fetchScoreHistory();
  }, [user, navigate]);

  const fetchScoreHistory = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('questionnaire_history')
        .select('id, score, created_at, mood')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;

      setScores(data || []);

      // Calculate statistics
      if (data && data.length > 0) {
        const total = data.length;
        const sum = data.reduce((acc, item) => acc + item.score, 0);
        const average = Math.round(sum / total);
        const latest = data[0].score;

        setStats({ total, average, latest });
      }
    } catch (error: any) {
      console.error('Error fetching score history:', error);
      toast({
        title: 'Error loading history',
        description: 'Could not load your score history. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleStartNewTest = () => {
    navigate('/');
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getScoreRangeBadge = (score: number) => {
    const moodResult = getMoodResult(score);

    const badgeColors: Record<string, string> = {
      doingGreat: '#86efac',
      doingOkay: '#9dc2ee',
      needsExtraCare: '#beb8e3',
      needsSupport: '#9dc2ee',
    };

    return {
      label: moodResult.label,
      emoji: moodResult.emoji,
      color: badgeColors[moodResult.mood] || '#9dc2ee',
    };
  };

  if (loading) {
    return (
      <>
        <Helmet>
          <title>Profile | ARE YOU OK?</title>
        </Helmet>
        <div className="min-h-screen gradient-hero relative overflow-hidden">
          <FloatingShapes />
          <Header />
          <main className="relative z-10 min-h-screen flex items-center justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </main>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Profile | ARE YOU OK?</title>
        <meta name="description" content="View your wellness check-in history and track your progress." />
      </Helmet>

      <div className="min-h-screen gradient-hero relative overflow-hidden">
        <FloatingShapes />
        <Header />

        <main className="relative z-10 min-h-screen px-4 py-24">
          <div className="max-w-4xl mx-auto">
            {/* Header Section */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                Your Wellness Profile
              </h1>
              <p className="text-muted-foreground">
                {user?.email?.split('@')[0] || 'User'}
              </p>
            </motion.div>

            {/* Statistics Cards */}
            {scores.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
              >
                <div className="wellness-card p-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-1">{stats.total}</div>
                  <div className="text-sm text-muted-foreground">Total Check-ins</div>
                </div>
                <div className="wellness-card p-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-1">{stats.average}</div>
                  <div className="text-sm text-muted-foreground">Average Score</div>
                </div>
                <div className="wellness-card p-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-1">{stats.latest}</div>
                  <div className="text-sm text-muted-foreground">Latest Score</div>
                </div>
              </motion.div>
            )}

            {/* Start New Test Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-8"
            >
              <motion.button
                onClick={handleStartNewTest}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all flex items-center justify-center gap-2 text-lg"
              >
                Start New Test
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </motion.div>

            {/* Score History */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-primary" />
                Your Check-in History
              </h2>

              {scores.length === 0 ? (
                <div className="wellness-card p-12 text-center">
                  <Calendar className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    No Check-ins Yet
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Start your first wellness check-in to see your history here.
                  </p>
                  <motion.button
                    onClick={handleStartNewTest}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:shadow-lg transition-all"
                  >
                    Start Your First Check-in
                  </motion.button>
                </div>
              ) : (
                <div className="space-y-4">
                  {scores.map((scoreEntry, index) => {
                    const badge = getScoreRangeBadge(scoreEntry.score);
                    return (
                      <motion.div
                        key={scoreEntry.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * index }}
                        className="wellness-card p-6 flex items-center justify-between gap-4 hover:scale-[1.01] transition-transform"
                      >
                        <div className="flex items-center gap-4 flex-1">
                          <div className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0" style={{
                            backgroundColor: typeof badge.color === 'string' && badge.color.startsWith('#') 
                              ? badge.color 
                              : badge.color,
                          }}>
                            <span className="text-2xl font-bold text-white">{scoreEntry.score}</span>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-2xl">{badge.emoji}</span>
                              <h3 className="font-semibold text-foreground">{badge.label}</h3>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Calendar className="w-4 h-4" />
                              <span>{formatDate(scoreEntry.created_at)}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary">{scoreEntry.score}</div>
                          <div className="text-xs text-muted-foreground">Score</div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          </div>
        </main>
      </div>
    </>
  );
};

export default Profile;
