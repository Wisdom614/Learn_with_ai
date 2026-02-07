import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Clock, 
  ChevronLeft, 
  ChevronRight, 
  AlertCircle,
  CheckCircle,
  BookOpen,
  Flag
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useQuiz } from '@/context/QuizContext';

const TakeQuizPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getQuizById, submitQuizResults } = useQuiz();
  
  const quiz = getQuizById(id);
  
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isStarted, setIsStarted] = useState(false);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);
  const [showExitWarning, setShowExitWarning] = useState(false);
  const [flaggedQuestions, setFlaggedQuestions] = useState(new Set());

  // Initialize timer
  useEffect(() => {
    if (quiz && isStarted) {
      setTimeRemaining(quiz.duration * 60);
    }
  }, [quiz, isStarted]);

  // Timer countdown
  useEffect(() => {
    if (!isStarted || timeRemaining <= 0) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isStarted, timeRemaining]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (optionIndex) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion]: optionIndex
    }));
  };

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const handleJumpToQuestion = (index) => {
    setCurrentQuestion(index);
  };

  const toggleFlag = () => {
    setFlaggedQuestions((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(currentQuestion)) {
        newSet.delete(currentQuestion);
      } else {
        newSet.add(currentQuestion);
      }
      return newSet;
    });
  };

  const handleSubmit = useCallback(() => {
    const timeTaken = Math.round((quiz.duration * 60 - timeRemaining) / 60);
    const answersArray = quiz.questions.map((_, idx) => answers[idx] ?? -1);
    submitQuizResults(quiz.id, answersArray, timeTaken);
    navigate(`/results/${quiz.id}`);
  }, [quiz, answers, timeRemaining, submitQuizResults, navigate]);

  const answeredCount = Object.keys(answers).length;
  const progress = (answeredCount / (quiz?.questions?.length || 1)) * 100;

  if (!quiz) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <Card className="max-w-md p-8 text-center">
          <AlertCircle className="h-16 w-16 text-destructive mx-auto mb-4" />
          <h2 className="text-2xl font-display font-bold text-foreground mb-2">Quiz Not Found</h2>
          <p className="text-muted-foreground mb-6">The quiz you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/quizzes')}>Browse Quizzes</Button>
        </Card>
      </div>
    );
  }

  // Start Screen
  if (!isStarted) {
    return (
      <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-2xl"
        >
          <Card className="overflow-hidden">
            <div className="h-48 relative">
              <img 
                src={quiz.image} 
                alt={quiz.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
              <Badge 
                variant={quiz.difficulty} 
                className="absolute top-4 right-4 capitalize"
              >
                {quiz.difficulty}
              </Badge>
            </div>
            
            <CardContent className="p-8">
              <h1 className="text-3xl font-display font-bold text-foreground mb-4">
                {quiz.title}
              </h1>
              <p className="text-muted-foreground mb-6">{quiz.description}</p>
              
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="text-center p-4 rounded-xl bg-muted">
                  <BookOpen className="h-6 w-6 text-primary mx-auto mb-2" />
                  <p className="text-2xl font-bold text-foreground">{quiz.questions.length}</p>
                  <p className="text-sm text-muted-foreground">Questions</p>
                </div>
                <div className="text-center p-4 rounded-xl bg-muted">
                  <Clock className="h-6 w-6 text-accent mx-auto mb-2" />
                  <p className="text-2xl font-bold text-foreground">{quiz.duration}</p>
                  <p className="text-sm text-muted-foreground">Minutes</p>
                </div>
                <div className="text-center p-4 rounded-xl bg-muted">
                  <CheckCircle className="h-6 w-6 text-success mx-auto mb-2" />
                  <p className="text-2xl font-bold text-foreground">{quiz.attempts.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">Attempts</p>
                </div>
              </div>

              <div className="bg-muted/50 rounded-xl p-4 mb-6">
                <h3 className="font-semibold text-foreground mb-2">Instructions:</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Each question has only one correct answer</li>
                  <li>• You can navigate between questions freely</li>
                  <li>• Flag questions to review later</li>
                  <li>• Timer will auto-submit when time runs out</li>
                </ul>
              </div>

              <div className="flex gap-4">
                <Button variant="outline" onClick={() => navigate('/quizzes')} className="flex-1">
                  Go Back
                </Button>
                <Button variant="gradient" onClick={() => setIsStarted(true)} className="flex-1">
                  Start Quiz
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  const question = quiz.questions[currentQuestion];

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <h1 className="text-xl font-display font-bold text-foreground">{quiz.title}</h1>
              <p className="text-sm text-muted-foreground">Question {currentQuestion + 1} of {quiz.questions.length}</p>
            </div>
            
            {/* Timer */}
            <div className={`flex items-center gap-2 px-4 py-2 rounded-xl ${
              timeRemaining < 60 ? 'bg-destructive/10 text-destructive' : 'bg-muted'
            }`}>
              <Clock className={`h-5 w-5 ${timeRemaining < 60 ? 'animate-pulse' : ''}`} />
              <span className="font-mono text-lg font-bold">{formatTime(timeRemaining)}</span>
            </div>
          </div>
          
          {/* Progress Bar */}
          <Progress value={progress} className="h-2" />
          <p className="text-xs text-muted-foreground mt-1">
            {answeredCount} of {quiz.questions.length} questions answered
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Question Card */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="shadow-lg">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <Badge variant="outline" className="mb-2">
                        Question {currentQuestion + 1}
                      </Badge>
                      <Button
                        variant={flaggedQuestions.has(currentQuestion) ? "destructive" : "ghost"}
                        size="icon"
                        onClick={toggleFlag}
                        className="shrink-0"
                      >
                        <Flag className="h-4 w-4" />
                      </Button>
                    </div>
                    <CardTitle className="text-xl leading-relaxed">
                      {question.question}
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="space-y-3">
                    {question.options.map((option, index) => (
                      <motion.button
                        key={index}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => handleAnswerSelect(index)}
                        className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                          answers[currentQuestion] === index
                            ? 'border-primary bg-primary/10 shadow-md'
                            : 'border-border hover:border-primary/50 hover:bg-muted/50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold shrink-0 ${
                            answers[currentQuestion] === index
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted text-muted-foreground'
                          }`}>
                            {String.fromCharCode(65 + index)}
                          </div>
                          <span className="text-foreground">{option}</span>
                        </div>
                      </motion.button>
                    ))}
                  </CardContent>
                </Card>

                {/* Navigation Buttons */}
                <div className="flex items-center justify-between mt-6">
                  <Button
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={currentQuestion === 0}
                    className="gap-2"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </Button>
                  
                  {currentQuestion === quiz.questions.length - 1 ? (
                    <Button
                      variant="gradient"
                      onClick={() => setShowConfirmSubmit(true)}
                      className="gap-2"
                    >
                      Submit Quiz
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                  ) : (
                    <Button
                      variant="default"
                      onClick={handleNext}
                      className="gap-2"
                    >
                      Next
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Question Navigator */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Question Navigator</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-5 gap-2">
                  {quiz.questions.map((_, index) => (
                    <motion.button
                      key={index}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleJumpToQuestion(index)}
                      className={`w-full aspect-square rounded-lg text-sm font-medium transition-all relative ${
                        currentQuestion === index
                          ? 'bg-primary text-primary-foreground shadow-md'
                          : answers[index] !== undefined
                          ? 'bg-success/20 text-success border border-success/30'
                          : 'bg-muted text-muted-foreground hover:bg-muted/80'
                      }`}
                    >
                      {index + 1}
                      {flaggedQuestions.has(index) && (
                        <Flag className="h-2.5 w-2.5 text-destructive absolute top-0.5 right-0.5" />
                      )}
                    </motion.button>
                  ))}
                </div>
                
                {/* Legend */}
                <div className="mt-4 pt-4 border-t border-border space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-primary" />
                    <span className="text-muted-foreground">Current</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-success/20 border border-success/30" />
                    <span className="text-muted-foreground">Answered</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-muted relative">
                      <Flag className="h-2 w-2 text-destructive absolute -top-0.5 -right-0.5" />
                    </div>
                    <span className="text-muted-foreground">Flagged</span>
                  </div>
                </div>

                <Button 
                  variant="outline" 
                  className="w-full mt-4" 
                  onClick={() => setShowExitWarning(true)}
                >
                  Exit Quiz
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Submit Confirmation Dialog */}
      <Dialog open={showConfirmSubmit} onOpenChange={setShowConfirmSubmit}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Submit Quiz?</DialogTitle>
            <DialogDescription>
              {answeredCount < quiz.questions.length ? (
                <span className="text-warning">
                  You have {quiz.questions.length - answeredCount} unanswered question(s). 
                  Are you sure you want to submit?
                </span>
              ) : (
                "You've answered all questions. Ready to submit?"
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowConfirmSubmit(false)}>
              Review Answers
            </Button>
            <Button variant="gradient" onClick={handleSubmit}>
              Submit Quiz
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Exit Warning Dialog */}
      <Dialog open={showExitWarning} onOpenChange={setShowExitWarning}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Exit Quiz?</DialogTitle>
            <DialogDescription>
              Your progress will be lost if you exit now. Are you sure?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowExitWarning(false)}>
              Continue Quiz
            </Button>
            <Button variant="destructive" onClick={() => navigate('/quizzes')}>
              Exit Quiz
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TakeQuizPage;
