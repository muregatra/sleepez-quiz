import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { ChevronRight, ChevronLeft, RefreshCcw, CheckCircle2, Moon, Volume2, Ear, Zap } from 'lucide-react';

interface Question {
  id: number;
  question: string;
  description?: string;
  options: {
    id: string;
    label: string;
    icon?: React.ReactNode;
    points: Record<string, number>;
  }[];
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    question: "What is the main obstacle to your deep sleep?",
    description: "Identify the primary factor keeping you from resting.",
    options: [
      { 
        id: 'light', 
        label: "Too much light in the room", 
        icon: <Zap className="w-5 h-5" />,
        points: { 'sleep-mask': 5 } 
      },
      { 
        id: 'noise', 
        label: "Distracting environmental noises", 
        icon: <Volume2 className="w-5 h-5" />,
        points: { 'quietbuds': 3, 'ultraquiet': 3 } 
      },
      { 
        id: 'snoring', 
        label: "Snoring or mouth breathing", 
        icon: <Moon className="w-5 h-5" />,
        points: { 'mouth-tape': 4, 'nasal-tape': 2 } 
      },
      { 
        id: 'breathing', 
        label: "Difficulty breathing through my nose", 
        icon: <CheckCircle2 className="w-5 h-5" />,
        points: { 'nasal-tape': 5 } 
      },
    ]
  },
  {
    id: 2,
    question: "How do you prefer to handle noise?",
    description: "Choose your level of sound isolation.",
    options: [
      { 
        id: 'total-silence', 
        label: "I want absolute, total silence", 
        points: { 'ultraquiet': 5, 'quietbuds': 2 } 
      },
      { 
        id: 'dampen', 
        label: "I want to dampen noise but stay aware", 
        points: { 'quietbuds': 5, 'ultraquiet': 1 } 
      },
      { 
        id: 'not-issue', 
        label: "Noise isn't my main concern", 
        points: { 'sleep-mask': 2, 'mouth-tape': 2 } 
      },
    ]
  },
  {
    id: 3,
    question: "Do you or your partner struggle with snoring?",
    description: "Snoring can drastically reduce sleep quality.",
    options: [
      { 
        id: 'mouth', 
        label: "Yes, I tend to breathe through my mouth", 
        points: { 'mouth-tape': 5 } 
      },
      { 
        id: 'nasal', 
        label: "Yes, I often have nasal congestion", 
        points: { 'nasal-tape': 5 } 
      },
      { 
        id: 'no', 
        label: "No, snoring isn't the issue", 
        points: { 'sleep-mask': 2, 'quietbuds': 2 } 
      },
    ]
  },
  {
    id: 4,
    question: "What would make your sleep feel most 'luxurious'?",
    description: "Your ultimate comfort priority.",
    options: [
      { 
        id: 'darkness', 
        label: "Total pitch-black darkness", 
        points: { 'sleep-mask': 5 } 
      },
      { 
        id: 'quiet', 
        label: "A quiet, peaceful sanctuary", 
        points: { 'ultraquiet': 3, 'quietbuds': 3 } 
      },
      { 
        id: 'effortless', 
        label: "Clear, effortless breathing", 
        points: { 'mouth-tape': 3, 'nasal-tape': 3 } 
      },
    ]
  }
];

const PRODUCTS = [
  {
    id: 'sleep-mask',
    name: "Sleep Mask",
    description: "Achieve total darkness. Designed to block 100% of light so your eyes can truly rest and your brain can produce melatonin naturally.",
    price: "$35.00",
    image: "https://picsum.photos/seed/sleepmask/400/300",
    url: "https://www.sleepez.com.au/products/sleep-mask",
    features: ["100% Light Blockout", "Contoured 3D Design", "Breathable Fabric", "Adjustable Fit"]
  },
  {
    id: 'mouth-tape',
    name: "Breathe Mouth Tape",
    description: "The secret to silent nights. Gently ensures mouth closure to promote nasal breathing, reducing snoring and dry mouth.",
    price: "$25.00",
    image: "https://picsum.photos/seed/mouthtape/400/300",
    url: "https://www.sleepez.com.au/products/mouth-tape",
    features: ["Promotes Nasal Breathing", "Hypoallergenic Adhesive", "Reduces Snoring", "Improves Sleep Quality"]
  },
  {
    id: 'nasal-tape',
    name: "Breathe Nasal Tape",
    description: "Open your airways. Instantly relieves nasal congestion and opens your nose for better airflow and quieter sleep.",
    price: "$25.00",
    image: "https://picsum.photos/seed/nasaltape/400/300",
    url: "https://www.sleepez.com.au/products/nasal-tape",
    features: ["Opens Nasal Passages", "Drug-Free Relief", "Comfortable All Night", "Easy to Apply"]
  },
  {
    id: 'quietbuds',
    name: "QuietBuds",
    description: "High-fidelity silence. Reusable earplugs that filter out distracting noises while remaining comfortable for side sleepers.",
    price: "$29.00",
    image: "https://picsum.photos/seed/quietbuds/400/300",
    url: "https://www.sleepez.com.au/products/quietbuds",
    features: ["Noise Filtering", "Soft Silicone", "Side-Sleeper Friendly", "Reusable & Washable"]
  },
  {
    id: 'ultraquiet',
    name: "UltraQuiet Earplugs",
    description: "Maximum noise reduction. For those who need absolute silence to drift off into a deep, uninterrupted slumber.",
    price: "$19.00",
    image: "https://picsum.photos/seed/ultraquiet/400/300",
    url: "https://www.sleepez.com.au/products/ultraquiet-earplugs",
    features: ["Max Noise Reduction", "Ultra-Soft Foam", "Perfect for Travel", "Value Pack"]
  }
];

export default function ProductQuiz() {
  const [step, setStep] = useState<'landing' | 'quiz' | 'result'>('landing');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [scores, setScores] = useState<Record<string, number>>({
    'sleep-mask': 0,
    'mouth-tape': 0,
    'nasal-tape': 0,
    'quietbuds': 0,
    'ultraquiet': 0
  });

  // Auto-transition from landing to quiz after 2 seconds
  React.useEffect(() => {
    if (step === 'landing') {
      const timer = setTimeout(() => {
        setStep('quiz');
      }, 2500); // 2s smooth appearance + 0.5s pause
      return () => clearTimeout(timer);
    }
  }, [step]);

  const handleStart = () => setStep('quiz');

  const handleAnswer = (optionId: string) => {
    const question = QUESTIONS[currentQuestion];
    const option = question.options.find(o => o.id === optionId);
    
    if (option) {
      const newScores = { ...scores };
      Object.entries(option.points).forEach(([prodId, pts]) => {
        newScores[prodId] = (newScores[prodId] || 0) + pts;
      });
      setScores(newScores);
      
      const newAnswers = [...answers];
      newAnswers[currentQuestion] = optionId;
      setAnswers(newAnswers);

      if (currentQuestion < QUESTIONS.length - 1) {
        setCurrentQuestion(prev => prev + 1);
      } else {
        setStep('result');
      }
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    } else {
      setStep('landing');
    }
  };

  const handleReset = () => {
    setStep('landing');
    setCurrentQuestion(0);
    setAnswers([]);
    setScores({
      'dreamy-mask': 0,
      'quietbuds': 0,
      'deep-mask': 0,
      'sound-machine': 0
    });
  };

  const getBestProduct = () => {
    return Object.entries(scores).reduce((a, b) => a[1] > b[1] ? a : b)[0];
  };

  const progress = ((currentQuestion + 1) / QUESTIONS.length) * 100;

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center p-4 font-sans text-[#1a1a1a]">
      <div className="w-full max-w-2xl">
        <AnimatePresence mode="wait">
          {step === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2 }}
              exit={{ opacity: 0 }}
              className="text-center space-y-8"
            >
              <div className="space-y-6">
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-[#003049] font-display">
                  Find Your Perfect <br />
                  <span className="text-[#d62828]">Sleep Solution</span>
                </h1>
                <p className="text-xl text-gray-600 max-w-lg mx-auto leading-relaxed">
                  Take our 1-minute quiz to discover the best products for your unique sleep needs.
                </p>
              </div>
              <div className="flex justify-center pt-12">
                <motion.div 
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-2 h-2 bg-[#d62828] rounded-full"
                />
              </div>
            </motion.div>
          )}

          {step === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm font-medium text-gray-500">
                  <span>Question {currentQuestion + 1} of {QUESTIONS.length}</span>
                  <span>{Math.round(progress)}% Complete</span>
                </div>
                <Progress value={progress} className="h-2 bg-gray-200" />
              </div>

              <Card className="border-none shadow-xl bg-white overflow-hidden">
                <CardHeader className="pb-4">
                  <CardTitle className="text-2xl font-bold text-[#003049] font-display">
                    {QUESTIONS[currentQuestion].question}
                  </CardTitle>
                  {QUESTIONS[currentQuestion].description && (
                    <CardDescription className="text-base">
                      {QUESTIONS[currentQuestion].description}
                    </CardDescription>
                  )}
                </CardHeader>
                <CardContent>
                  <RadioGroup 
                    onValueChange={handleAnswer} 
                    value={answers[currentQuestion]}
                    className="grid gap-4"
                  >
                    {QUESTIONS[currentQuestion].options.map((option) => (
                      <div key={option.id}>
                        <RadioGroupItem
                          value={option.id}
                          id={option.id}
                          className="peer sr-only"
                        />
                        <Label
                          htmlFor={option.id}
                          className="flex items-center justify-between p-4 rounded-xl border-2 border-gray-100 bg-white hover:bg-gray-50 peer-data-[state=checked]:border-[#003049] peer-data-[state=checked]:bg-[#f0f7ff] cursor-pointer transition-all"
                        >
                          <div className="flex items-center gap-3">
                            {option.icon && <div className="text-[#003049]">{option.icon}</div>}
                            <span className="font-medium text-lg">{option.label}</span>
                          </div>
                          <div className="w-6 h-6 rounded-full border-2 border-gray-200 peer-data-[state=checked]:border-[#003049] peer-data-[state=checked]:bg-[#003049] flex items-center justify-center">
                            <div className="w-2 h-2 rounded-full bg-white opacity-0 peer-data-[state=checked]:opacity-100" />
                          </div>
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </CardContent>
                <CardFooter className="bg-gray-50 p-4 flex justify-between">
                  <Button 
                    variant="ghost" 
                    onClick={handleBack}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <ChevronLeft className="mr-2 w-4 h-4" />
                    Back
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          )}

          {step === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-8"
            >
              <div className="text-center space-y-2">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-bold text-[#003049] font-display">We Found Your Match!</h2>
                <p className="text-gray-600">Based on your answers, we recommend:</p>
              </div>

              {PRODUCTS.filter(p => p.id === getBestProduct()).map(product => (
                <Card key={product.id} className="border-none shadow-2xl overflow-hidden bg-white">
                  <div className="md:flex">
                    <div className="md:w-1/2">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="md:w-1/2 p-6 space-y-4 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="flex justify-between items-start">
                          <h3 className="text-2xl font-bold text-[#003049] font-display">{product.name}</h3>
                          <span className="text-xl font-bold text-[#d62828]">{product.price}</span>
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {product.description}
                        </p>
                        <div className="grid grid-cols-1 gap-2 pt-4">
                          {product.features.map((feature, i) => (
                            <div key={i} className="flex items-center gap-2 text-sm text-gray-700">
                              <CheckCircle2 className="w-4 h-4 text-green-500" />
                              {feature}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-3 pt-6">
                        <Button 
                          className="w-full bg-[#d62828] hover:bg-[#b92222] text-white py-6 rounded-xl font-bold text-lg"
                          onClick={() => window.open(product.url, '_blank')}
                        >
                          Shop Now
                        </Button>
                        <Button 
                          variant="outline" 
                          className="w-full py-6 rounded-xl border-gray-200 text-gray-500"
                          onClick={handleReset}
                        >
                          <RefreshCcw className="mr-2 w-4 h-4" />
                          Retake Quiz
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}

              <div className="text-center">
                <p className="text-sm text-gray-400">
                  Free Shipping on all Australian orders over $75
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
