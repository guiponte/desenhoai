import React, { useState, useCallback } from 'react';
import { ActivityType, Source } from './types';
import { generateImage, generateStory, findFunFact, generateIdea } from './services/geminiService';

// --- Ícones ---
const ColoringIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
  </svg>
);

const StoryIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

const FunFactIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 16.84c.378-.44.537-.96.537-1.487s-.16-1.046-.537-1.487c-.377-.44-1.023-.728-1.732-.728s-1.355.288-1.732.728c-.378.44-.537.96-.537 1.487s.16 1.046.537 1.487c.377.44 1.023.728 1.732.728s1.355-.288 1.732-.728z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.663 16.84c.378-.44.537-.96.537-1.487s-.16-1.046-.537-1.487c-.377-.44-1.023-.728-1.732-.728s-1.355.288-1.732.728c-.378.44-.537.96-.537 1.487s.16 1.046.537 1.487c.377.44 1.023.728 1.732.728s1.355-.288 1.732-.728z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 10a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const IdeaIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.528 1.718a.714.714 0 01.162.634L8.411 10.24a.714.714 0 01-.857.605l-1.42-.354a.714.714 0 01-.43-1.004l1.13-3.493a.714.714 0 011.004-.43l3.493 1.13zM9 14.25a2.25 2.25 0 100 4.5 2.25 2.25 0 000-4.5zM14.472 1.718a.714.714 0 01.162.634l-.273 8.89a.714.714 0 01-.857.605l-1.42-.354a.714.714 0 01-.43-1.004l1.13-3.493a.714.714 0 011.004-.43l3.493 1.13zM14.25 14.25a2.25 2.25 0 100 4.5 2.25 2.25 0 000-4.5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 009-9h-9v9z" />
    </svg>
);

const MagicWandIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21.35l.354-1.354a.552.552 0 01.996 0L13.05 21.35m0 0a.552.552 0 00.996 0l.354-1.354a.552.552 0 01.996 0L15.45 21.35m-3.45 0a.552.552 0 00.33.95h.334a.552.552 0 00.33-.95l-.354-1.354a.552.552 0 01-.996 0l-.354 1.354zm-6.234-8.834a.552.552 0 01.636-.636l1.353.354a.552.552 0 00.636-.636l-.354-1.353a.552.552 0 01.636-.636l1.353.354a.552.552 0 00.636-.636l-.354-1.353a.552.552 0 01.636-.636l1.353.354a.552.552 0 00.636-.636l-.354-1.353l.636-.636a.552.552 0 01.898.316l2.353 7.844a.552.552 0 01-.636.636l-7.844-2.353a.552.552 0 01-.316-.898zM4.33 13.05l.354-1.353a.552.552 0 01.636-.636l1.353.354a.552.552 0 00.636-.636l-.354-1.353a.552.552 0 01.636-.636l1.353.354a.552.552 0 00.636-.636l-.354-1.353" />
    </svg>
);

const PrintIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
    </svg>
);


// --- Componentes ---

const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const Header: React.FC = () => {
  return (
    <header className="text-center py-4">
      <div className="flex justify-center items-center gap-3">
        <StarIcon />
        <h1 className="text-5xl sm:text-6xl font-bold text-sky-600 font-lilita tracking-wider">
          Livro de Atividades Mágico
        </h1>
        <StarIcon />
      </div>
      <p className="mt-2 text-lg text-gray-600">Dê vida à sua imaginação com um toque de magia!</p>
    </header>
  );
};

interface ActivitySelectorProps {
  selectedActivity: ActivityType;
  onSelectActivity: (activity: ActivityType) => void;
}

const ActivityButton: React.FC<{
  label: string;
  icon: React.ReactNode;
  isSelected: boolean;
  onClick: () => void;
}> = ({ label, icon, isSelected, onClick }) => {
  const baseClasses = "flex-1 flex flex-col sm:flex-row items-center justify-center gap-2 p-3 rounded-xl font-semibold text-lg transition-all duration-200 transform border-b-4 active:border-b-2 active:scale-100";
  const selectedClasses = "bg-sky-500 text-white border-sky-700 shadow-lg scale-105";
  const unselectedClasses = "bg-white/80 text-sky-800 border-sky-200/80 hover:bg-white hover:scale-105 hover:border-sky-300";

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${isSelected ? selectedClasses : unselectedClasses}`}
      aria-pressed={isSelected}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
};

const ActivitySelector: React.FC<ActivitySelectorProps> = ({ selectedActivity, onSelectActivity }) => {
  return (
    <div className="bg-white/40 backdrop-blur-sm p-2 rounded-2xl shadow-inner">
        <div className="flex flex-col sm:flex-row gap-2">
        <ActivityButton
            label="Colorir"
            icon={<ColoringIcon />}
            isSelected={selectedActivity === ActivityType.Coloring}
            onClick={() => onSelectActivity(ActivityType.Coloring)}
        />
        <ActivityButton
            label="Contar História"
            icon={<StoryIcon />}
            isSelected={selectedActivity === ActivityType.Story}
            onClick={() => onSelectActivity(ActivityType.Story)}
        />
        <ActivityButton
            label="Fato Divertido"
            icon={<FunFactIcon />}
            isSelected={selectedActivity === ActivityType.FunFact}
            onClick={() => onSelectActivity(ActivityType.FunFact)}
        />
        </div>
    </div>
  );
};

interface PromptInputProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  onGenerate: () => void;
  onSuggest: () => void;
  isLoading: boolean;
  isSuggesting: boolean;
  activityType: ActivityType;
}

const PROMPT_PLACEHOLDERS: Record<ActivityType, string> = {
    [ActivityType.Coloring]: "um dinossauro feliz andando de skate...",
    [ActivityType.Story]: "um gatinho corajoso que queria voar...",
    [ActivityType.FunFact]: "por que o céu é azul?...",
};

const PromptInput: React.FC<PromptInputProps> = ({ prompt, setPrompt, onGenerate, onSuggest, isLoading, isSuggesting, activityType }) => {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      onGenerate();
    }
  };

  const showSpinner = isLoading || isSuggesting;

  return (
    <div className="flex flex-col sm:flex-row items-stretch gap-3">
       <div className="relative flex-grow">
        <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={PROMPT_PLACEHOLDERS[activityType]}
            disabled={showSpinner}
            className="w-full h-full p-4 text-lg border-2 border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-400 focus:border-sky-400 transition-shadow duration-200 disabled:bg-slate-100"
        />
        <button
            onClick={onSuggest}
            disabled={showSpinner}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-yellow-300 text-yellow-800 hover:bg-yellow-400 transition-all transform hover:scale-110 disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed"
            aria-label="Surpreenda-me com uma ideia"
        >
            <MagicWandIcon />
        </button>
       </div>
      <button
        onClick={onGenerate}
        disabled={showSpinner || !prompt.trim()}
        className="px-8 py-4 bg-orange-500 text-white font-bold text-lg rounded-lg shadow-md hover:bg-orange-600 transition-all duration-200 disabled:bg-slate-400 disabled:cursor-not-allowed transform hover:scale-105 disabled:scale-100 flex items-center justify-center gap-2 border-b-4 border-orange-700 active:border-b-2 active:scale-100"
      >
        {showSpinner ? (
            <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Gerando...
            </>
        ) : (
            'Criar Magia!'
        )}
      </button>
    </div>
  );
};

interface ColoringPageProps {
  image: string | null;
}

const ColoringPage: React.FC<ColoringPageProps> = ({ image }) => {
  if (!image) {
    return null;
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full flex flex-col items-center justify-center p-4">
      <div className="printable-area w-full flex flex-col items-center">
        <h2 className="text-2xl font-bold text-sky-700 mb-4">Sua Página para Colorir!</h2>
        <div className="w-full max-w-md aspect-square bg-white rounded-lg shadow-lg border-2 border-gray-200 overflow-hidden">
          <img src={image} alt="Generated coloring page" className="w-full h-full object-cover" />
        </div>
      </div>
      <button 
        onClick={handlePrint}
        className="mt-4 px-6 py-3 bg-green-500 text-white font-bold text-lg rounded-lg shadow-md hover:bg-green-600 transition-all duration-200 transform hover:scale-105 flex items-center gap-2 border-b-4 border-green-700 active:border-b-2 active:scale-100"
      >
        <PrintIcon />
        Imprimir Desenho
      </button>
      <p className="mt-2 text-gray-600 text-sm">Imprima e divirta-se colorindo!</p>
    </div>
  );
};

interface StoryPageProps {
  story: string | null;
}

const StoryPage: React.FC<StoryPageProps> = ({ story }) => {
  if (!story) {
    return null;
  }

  return (
    <div className="w-full max-w-2xl text-center flex flex-col items-center p-4">
        <h2 className="text-2xl font-bold text-sky-700 mb-4">Era uma vez...</h2>
        <div className="bg-white p-6 rounded-lg shadow-md border-2 border-gray-200">
            <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-wrap">{story}</p>
        </div>
    </div>
  );
};

interface FunFactPageProps {
  fact: string | null;
  sources: Source[];
}

const FunFactPage: React.FC<FunFactPageProps> = ({ fact, sources }) => {
  if (!fact) {
    return null;
  }

  return (
    <div className="w-full max-w-2xl text-center flex flex-col items-center p-4">
      <h2 className="text-2xl font-bold text-sky-700 mb-4">Você Sabia?</h2>
      <div className="bg-white p-6 rounded-lg shadow-md border-2 border-gray-200 mb-6">
        <p className="text-xl text-gray-700 font-medium">{fact}</p>
      </div>

      {sources.length > 0 && (
        <div className="w-full">
          <h3 className="text-lg font-semibold text-gray-600 mb-2">Fontes:</h3>
          <ul className="list-disc list-inside text-left bg-white p-4 rounded-lg border-2 border-gray-200">
            {sources.map((source, index) => (
              <li key={index} className="mb-1">
                <a
                  href={source.uri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline break-all"
                >
                  {source.title || source.uri}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className="w-16 h-16 border-8 border-dashed rounded-full animate-spin border-sky-500"></div>
      <p className="text-xl font-semibold text-sky-600">Criando algo mágico...</p>
    </div>
  );
};

interface WelcomeProps {
    activityType: ActivityType;
}

const WELCOME_MESSAGES: Record<ActivityType, { title: string; description: string }> = {
    [ActivityType.Coloring]: {
        title: "Pronto para Colorir?",
        description: "Digite o que você quer desenhar na caixa acima, como 'um leão corajoso' ou 'um castelo nas nuvens', e vamos criar uma página para você colorir!"
    },
    [ActivityType.Story]: {
        title: "Que História Vamos Criar?",
        description: "Digite uma ideia para uma história, como 'um robô amigo' ou 'uma fada que perdeu sua varinha', e vamos inventar uma aventura juntos!"
    },
    [ActivityType.FunFact]: {
        title: "O que Você Quer Descobrir?",
        description: "Pergunte sobre qualquer coisa que te deixe curioso, como 'estrelas', 'formigas' ou 'vulcões', e vamos encontrar um fato super legal para você!"
    }
};

const Welcome: React.FC<WelcomeProps> = ({ activityType }) => {
    const { title, description } = WELCOME_MESSAGES[activityType];
    return (
        <div className="text-center text-slate-500 p-8 flex flex-col items-center justify-center h-full">
            <IdeaIcon />
            <h2 className="text-2xl font-bold text-slate-700 mt-4">{title}</h2>
            <p className="mt-2 max-w-md">{description}</p>
        </div>
    );
};


// --- App Principal ---
function App() {
  const [activityType, setActivityType] = useState<ActivityType>(ActivityType.Coloring);
  const [prompt, setPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSuggesting, setIsSuggesting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedContent, setGeneratedContent] = useState<string | null>(null);
  const [sources, setSources] = useState<Source[]>([]);
  const [contentId, setContentId] = useState<number>(0);

  const handleGenerate = useCallback(async () => {
    if (!prompt.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setGeneratedContent(null);
    setSources([]);

    try {
      if (activityType === ActivityType.Coloring) {
        const imageB64 = await generateImage(prompt);
        setGeneratedContent(`data:image/png;base64,${imageB64}`);
      } else if (activityType === ActivityType.Story) {
        const story = await generateStory(prompt);
        setGeneratedContent(story);
      } else if (activityType === ActivityType.FunFact) {
        const result = await findFunFact(prompt);
        setGeneratedContent(result.fact);
        setSources(result.sources);
      }
      setContentId(prevId => prevId + 1); // Update key to re-trigger animation
    } catch (err) {
      console.error(err);
      setError('Oops! Algo deu errado. Por favor, tente novamente.');
    } finally {
      setIsLoading(false);
    }
  }, [prompt, isLoading, activityType]);
  
  const handleSuggest = useCallback(async () => {
    setIsSuggesting(true);
    setError(null);
    try {
        const idea = await generateIdea(activityType);
        setPrompt(idea);
    } catch (err) {
        console.error(err);
        setError('Não foi possível gerar uma ideia. Tente novamente.');
    } finally {
        setIsSuggesting(false);
    }
  }, [activityType]);

  const renderContent = () => {
    if (isLoading || isSuggesting) {
      return <div className="flex justify-center items-center h-full"><LoadingSpinner /></div>;
    }
    if (error) {
      return <div className="text-center text-red-500 font-medium p-4">{error}</div>;
    }
    if (!generatedContent) {
        return <Welcome activityType={activityType} />;
    }

    switch (activityType) {
      case ActivityType.Coloring:
        return <ColoringPage image={generatedContent} />;
      case ActivityType.Story:
        return <StoryPage story={generatedContent} />;
      case ActivityType.FunFact:
        return <FunFactPage fact={generatedContent} sources={sources} />;
      default:
        return null;
    }
  };
  
  const handleSelectActivity = (type: ActivityType) => {
    setActivityType(type);
    setPrompt('');
    setError(null);
    setGeneratedContent(null);
    setSources([]);
    setContentId(0);
  }

  return (
    <div className="min-h-screen text-gray-800 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <Header />
        <main className="mt-6">
          <ActivitySelector 
            selectedActivity={activityType} 
            onSelectActivity={handleSelectActivity}
          />
          <div className="mt-6 bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/30">
            <PromptInput
              prompt={prompt}
              setPrompt={setPrompt}
              onGenerate={handleGenerate}
              onSuggest={handleSuggest}
              isLoading={isLoading}
              isSuggesting={isSuggesting}
              activityType={activityType}
            />
            <div className="mt-6 min-h-[400px] bg-white/50 backdrop-blur-sm rounded-xl p-4 flex justify-center items-center border border-white/20 shadow-inner">
             {generatedContent && !isLoading && !isSuggesting ? (
                <div key={contentId} className="w-full h-full flex justify-center items-center animate-fade-in">
                    {renderContent()}
                </div>
             ) : (
                renderContent()
             )}
            </div>
          </div>
        </main>
      </div>
       <footer className="text-center py-6 mt-8 text-sm text-indigo-100 font-medium">
        <p>Cria e diverte-te com Ai</p>
      </footer>
    </div>
  );
}

export default App;
