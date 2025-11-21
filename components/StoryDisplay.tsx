
import React from 'react';

interface StoryDisplayProps {
  story: string;
}

const StoryDisplay: React.FC<StoryDisplayProps> = ({ story }) => {
  const paragraphs = story.split('\n').filter(p => p.trim() !== '');

  return (
    <div className="bg-white/5 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-2xl ring-1 ring-white/10 text-left">
      <div className="space-y-4 text-gray-200 text-lg leading-relaxed">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
};

export default StoryDisplay;
