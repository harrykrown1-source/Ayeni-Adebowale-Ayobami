import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface CountdownTimerProps {
  targetDate: string;
  title: string;
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({ targetDate, title }) => {
  const calculateTimeLeft = (): TimeLeft => {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const timerComponents = Object.keys(timeLeft).map((interval) => {
    const value = timeLeft[interval as keyof TimeLeft];
    
    return (
      <div key={interval} className="flex flex-col items-center">
        <div className="w-20 h-20 md:w-24 md:h-24 flex items-center justify-center mb-4 border border-white/10 bg-brand-gray/30">
          <AnimatePresence mode="wait">
            <motion.span
              key={value}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              className="text-3xl md:text-4xl font-display font-black text-brand-yellow tracking-tighter"
            >
              {value.toString().padStart(2, '0')}
            </motion.span>
          </AnimatePresence>
        </div>
        <span className="text-[10px] uppercase tracking-widest text-white/40 font-black">{interval}</span>
      </div>
    );
  });

  return (
    <div className="flex flex-col items-center space-y-8">
      <h4 className="text-xs font-display font-black text-brand-yellow uppercase tracking-widest">{title}</h4>
      <div className="flex space-x-4 md:space-x-8">
        {timerComponents}
      </div>
    </div>
  );
};
