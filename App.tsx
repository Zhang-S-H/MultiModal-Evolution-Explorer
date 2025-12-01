import React, { useState } from 'react';
import Layout from './components/Layout';
import ConceptView from './components/ConceptView';
import ModelsView from './components/ModelsView';
import ChatTutor from './components/ChatTutor';
import { ViewState } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('concept');

  return (
    <Layout currentView={currentView} setCurrentView={setCurrentView}>
      <div className="animate-fade-in-up">
        {currentView === 'concept' && <ConceptView />}
        {currentView === 'models' && <ModelsView />}
        {currentView === 'tutor' && <ChatTutor />}
      </div>
    </Layout>
  );
};

export default App;