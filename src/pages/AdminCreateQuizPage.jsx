import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Plus, 
  Trash2, 
  Eye, 
  Save,
  Loader2,
  Brain,
  BookOpen,
  Clock,
  AlertCircle,
  CheckCircle,
  Wand2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useQuiz } from '@/context/QuizContext';
import { toast } from 'sonner';

const AdminCreateQuizPage = () => {
  const navigate = useNavigate();
  const { createQuiz } = useQuiz();
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  
  const [quizData, setQuizData] = useState({
    title: '',
    description: '',
    category: '',
    difficulty: 'medium',
    duration: 15,
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400',
    questions: []
  });

  const [aiPrompt, setAiPrompt] = useState('');
  const [questionCount, setQuestionCount] = useState(5);

  const categories = ['Programming', 'Geography', 'Mathematics', 'Science', 'History', 'General Knowledge'];
  
  const addQuestion = () => {
    setQuizData(prev => ({
      ...prev,
      questions: [
        ...prev.questions,
        {
          id: prev.questions.length + 1,
          question: '',
          options: ['', '', '', ''],
          correctAnswer: 0,
          explanation: ''
        }
      ]
    }));
  };

  const removeQuestion = (index) => {
    setQuizData(prev => ({
      ...prev,
      questions: prev.questions.filter((_, i) => i !== index)
    }));
  };

  const updateQuestion = (index, field, value) => {
    setQuizData(prev => ({
      ...prev,
      questions: prev.questions.map((q, i) => 
        i === index ? { ...q, [field]: value } : q
      )
    }));
  };

  const updateOption = (questionIndex, optionIndex, value) => {
    setQuizData(prev => ({
      ...prev,
      questions: prev.questions.map((q, i) => 
        i === questionIndex 
          ? { ...q, options: q.options.map((opt, oi) => oi === optionIndex ? value : opt) }
          : q
      )
    }));
  };

  // Mock AI generation (simulated)
  const generateWithAI = async () => {
    if (!aiPrompt.trim()) {
      toast.error('Please enter a topic for AI generation');
      return;
    }

    setIsGenerating(true);
    
    // Simulate AI generation delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Generate mock questions based on the prompt
    const mockGeneratedQuestions = Array.from({ length: questionCount }, (_, i) => ({
      id: i + 1,
      question: `Sample question ${i + 1} about ${aiPrompt}?`,
      options: [
        `Option A for question ${i + 1}`,
        `Option B for question ${i + 1}`,
        `Option C for question ${i + 1}`,
        `Option D for question ${i + 1}`
      ],
      correctAnswer: Math.floor(Math.random() * 4),
      explanation: `This is the AI-generated explanation for question ${i + 1} about ${aiPrompt}. In a real implementation, this would be powered by Gemini AI.`
    }));

    setQuizData(prev => ({
      ...prev,
      title: prev.title || `Quiz: ${aiPrompt}`,
      description: prev.description || `Test your knowledge about ${aiPrompt} with this AI-generated quiz.`,
      questions: mockGeneratedQuestions
    }));

    setIsGenerating(false);
    toast.success('Questions generated successfully! (MOCKED)');
  };

  const handleSave = () => {
    if (!quizData.title.trim()) {
      toast.error('Please enter a quiz title');
      return;
    }
    if (!quizData.category) {
      toast.error('Please select a category');
      return;
    }
    if (quizData.questions.length === 0) {
      toast.error('Please add at least one question');
      return;
    }

    const hasEmptyQuestions = quizData.questions.some(
      q => !q.question.trim() || q.options.some(opt => !opt.trim())
    );

    if (hasEmptyQuestions) {
      toast.error('Please fill in all questions and options');
      return;
    }

    const newQuiz = createQuiz({
      ...quizData,
      questionCount: quizData.questions.length
    });

    toast.success('Quiz created successfully!');
    navigate('/quizzes');
  };

  const isValid = quizData.title && quizData.category && quizData.questions.length > 0;

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-foreground">
                Create <span className="text-gradient">Quiz</span>
              </h1>
              <p className="text-muted-foreground mt-1">
                Build your quiz manually or use AI to generate questions
              </p>
            </div>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                onClick={() => setShowPreview(!showPreview)}
                className="gap-2"
              >
                <Eye className="h-4 w-4" />
                {showPreview ? 'Edit' : 'Preview'}
              </Button>
              <Button 
                variant="gradient" 
                onClick={handleSave}
                disabled={!isValid}
                className="gap-2"
              >
                <Save className="h-4 w-4" />
                Save Quiz
              </Button>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="manual" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="manual" className="gap-2">
                  <BookOpen className="h-4 w-4" />
                  Manual Create
                </TabsTrigger>
                <TabsTrigger value="ai" className="gap-2">
                  <Sparkles className="h-4 w-4" />
                  AI Generate
                </TabsTrigger>
              </TabsList>

              {/* AI Generation Tab */}
              <TabsContent value="ai">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Brain className="h-5 w-5 text-primary" />
                        AI Quiz Generator
                      </CardTitle>
                      <CardDescription>
                        Describe your topic and let AI create questions for you
                      </CardDescription>
                      <Badge variant="outline" className="w-fit text-xs bg-warning/10 border-warning/30 text-warning-foreground">
                        MOCKED - Simulated AI Response
                      </Badge>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label>Topic or Subject</Label>
                        <Textarea
                          placeholder="e.g., JavaScript ES6 features, World War II history, Basic calculus concepts..."
                          value={aiPrompt}
                          onChange={(e) => setAiPrompt(e.target.value)}
                          className="min-h-[100px]"
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Number of Questions</Label>
                          <Select value={questionCount.toString()} onValueChange={(v) => setQuestionCount(parseInt(v))}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {[5, 10, 15, 20].map(num => (
                                <SelectItem key={num} value={num.toString()}>{num} questions</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Difficulty</Label>
                          <Select value={quizData.difficulty} onValueChange={(v) => setQuizData(prev => ({ ...prev, difficulty: v }))}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="easy">Easy</SelectItem>
                              <SelectItem value="medium">Medium</SelectItem>
                              <SelectItem value="hard">Hard</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <Button 
                        variant="gradient" 
                        className="w-full gap-2"
                        onClick={generateWithAI}
                        disabled={isGenerating || !aiPrompt.trim()}
                      >
                        {isGenerating ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Generating Questions...
                          </>
                        ) : (
                          <>
                            <Wand2 className="h-4 w-4" />
                            Generate with AI
                          </>
                        )}
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>

              {/* Manual Creation Tab */}
              <TabsContent value="manual">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  {/* Quiz Details */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Quiz Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label>Title *</Label>
                        <Input
                          placeholder="Enter quiz title"
                          value={quizData.title}
                          onChange={(e) => setQuizData(prev => ({ ...prev, title: e.target.value }))}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Description</Label>
                        <Textarea
                          placeholder="Describe what this quiz covers..."
                          value={quizData.description}
                          onChange={(e) => setQuizData(prev => ({ ...prev, description: e.target.value }))}
                        />
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label>Category *</Label>
                          <Select value={quizData.category} onValueChange={(v) => setQuizData(prev => ({ ...prev, category: v }))}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select..." />
                            </SelectTrigger>
                            <SelectContent>
                              {categories.map(cat => (
                                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Difficulty</Label>
                          <Select value={quizData.difficulty} onValueChange={(v) => setQuizData(prev => ({ ...prev, difficulty: v }))}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="easy">Easy</SelectItem>
                              <SelectItem value="medium">Medium</SelectItem>
                              <SelectItem value="hard">Hard</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Duration (min)</Label>
                          <Input
                            type="number"
                            min={5}
                            max={120}
                            value={quizData.duration}
                            onChange={(e) => setQuizData(prev => ({ ...prev, duration: parseInt(e.target.value) || 15 }))}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Questions */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-display font-semibold text-foreground">
                        Questions ({quizData.questions.length})
                      </h2>
                      <Button variant="outline" onClick={addQuestion} className="gap-2">
                        <Plus className="h-4 w-4" />
                        Add Question
                      </Button>
                    </div>

                    <AnimatePresence mode="popLayout">
                      {quizData.questions.map((question, qIndex) => (
                        <motion.div
                          key={question.id}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          layout
                        >
                          <Card>
                            <CardHeader className="pb-2">
                              <div className="flex items-center justify-between">
                                <Badge variant="outline">Question {qIndex + 1}</Badge>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => removeQuestion(qIndex)}
                                  className="text-destructive hover:text-destructive"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="space-y-2">
                                <Label>Question Text *</Label>
                                <Textarea
                                  placeholder="Enter your question..."
                                  value={question.question}
                                  onChange={(e) => updateQuestion(qIndex, 'question', e.target.value)}
                                />
                              </div>

                              <div className="space-y-3">
                                <Label>Options *</Label>
                                {question.options.map((option, oIndex) => (
                                  <div key={oIndex} className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => updateQuestion(qIndex, 'correctAnswer', oIndex)}
                                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold shrink-0 transition-all ${
                                        question.correctAnswer === oIndex
                                          ? 'bg-success text-success-foreground'
                                          : 'bg-muted text-muted-foreground hover:bg-muted/80'
                                      }`}
                                    >
                                      {String.fromCharCode(65 + oIndex)}
                                    </button>
                                    <Input
                                      placeholder={`Option ${String.fromCharCode(65 + oIndex)}`}
                                      value={option}
                                      onChange={(e) => updateOption(qIndex, oIndex, e.target.value)}
                                      className="flex-grow"
                                    />
                                    {question.correctAnswer === oIndex && (
                                      <CheckCircle className="h-5 w-5 text-success shrink-0" />
                                    )}
                                  </div>
                                ))}
                                <p className="text-xs text-muted-foreground">
                                  Click the letter to mark the correct answer
                                </p>
                              </div>

                              <div className="space-y-2">
                                <Label>Explanation (Optional)</Label>
                                <Textarea
                                  placeholder="Explain why this is the correct answer..."
                                  value={question.explanation}
                                  onChange={(e) => updateQuestion(qIndex, 'explanation', e.target.value)}
                                  className="min-h-[60px]"
                                />
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                    </AnimatePresence>

                    {quizData.questions.length === 0 && (
                      <Card className="border-dashed">
                        <CardContent className="py-12 text-center">
                          <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                          <p className="text-muted-foreground mb-4">No questions added yet</p>
                          <Button variant="outline" onClick={addQuestion} className="gap-2">
                            <Plus className="h-4 w-4" />
                            Add Your First Question
                          </Button>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </motion.div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar - Preview */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="sticky top-24"
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Eye className="h-5 w-5 text-primary" />
                    Preview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {quizData.title ? (
                    <div className="space-y-4">
                      <div className="h-32 rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center">
                        <BookOpen className="h-12 w-12 text-primary/50" />
                      </div>
                      
                      <div>
                        <h3 className="font-display font-semibold text-foreground">
                          {quizData.title || 'Untitled Quiz'}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                          {quizData.description || 'No description provided'}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {quizData.category && (
                          <Badge variant="secondary">{quizData.category}</Badge>
                        )}
                        <Badge variant={quizData.difficulty} className="capitalize">
                          {quizData.difficulty}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 gap-4 pt-2">
                        <div className="text-center p-3 rounded-lg bg-muted">
                          <BookOpen className="h-4 w-4 text-primary mx-auto mb-1" />
                          <p className="text-lg font-bold text-foreground">{quizData.questions.length}</p>
                          <p className="text-xs text-muted-foreground">Questions</p>
                        </div>
                        <div className="text-center p-3 rounded-lg bg-muted">
                          <Clock className="h-4 w-4 text-accent mx-auto mb-1" />
                          <p className="text-lg font-bold text-foreground">{quizData.duration}</p>
                          <p className="text-xs text-muted-foreground">Minutes</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">
                        Start creating your quiz to see a preview
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Tips Card */}
              <Card className="mt-4 border-primary/20 bg-primary/5">
                <CardContent className="p-4">
                  <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-primary" />
                    Tips
                  </h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Write clear, unambiguous questions</li>
                    <li>• Make all options plausible</li>
                    <li>• Add explanations to help learners</li>
                    <li>• Use AI to speed up creation</li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminCreateQuizPage;
