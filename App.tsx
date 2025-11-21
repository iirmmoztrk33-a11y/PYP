
import React, { useState, useCallback } from 'react';
import { generateStory } from './services/geminiService';
import StoryDisplay from './components/StoryDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import MagicWandIcon from './components/MagicWandIcon';
import BookIcon from './components/BookIcon';

const App: React.FC = () => {
  const [story, setStory] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateStory = useCallback(async () => {
    setIsLoading(true);
    setStory(null);
    setError(null);
    try {
      const newStory = await generateStory();
      setStory(newStory);
    } catch (err) {
      setError('Masal getirilirken bir hata oluştu. Lütfen tekrar deneyin.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const ActionButton: React.FC<{ onClick: () => void; text: string; icon: React.ReactNode }> = ({ onClick, text, icon }) => (
    <button
      onClick={onClick}
      disabled={isLoading}
      className="inline-flex items-center justify-center px-8 py-4 bg-purple-600 border border-transparent rounded-full font-semibold text-white hover:bg-purple-700 active:bg-purple-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg shadow-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {icon}
      <span className="ml-3 text-lg">{text}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-slate-900 text-white flex flex-col items-center justify-center p-4 sm:p-6 font-sans">
      <div className="w-full max-w-3xl mx-auto text-center">
        <header className="mb-8 animate-fade-in-down">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
            Masal Dünyası
          </h1>
          <p className="mt-4 text-lg text-purple-200">
            Yapay zeka ile her seferinde yeni bir macera!
          </p>
        </header>

        <main className="w-full">
          {isLoading && <LoadingSpinner />}
          {error && <p className="text-red-400 bg-red-900/50 p-4 rounded-lg">{error}</p>}
          
          {!isLoading && !error && story && (
            <div className="animate-fade-in-up">
              <StoryDisplay story={story} />
            </div>
          )}

          <div className="mt-10">
            {!isLoading && (!story || error) && (
              <div className="flex flex-col items-center animate-fade-in-up">
                 <BookIcon className="w-24 h-24 text-purple-400 mb-4"/>
                 <p className="mb-6 text-xl text-purple-200">Yeni bir masal dinlemeye hazır mısın?</p>
                 <ActionButton
                    onClick={handleGenerateStory}
                    text="Bana Bir Masal Anlat"
                    icon={<MagicWandIcon className="w-6 h-6" />}
                  />
              </div>
            )}
            {!isLoading && story && (
                 <ActionButton
                    onClick={handleGenerateStory}
                    text="Yeni Bir Masal İste"
                    icon={<MagicWandIcon className="w-6 h-6" />}
                  />
            )}
          </div>
        </main>
      </div>
       <footer className="absolute bottom-4 text-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} Masal Dünyası. Yapay zeka ile güçlendirilmiştir.</p>
      </footer>
    </div>
  );
};

export default App;
