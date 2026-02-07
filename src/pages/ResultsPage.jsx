import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Trophy, 
  Target, 
  Clock, 
  CheckCircle, 
  XCircle, 
  RotateCcw,
  Home,
  Share2,
  ChevronDown,
  ChevronUp,
  Sparkles,
  BookOpen,
  Brain
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useQuiz } from '@/context/QuizContext';
import confetti from 'canvas-confetti';

const ResultsPage = () => {
  const navigate = useNavigate();
  const { quizResults } = useQuiz();
  const [expandedQuestion, setExpandedQuestion] = React.useState(null);
  const [showAllAnswers, setShowAllAnswers] = React.useState(false);

  // Trigger confetti for good scores
  React.useEffect(() => {
    if (quizResults && quizResults.score >= 70) {
      const count = 200;
      const defaults = {
        origin: { y: 0.7 },
        zIndex: 1000,
      };

      function fire(particleRatio, opts) {
        confetti({
          ...defaults,
          ...opts,
          particleCount: Math.floor(count * particleRatio),
        });
      }

      fire(0.25, { spread: 26, startVelocity: 55 });
      fire(0.2, { spread: 60 });
      fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
      fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
      fire(0.1, { spread: 120, startVelocity: 45 });
    }
  }, [quizResults]);

  if (!quizResults) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <Card className="max-w-md p-8 text-center">
          <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-2xl font-display font-bold text-foreground mb-2">No Results Found</h2>
          <p className="text-muted-foreground mb-6">Take a quiz first to see your results!</p>
          <Button variant="gradient" onClick={() => navigate('/quizzes')}>Browse Quizzes</Button>
        </Card>
      </div>
    );
  }

  const { score, correctCount, totalQuestions, timeTaken, detailedResults, quizTitle } = quizResults;

  const getScoreMessage = () => {
    if (score >= 90) return { text: "Outstanding!", emoji: "🏆", color: "text-success" };
    if (score >= 70) return { text: "Great Job!", emoji: "🎉", color: "text-primary" };
    if (score >= 50) return { text: "Good Effort!", emoji: "👍", color: "text-accent" };
    return { text: "Keep Practicing!", emoji: "💪", color: "text-muted-foreground" };
  };

  const scoreMessage = getScoreMessage();

  const toggleQuestion = (index) => {
    setExpandedQuestion(expandedQuestion === index ? null : index);
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Score Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="overflow-hidden mb-8 relative">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-hero opacity-50" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
            
            <CardContent className="relative p-8 sm:p-12 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                className="mb-6"
              >
                <div className="w-32 h-32 mx-auto rounded-full bg-gradient-primary flex items-center justify-center shadow-glow">
                  <Trophy className="h-16 w-16 text-primary-foreground" />
                </div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-2"
              >
                Quiz Complete!
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-muted-foreground mb-6"
              >
                {quizTitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, type: "spring" }}
                className="mb-6"
              >
                <span className={`text-7xl sm:text-8xl font-display font-bold ${
                  score >= 70 ? 'text-gradient' : scoreMessage.color
                }`}>
                  {score}%
                </span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className={`text-2xl font-semibold ${scoreMessage.color} mb-8`}
              >
                {scoreMessage.emoji} {scoreMessage.text}
              </motion.p>

              {/* Stats Grid */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="grid grid-cols-3 gap-4 max-w-md mx-auto"
              >
                <div className="p-4 rounded-xl bg-background/80 backdrop-blur">
                  <CheckCircle className="h-6 w-6 text-success mx-auto mb-2" />
                  <p className="text-2xl font-bold text-foreground">{correctCount}</p>
                  <p className="text-xs text-muted-foreground">Correct</p>
                </div>
                <div className="p-4 rounded-xl bg-background/80 backdrop-blur">
                  <Target className="h-6 w-6 text-primary mx-auto mb-2" />
                  <p className="text-2xl font-bold text-foreground">{totalQuestions}</p>
                  <p className="text-xs text-muted-foreground">Questions</p>
                </div>
                <div className="p-4 rounded-xl bg-background/80 backdrop-blur">
                  <Clock className="h-6 w-6 text-accent mx-auto mb-2" />
                  <p className="text-2xl font-bold text-foreground">{timeTaken}</p>
                  <p className="text-xs text-muted-foreground">Minutes</p>
                </div>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-wrap gap-3 justify-center mb-8"
        >
          <Button variant="gradient" onClick={() => navigate('/quizzes')} className="gap-2">
            <BookOpen className="h-4 w-4" />
            More Quizzes
          </Button>
          <Button variant="outline" onClick={() => navigate(`/quiz/${quizResults.quizId}`)} className="gap-2">
            <RotateCcw className="h-4 w-4" />
            Try Again
          </Button>
          <Button variant="outline" onClick={() => navigate('/dashboard')} className="gap-2">
            <Home className="h-4 w-4" />
            Dashboard
          </Button>
          <Button variant="ghost" className="gap-2">
            <Share2 className="h-4 w-4" />
            Share
          </Button>
        </motion.div>

        {/* Detailed Results */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-display font-bold text-foreground flex items-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              Review Answers
            </h2>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setShowAllAnswers(!showAllAnswers)}
            >
              {showAllAnswers ? 'Collapse All' : 'Expand All'}
            </Button>
          </div>

          <div className="space-y-4">
            {detailedResults.map((result, index) => {
              const isExpanded = showAllAnswers || expandedQuestion === index;
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 + index * 0.05 }}
                >
                  <Card className={`overflow-hidden transition-all duration-300 ${
                    result.isCorrect 
                      ? 'border-success/30 bg-success/5' 
                      : 'border-destructive/30 bg-destructive/5'
                  }`}>
                    <button
                      onClick={() => toggleQuestion(index)}
                      className="w-full p-4 flex items-center justify-between text-left"
                    >
                      <div className="flex items-center gap-3">
                        {result.isCorrect ? (
                          <CheckCircle className="h-6 w-6 text-success shrink-0" />
                        ) : (
                          <XCircle className="h-6 w-6 text-destructive shrink-0" />
                        )}
                        <div>
                          <Badge variant="outline" className="mb-1">Question {index + 1}</Badge>
                          <p className="font-medium text-foreground line-clamp-1">{result.question}</p>
                        </div>
                      </div>
                      {isExpanded ? (
                        <ChevronUp className="h-5 w-5 text-muted-foreground shrink-0" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-muted-foreground shrink-0" />
                      )}
                    </button>

                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="px-4 pb-4 border-t border-border"
                      >
                        <div className="pt-4 space-y-3">
                          {result.options.map((option, optIndex) => (
                            <div
                              key={optIndex}
                              className={`p-3 rounded-lg flex items-center gap-3 ${
                                optIndex === result.correctAnswer
                                  ? 'bg-success/20 border border-success/30'
                                  : optIndex === result.userAnswer && !result.isCorrect
                                  ? 'bg-destructive/20 border border-destructive/30'
                                  : 'bg-muted/50'
                              }`}
                            >
                              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-semibold ${
                                optIndex === result.correctAnswer
                                  ? 'bg-success text-success-foreground'
                                  : optIndex === result.userAnswer && !result.isCorrect
                                  ? 'bg-destructive text-destructive-foreground'
                                  : 'bg-muted-foreground/20 text-muted-foreground'
                              }`}>
                                {String.fromCharCode(65 + optIndex)}
                              </div>
                              <span className={`${
                                optIndex === result.correctAnswer
                                  ? 'text-success font-medium'
                                  : optIndex === result.userAnswer && !result.isCorrect
                                  ? 'text-destructive'
                                  : 'text-muted-foreground'
                              }`}>
                                {option}
                              </span>
                              {optIndex === result.correctAnswer && (
                                <CheckCircle className="h-4 w-4 text-success ml-auto" />
                              )}
                              {optIndex === result.userAnswer && !result.isCorrect && (
                                <XCircle className="h-4 w-4 text-destructive ml-auto" />
                              )}
                            </div>
                          ))}
                          
                          {/* Explanation */}
                          <div className="mt-4 p-4 rounded-xl bg-primary/5 border border-primary/20">
                            <div className="flex items-start gap-2">
                              <Sparkles className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                              <div>
                                <p className="font-semibold text-foreground text-sm mb-1">AI Explanation</p>
                                <p className="text-sm text-muted-foreground">{result.explanation}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ResultsPage;
