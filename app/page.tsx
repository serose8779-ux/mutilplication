'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, RefreshCw, ChevronRight, Calculator, CheckCircle2, XCircle } from 'lucide-react';
import { Difficulty, Question, generateQuestions } from '@/lib/quiz';
import Button from '@/components/Button';
import Card from '@/components/Card';
import ProgressBar from '@/components/ProgressBar';

type Step = 'intro' | 'quiz' | 'result';

export default function Home() {
  const [step, setStep] = useState<Step>('intro');
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [wrongAnswers, setWrongAnswers] = useState<(Question & { userTyped: string })[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const startQuiz = (diff: Difficulty) => {
    setDifficulty(diff);
    const newQuestions = generateQuestions(diff);
    setQuestions(newQuestions);
    setCurrentIndex(0);
    setScore(0);
    setWrongAnswers([]);
    setUserAnswer('');
    setStep('quiz');
  };

  const handleAnswerSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!userAnswer.trim()) return;

    const currentQuestion = questions[currentIndex];
    const isCorrect = parseInt(userAnswer) === currentQuestion.answer;

    if (isCorrect) {
      setScore((prev) => prev + 1);
    } else {
      setWrongAnswers((prev) => [
        ...prev,
        { ...currentQuestion, userTyped: userAnswer },
      ]);
    }

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setUserAnswer('');
    } else {
      setStep('result');
    }
  };

  useEffect(() => {
    if (step === 'quiz' && inputRef.current) {
      inputRef.current.focus();
    }
  }, [step, currentIndex]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-24">
      <AnimatePresence mode="wait">
        {step === 'intro' && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="w-full max-w-md"
          >
            <Card className="text-center space-y-8">
              <div className="flex justify-center">
                <div className="p-4 bg-brand-primary/10 rounded-full">
                  <Calculator className="w-12 h-12 text-brand-primary" />
                </div>
              </div>
              <div className="space-y-2">
                <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
                  구구단 대탐험
                </h1>
                <p className="text-gray-500">난이도를 선택해 시작해 보세요!</p>
              </div>
              <div className="flex flex-col gap-4">
                <Button onClick={() => startQuiz('easy')} variant="outline" className="bg-pastel-green/30 border-green-400 text-green-700">
                  하 (2단 ~ 5단)
                </Button>
                <Button onClick={() => startQuiz('medium')} variant="outline" className="bg-pastel-blue/30 border-blue-400 text-blue-700">
                  중 (2단 ~ 9단)
                </Button>
                <Button onClick={() => startQuiz('hard')} variant="outline" className="bg-pastel-pink/30 border-pink-400 text-pink-700">
                  상 (11단 ~ 19단)
                </Button>
              </div>
            </Card>
          </motion.div>
        )}

        {step === 'quiz' && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="w-full max-w-lg"
          >
            <div className="mb-8 space-y-4">
              <div className="flex justify-between items-center px-2">
                <span className="text-sm font-bold text-brand-primary bg-white/50 px-3 py-1 rounded-full border border-brand-primary/20">
                  문제 {currentIndex + 1} / {questions.length}
                </span>
                <span className="text-sm font-bold text-brand-secondary">
                  점수: {score}
                </span>
              </div>
              <ProgressBar current={currentIndex + 1} total={questions.length} />
            </div>

            <Card className="text-center space-y-8">
              <div className="text-6xl md:text-8xl font-black text-gray-800 tracking-wider flex items-center justify-center gap-4">
                <span className="text-brand-primary">{questions[currentIndex].num1}</span>
                <span className="text-gray-400 text-4xl md:text-5xl">×</span>
                <span className="text-brand-secondary">{questions[currentIndex].num2}</span>
                <span className="text-gray-400 text-4xl md:text-5xl">=</span>
                <span className="text-gray-300">?</span>
              </div>

              <form onSubmit={handleAnswerSubmit} className="flex gap-2">
                <input
                  ref={inputRef}
                  type="number"
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  placeholder="정답 입력"
                  className="w-full px-6 py-4 text-center text-2xl font-bold bg-white/50 border-2 border-gray-100 rounded-3xl focus:border-brand-primary focus:outline-none transition-all placeholder:text-gray-200"
                />
                <Button type="submit" className="shrink-0 aspect-square px-4">
                  <ChevronRight className="w-6 h-6" />
                </Button>
              </form>
            </Card>
          </motion.div>
        )}

        {step === 'result' && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-lg"
          >
            <Card className="text-center space-y-8 overflow-hidden">
              <div className="flex justify-center relative">
                <motion.div
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', damping: 10 }}
                  className="p-6 bg-yellow-400 rounded-full shadow-lg z-10"
                >
                  <Trophy className="w-16 h-16 text-white" />
                </motion.div>
                <div className="absolute top-0 animate-ping p-8 bg-yellow-400/20 rounded-full" />
              </div>

              <div className="space-y-2">
                <h2 className="text-4xl font-black text-gray-900">참 잘했어요!</h2>
                <div className="text-6xl font-black text-brand-primary">
                  {score * 10}<span className="text-2xl text-gray-400"> 점</span>
                </div>
                <p className="text-gray-500">
                  총 {questions.length}문제 중 {score}문제를 맞혔습니다.
                </p>
              </div>

              {wrongAnswers.length > 0 && (
                <div className="text-left space-y-3 bg-gray-50/50 p-6 rounded-3xl border border-gray-100">
                  <h3 className="flex items-center gap-2 font-bold text-gray-700">
                    <XCircle className="w-5 h-5 text-brand-secondary" /> 다시 확인해 볼까요?
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {wrongAnswers.map((q, idx) => (
                      <div key={idx} className="bg-white p-3 rounded-2xl shadow-sm border border-gray-50 text-sm">
                        <span className="font-bold text-gray-600">{q.num1} × {q.num2} = </span>
                        <span className="text-green-600 font-bold">{q.answer}</span>
                        <span className="ml-2 text-gray-300 font-normal line-through">(입력: {q.userTyped})</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <Button onClick={() => setStep('intro')} className="w-full py-4 text-xl">
                <RefreshCw className="w-6 h-6" /> 다시 도전하기
              </Button>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
