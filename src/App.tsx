import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ActiveTab, Header } from './components/Header';
import { Hero } from './components/Hero';
import { MarinaJourney } from './components/MarinaJourney';
import { VerifyQuotaSection } from './components/VerifyQuotaSection';
import { Footer } from './components/Footer';

function getInitialTab(): ActiveTab {
  if (typeof window !== 'undefined' && window.location.pathname === '/verifique') {
    return 'verify';
  }
  return 'learn';
}

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>(getInitialTab);
  const [insideMode, setInsideMode] = useState<boolean>(false);

  function handleSelectTab(nextTab: ActiveTab) {
    setActiveTab(nextTab);
    if (nextTab === 'learn') {
      setInsideMode(false);
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#F4F2ED] text-ink">
        <Header
          activeTab={activeTab}
          onTabChange={handleSelectTab}
          insideMode={insideMode}
          onToggleInsideMode={() => setInsideMode((v) => !v)}
        />

        <main id="conteudo-principal" className="flex-1">
          {activeTab === 'learn' && <Hero onSelectTab={handleSelectTab} />}

          {activeTab === 'journey' && (
            <MarinaJourney
              insideMode={insideMode}
              onGoToVerify={() => handleSelectTab('verify')}
            />
          )}

          {activeTab === 'verify' && <VerifyQuotaSection insideMode={insideMode} />}
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
