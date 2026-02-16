import { useState } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { MainDashboard } from './components/MainDashboard';
import { AssessmentScreen, AssessmentData } from './components/AssessmentScreen';
import { ResultScreen } from './components/ResultScreen';
import { FairnessScreen } from './components/FairnessScreen';
import { ImpactScreen } from './components/ImpactScreen';

type Screen =
  | 'login'
  | 'dashboard'
  | 'assessment'
  | 'result'
  | 'fairness'
  | 'impact';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [assessmentData, setAssessmentData] = useState<AssessmentData | null>(null);

  const handleLogin = () => {
    setCurrentScreen('dashboard');
  };

  const handleNavigate = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const handleGenerateScore = (data: AssessmentData) => {
    setAssessmentData(data);
    setCurrentScreen('result');
  };

  const handleNewAssessment = () => {
    setAssessmentData(null);
    setCurrentScreen('assessment');
  };

  return (
    <div className="size-full">
      {currentScreen === 'login' && <LoginScreen onLogin={handleLogin} />}
      
      {currentScreen === 'dashboard' && (
        <MainDashboard onNavigate={handleNavigate} />
      )}
      
      {currentScreen === 'assessment' && (
        <AssessmentScreen
          onBack={() => handleNavigate('dashboard')}
          onGenerateScore={handleGenerateScore}
        />
      )}
      
      {currentScreen === 'result' && assessmentData && (
        <ResultScreen
          onBack={() => handleNavigate('dashboard')}
          onNewAssessment={handleNewAssessment}
          assessmentData={assessmentData}
        />
      )}
      
      {currentScreen === 'fairness' && (
        <FairnessScreen onBack={() => handleNavigate('dashboard')} />
      )}
      
      {currentScreen === 'impact' && (
        <ImpactScreen onBack={() => handleNavigate('dashboard')} />
      )}
    </div>
  );
}
