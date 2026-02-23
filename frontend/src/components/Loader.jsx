import React, { useState, useEffect } from 'react';

const MESSAGES = [
  "Firing up the travel engines...",
  "Analyzing your destination...",
  "Checking the local weather patterns...",
  "Finding the best hidden gems and attractions...",
  "Booking the perfect hotels for your budget...",
  "Plotting out a fantastic 3-day itinerary...",
  "Searching for the most delicious local food...",
  "Gathering some essential travel tips...",
  "Generating your beautiful personalized travel guide...",
  "Almost there, putting on the finishing touches..."
];

export default function Loader({ destination }) {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev < MESSAGES.length - 1 ? prev + 1 : prev));
    }, 4500); // Change message roughly every 4.5 seconds

    return () => clearInterval(interval);
  }, []);

  let displayMsg = MESSAGES[messageIndex];
  if (destination && displayMsg.includes('your destination')) {
    displayMsg = displayMsg.replace('your destination', destination);
  }

  return (
    <div className="flex flex-col items-center justify-center space-y-6 my-20">
      <div className="relative w-20 h-20">
        <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-emerald-500 rounded-full animate-spin border-t-transparent"></div>
        <div className="absolute inset-2 bg-emerald-50 rounded-full animate-pulse"></div>
      </div>
      <div className="h-8">
        <p className="text-slate-600 font-medium text-lg animate-fade-in-up transition-all duration-500 text-center">
          {displayMsg}
        </p>
      </div>
    </div>
  );
}
