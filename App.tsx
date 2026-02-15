import React, { useState, useEffect, useMemo } from 'react';
import { contrastingPairs, analyzingTexts, Coffee } from './data';
import { calculateResults, ResultScores } from './utils';
import IntroScreen from './components/IntroScreen';
import QuestionScreen from './components/QuestionScreen';
import AnalyzingScreen from './components/AnalyzingScreen';
import ResultScreen from './components/ResultScreen';

const STORAGE_KEY = 'flavor_compass_last_answers';

const App: React.FC = () => {
  const [stage, setStage] = useState<'intro' | 'question' | 'analyzing' | 'result'>('intro');
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<{ question: any; choice: string }[]>([]);
  const [analyzingStep, setAnalyzingStep] = useState(0);
  const [results, setResults] = useState<{
    userScores: ResultScores;
    spectrumScores: any;
    recommendedCoffees: Coffee[];
    allMatches: Coffee[];
  } | null>(null);

  const [hasSavedResult, setHasSavedResult] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setHasSavedResult(true);
    }
  }, []);

  const shuffledQuestions = useMemo(() => {
    return [...contrastingPairs].sort(() => Math.random() - 0.5);
  }, [stage === 'intro']); 

  useEffect(() => {
    if (stage === 'analyzing') {
      const interval = setInterval(() => {
        setAnalyzingStep(prev => {
          if (prev >= analyzingTexts.length - 1) {
            clearInterval(interval);
            setTimeout(() => {
              const finalResults = calculateResults(answers);
              setResults(finalResults);
              // Save raw answers for persistence - so if we add more coffee later, matches are updated
              localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
              setHasSavedResult(true);
              setStage('result');
            }, 1000);
            return prev;
          }
          return prev + 1;
        });
      }, 600);
      return () => clearInterval(interval);
    }
  }, [stage, answers]);

  const handleStart = () => {
    setStage('question');
    setCurrentQuestionIdx(0);
    setAnswers([]);
  };

  const handleLoadLastResult = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsedAnswers = JSON.parse(saved);
        // Re-calculate against current database
        const recalculated = calculateResults(parsedAnswers);
        setResults(recalculated);
        setStage('result');
      } catch (e) {
        console.error("Failed to parse saved answers", e);
        localStorage.removeItem(STORAGE_KEY);
        setHasSavedResult(false);
      }
    }
  };

  const handleAnswer = (choice: string) => {
    const question = shuffledQuestions[currentQuestionIdx];
    const newAnswers = [...answers, { question, choice }];
    setAnswers(newAnswers);

    if (currentQuestionIdx < shuffledQuestions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
    } else {
      setStage('analyzing');
    }
  };

  const handleRestart = () => {
    setStage('intro');
    setResults(null);
    setAnalyzingStep(0);
  };

  return (
    <main>
      {stage === 'intro' && (
        <IntroScreen 
          onStart={handleStart} 
          hasSavedResult={hasSavedResult}
          onLoadLastResult={handleLoadLastResult}
        />
      )}
      
      {stage === 'question' && (
        <QuestionScreen 
          question={shuffledQuestions[currentQuestionIdx]} 
          currentNumber={currentQuestionIdx} 
          totalNumber={shuffledQuestions.length} 
          onAnswer={handleAnswer} 
        />
      )}

      {stage === 'analyzing' && (
        <AnalyzingScreen text={analyzingTexts[analyzingStep]} />
      )}

      {stage === 'result' && results && (
        <ResultScreen 
          userScores={results.userScores} 
          spectrumScores={results.spectrumScores} 
          recommendedCoffees={results.recommendedCoffees}
          allMatches={results.allMatches} 
          onRestart={handleRestart} 
        />
      )}
    </main>
  );
};

export default App;