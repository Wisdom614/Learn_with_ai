import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Trophy, 
  Target, 
  TrendingUp, 
  Clock, 
  Award, 
  BookOpen, 
  ArrowRight,
  Flame,
  Star,
  ChevronRight,
  BarChart3,
  Calendar
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, InteractiveCard } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AnimatedProgress } from '@/components/ui/progress';
import { useAuth } from '@/context/AuthContext';
import { useQuiz } from '@/context/QuizContext';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

const DashboardPage = () => {
  const { user } = useAuth();
  const { userStats, quizzes } = useQuiz();

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4 }
  };

  const statsCards = [
    {
      title: 'Total Quizzes',
      value: userStats.totalQuizzesTaken,
      icon: BookOpen,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      title: 'Average Score',
      value: `${userStats.averageScore}%`,
      icon: Target,
      color: 'text-success',
      bgColor: 'bg-success/10',
    },
    {
      title: 'Total Points',
      value: userStats.totalPoints.toLocaleString(),
      icon: Trophy,
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
    {
      title: 'Day Streak',
      value: userStats.streak,
      icon: Flame,
      color: 'text-destructive',
      bgColor: 'bg-destructive/10',
    },
  ];

  const getRankColor = (rank) => {
    const colors = {
      Bronze: 'text-amber-700',
      Silver: 'text-gray-400',
      Gold: 'text-yellow-500',
      Platinum: 'text-cyan-400',
      Diamond: 'text-purple-500',
    };
    return colors[rank] || 'text-primary';
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-display font-bold text-foreground">
                Welcome back, <span className="text-gradient">{user?.name?.split(' ')[0]}</span>!
              </h1>
              <p className="text-muted-foreground mt-1">
                Ready to continue your learning journey?
              </p>
            </div>
            <Link to="/quizzes">
              <Button variant="gradient" className="gap-2 group">
                Browse Quizzes
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={{
            animate: { transition: { staggerChildren: 0.1 } }
          }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          {statsCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                        <Icon className={`h-5 w-5 ${stat.color}`} />
                      </div>
                      {index === 3 && userStats.streak >= 3 && (
                        <Badge variant="destructive" className="text-xs">
                          Hot!
                        </Badge>
                      )}
                    </div>
                    <p className="text-3xl font-display font-bold text-foreground">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Weekly Activity Chart */}
          <motion.div
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            className="lg:col-span-2"
          >
            <Card className="h-full">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-primary" />
                    Weekly Activity
                  </CardTitle>
                  <Badge variant="outline" className="text-xs">This Week</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={userStats.weeklyProgress}>
                      <XAxis 
                        dataKey="day" 
                        axisLine={false} 
                        tickLine={false}
                        tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                      />
                      <YAxis 
                        axisLine={false} 
                        tickLine={false}
                        tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                      />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: 'hsl(var(--card))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px',
                        }}
                        labelStyle={{ color: 'hsl(var(--foreground))' }}
                      />
                      <Bar 
                        dataKey="quizzes" 
                        fill="hsl(var(--primary))" 
                        radius={[8, 8, 0, 0]}
                        maxBarSize={50}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Rank & Progress */}
          <motion.div
            variants={fadeInUp}
            initial="initial"
            animate="animate"
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-accent" />
                  Your Rank
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
                    className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-primary mb-4"
                  >
                    <Trophy className={`h-12 w-12 ${getRankColor(userStats.rank)}`} />
                  </motion.div>
                  <h3 className={`text-2xl font-display font-bold ${getRankColor(userStats.rank)}`}>
                    {userStats.rank}
                  </h3>
                  <p className="text-sm text-muted-foreground">Current Rank</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Progress to Platinum</span>
                      <span className="font-medium text-foreground">2,450 / 5,000 XP</span>
                    </div>
                    <AnimatedProgress value={49} />
                  </div>

                  <div className="pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground mb-3">Completed Categories:</p>
                    <div className="flex flex-wrap gap-2">
                      {userStats.completedCategories.map((cat, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {cat}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Recent Attempts */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          className="mt-6"
        >
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  Recent Attempts
                </CardTitle>
                <Link to="/quizzes">
                  <Button variant="ghost" size="sm" className="gap-1">
                    View All <ChevronRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {userStats.recentAttempts.map((attempt, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 4 }}
                    className="flex items-center justify-between p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
                        <BookOpen className="h-5 w-5 text-primary-foreground" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{attempt.quizTitle}</h4>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {attempt.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {attempt.timeTaken} min
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-2xl font-display font-bold ${
                        attempt.score >= 80 ? 'text-success' : 
                        attempt.score >= 60 ? 'text-accent' : 'text-destructive'
                      }`}>
                        {attempt.score}%
                      </p>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`h-3 w-3 ${
                              i < Math.round(attempt.score / 20) 
                                ? 'text-accent fill-accent' 
                                : 'text-muted-foreground'
                            }`} 
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recommended Quizzes */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          className="mt-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-display font-bold text-foreground">Recommended for You</h2>
            <Link to="/quizzes">
              <Button variant="ghost" size="sm" className="gap-1">
                See All <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {quizzes.slice(0, 3).map((quiz, index) => (
              <motion.div
                key={quiz.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={`/quiz/${quiz.id}`}>
                  <InteractiveCard className="overflow-hidden h-full flex flex-col">
                    <div className="h-32 bg-gradient-to-br from-primary/20 to-accent/10 relative">
                      <img 
                        src={quiz.image} 
                        alt={quiz.title}
                        className="w-full h-full object-cover opacity-80"
                      />
                      <Badge 
                        variant={quiz.difficulty} 
                        className="absolute top-3 right-3 capitalize"
                      >
                        {quiz.difficulty}
                      </Badge>
                    </div>
                    <CardContent className="p-4 flex-grow flex flex-col">
                      <h3 className="font-display font-semibold text-foreground mb-1">{quiz.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{quiz.description}</p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground mt-auto">
                        <span className="flex items-center gap-1">
                          <BookOpen className="h-3 w-3" />
                          {quiz.questionCount} questions
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {quiz.duration} min
                        </span>
                      </div>
                    </CardContent>
                  </InteractiveCard>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardPage;
