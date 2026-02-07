import React, { createContext, useContext, useState, useEffect } from 'react';

const QuizContext = createContext({});

// Mock quiz data
const mockQuizzes = [
  {
    id: 1,
    title: 'JavaScript Fundamentals',
    description: 'Test your knowledge of JavaScript basics including variables, functions, and control flow.',
    category: 'Programming',
    difficulty: 'easy',
    duration: 15,
    questionCount: 10,
    attempts: 2847,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400',
    createdBy: 'Sarah Admin',
    questions: [
      {
        id: 1,
        question: 'What is the correct way to declare a variable in JavaScript?',
        options: ['var x = 5;', 'variable x = 5;', 'v x = 5;', 'declare x = 5;'],
        correctAnswer: 0,
        explanation: 'In JavaScript, you can declare variables using var, let, or const. "var x = 5;" is the traditional way to declare a variable.'
      },
      {
        id: 2,
        question: 'Which method is used to add an element at the end of an array?',
        options: ['push()', 'pop()', 'shift()', 'unshift()'],
        correctAnswer: 0,
        explanation: 'The push() method adds one or more elements to the end of an array and returns the new length of the array.'
      },
      {
        id: 3,
        question: 'What does "===" operator check?',
        options: ['Value only', 'Type only', 'Both value and type', 'Neither'],
        correctAnswer: 2,
        explanation: 'The strict equality operator (===) checks both the value and the type, unlike == which only checks value with type coercion.'
      },
      {
        id: 4,
        question: 'Which is NOT a primitive data type in JavaScript?',
        options: ['String', 'Number', 'Array', 'Boolean'],
        correctAnswer: 2,
        explanation: 'Array is not a primitive data type. It\'s an object. Primitive types are: String, Number, Boolean, Undefined, Null, Symbol, and BigInt.'
      },
      {
        id: 5,
        question: 'What is the output of typeof null?',
        options: ['"null"', '"undefined"', '"object"', '"boolean"'],
        correctAnswer: 2,
        explanation: 'This is a known bug in JavaScript. typeof null returns "object" even though null is a primitive value.'
      },
    ]
  },
  {
    id: 2,
    title: 'React Essentials',
    description: 'Master the core concepts of React including components, hooks, and state management.',
    category: 'Programming',
    difficulty: 'medium',
    duration: 20,
    questionCount: 15,
    attempts: 1923,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400',
    createdBy: 'Sarah Admin',
    questions: [
      {
        id: 1,
        question: 'What hook is used to manage state in functional components?',
        options: ['useEffect', 'useState', 'useContext', 'useReducer'],
        correctAnswer: 1,
        explanation: 'useState is the primary hook for managing local state in functional components.'
      },
      {
        id: 2,
        question: 'When does useEffect with an empty dependency array run?',
        options: ['Every render', 'Only on mount', 'On mount and unmount', 'Never'],
        correctAnswer: 1,
        explanation: 'useEffect with an empty dependency array [] runs only once when the component mounts.'
      },
      {
        id: 3,
        question: 'What is the purpose of the key prop in lists?',
        options: ['Styling', 'Performance optimization', 'Unique identification for reconciliation', 'Event handling'],
        correctAnswer: 2,
        explanation: 'Keys help React identify which items have changed, are added, or are removed, improving reconciliation performance.'
      },
    ]
  },
  {
    id: 3,
    title: 'World Geography',
    description: 'Explore continents, countries, capitals, and natural wonders around the globe.',
    category: 'Geography',
    difficulty: 'easy',
    duration: 10,
    questionCount: 10,
    attempts: 5621,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=400',
    createdBy: 'Sarah Admin',
    questions: [
      {
        id: 1,
        question: 'What is the capital of Australia?',
        options: ['Sydney', 'Melbourne', 'Canberra', 'Brisbane'],
        correctAnswer: 2,
        explanation: 'Canberra is the capital city of Australia, not Sydney or Melbourne as commonly mistaken.'
      },
      {
        id: 2,
        question: 'Which is the largest ocean on Earth?',
        options: ['Atlantic Ocean', 'Indian Ocean', 'Pacific Ocean', 'Arctic Ocean'],
        correctAnswer: 2,
        explanation: 'The Pacific Ocean is the largest and deepest ocean, covering more than 60 million square miles.'
      },
    ]
  },
  {
    id: 4,
    title: 'Advanced Mathematics',
    description: 'Challenge yourself with calculus, algebra, and mathematical reasoning problems.',
    category: 'Mathematics',
    difficulty: 'hard',
    duration: 30,
    questionCount: 20,
    attempts: 892,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400',
    createdBy: 'Sarah Admin',
    questions: [
      {
        id: 1,
        question: 'What is the derivative of x²?',
        options: ['x', '2x', '2', 'x²'],
        correctAnswer: 1,
        explanation: 'Using the power rule, the derivative of x² is 2x.'
      },
    ]
  },
  {
    id: 5,
    title: 'Science & Nature',
    description: 'Discover fascinating facts about biology, chemistry, physics, and the natural world.',
    category: 'Science',
    difficulty: 'medium',
    duration: 15,
    questionCount: 12,
    attempts: 3456,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400',
    createdBy: 'Sarah Admin',
    questions: [
      {
        id: 1,
        question: 'What is the chemical symbol for Gold?',
        options: ['Go', 'Gd', 'Au', 'Ag'],
        correctAnswer: 2,
        explanation: 'Au comes from the Latin word "aurum" meaning gold.'
      },
    ]
  },
  {
    id: 6,
    title: 'History Highlights',
    description: 'Journey through major historical events, civilizations, and influential figures.',
    category: 'History',
    difficulty: 'medium',
    duration: 20,
    questionCount: 15,
    attempts: 2134,
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1461360370896-922624d12a74?w=400',
    createdBy: 'Sarah Admin',
    questions: [
      {
        id: 1,
        question: 'In which year did World War II end?',
        options: ['1943', '1944', '1945', '1946'],
        correctAnswer: 2,
        explanation: 'World War II ended in 1945 with the surrender of Germany in May and Japan in September.'
      },
    ]
  },
];

// Mock user stats
const mockUserStats = {
  totalQuizzesTaken: 24,
  averageScore: 78,
  totalPoints: 2450,
  streak: 5,
  rank: 'Gold',
  completedCategories: ['Programming', 'Geography'],
  recentAttempts: [
    { quizId: 1, quizTitle: 'JavaScript Fundamentals', score: 85, date: '2024-01-15', timeTaken: 12 },
    { quizId: 3, quizTitle: 'World Geography', score: 90, date: '2024-01-14', timeTaken: 8 },
    { quizId: 2, quizTitle: 'React Essentials', score: 73, date: '2024-01-13', timeTaken: 18 },
    { quizId: 5, quizTitle: 'Science & Nature', score: 65, date: '2024-01-12', timeTaken: 14 },
  ],
  weeklyProgress: [
    { day: 'Mon', quizzes: 2 },
    { day: 'Tue', quizzes: 1 },
    { day: 'Wed', quizzes: 3 },
    { day: 'Thu', quizzes: 0 },
    { day: 'Fri', quizzes: 2 },
    { day: 'Sat', quizzes: 4 },
    { day: 'Sun', quizzes: 1 },
  ],
};

export const QuizProvider = ({ children }) => {
  const [quizzes, setQuizzes] = useState(mockQuizzes);
  const [userStats, setUserStats] = useState(mockUserStats);
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [quizResults, setQuizResults] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');

  const categories = ['all', 'Programming', 'Geography', 'Mathematics', 'Science', 'History'];
  const difficulties = ['all', 'easy', 'medium', 'hard'];

  const filteredQuizzes = quizzes.filter(quiz => {
    const matchesSearch = quiz.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         quiz.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || quiz.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'all' || quiz.difficulty === selectedDifficulty;
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const getQuizById = (id) => {
    return quizzes.find(q => q.id === parseInt(id));
  };

  const submitQuizResults = (quizId, answers, timeTaken) => {
    const quiz = getQuizById(quizId);
    if (!quiz) return null;

    let correctCount = 0;
    const detailedResults = quiz.questions.map((q, idx) => {
      const isCorrect = answers[idx] === q.correctAnswer;
      if (isCorrect) correctCount++;
      return {
        question: q.question,
        options: q.options,
        userAnswer: answers[idx],
        correctAnswer: q.correctAnswer,
        isCorrect,
        explanation: q.explanation,
      };
    });

    const score = Math.round((correctCount / quiz.questions.length) * 100);
    
    const results = {
      quizId,
      quizTitle: quiz.title,
      score,
      correctCount,
      totalQuestions: quiz.questions.length,
      timeTaken,
      detailedResults,
      completedAt: new Date().toISOString(),
    };

    setQuizResults(results);

    // Update user stats
    setUserStats(prev => ({
      ...prev,
      totalQuizzesTaken: prev.totalQuizzesTaken + 1,
      averageScore: Math.round((prev.averageScore * prev.totalQuizzesTaken + score) / (prev.totalQuizzesTaken + 1)),
      totalPoints: prev.totalPoints + score,
      recentAttempts: [
        { quizId, quizTitle: quiz.title, score, date: new Date().toISOString().split('T')[0], timeTaken },
        ...prev.recentAttempts.slice(0, 3),
      ],
    }));

    return results;
  };

  const createQuiz = (quizData) => {
    const newQuiz = {
      ...quizData,
      id: quizzes.length + 1,
      attempts: 0,
      rating: 0,
      createdBy: 'Current User',
    };
    setQuizzes(prev => [...prev, newQuiz]);
    return newQuiz;
  };

  const value = {
    quizzes,
    filteredQuizzes,
    userStats,
    currentQuiz,
    quizResults,
    searchQuery,
    selectedCategory,
    selectedDifficulty,
    categories,
    difficulties,
    setCurrentQuiz,
    setQuizResults,
    setSearchQuery,
    setSelectedCategory,
    setSelectedDifficulty,
    getQuizById,
    submitQuizResults,
    createQuiz,
  };

  return (
    <QuizContext.Provider value={value}>
      {children}
    </QuizContext.Provider>
  );
};

export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
};
