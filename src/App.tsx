import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ActiveTab, Header } from './components/Header';
import { Hero } from './components/Hero';
import { MarinaJourney } from './components/MarinaJourney';
import { VerifyQuotaSection } from './components/VerifyQuotaSection';
import { Footer } from './components/Footer';

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('journey');
  const [insideMode, setInsideMode] = useState<boolean>(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-ink">
        <Header
          activeTab={activeTab}
          onTabChange={setActiveTab}
          insideMode={insideMode}
          onToggleInsideMode={() => setInsideMode((v) => !v)}
        />

        <main className="flex-1">
          <Hero onSelectTab={setActiveTab} />

          {activeTab === 'journey' ? (
            <MarinaJourney
              insideMode={insideMode}
              onGoToVerify={() => setActiveTab('verify')}
            />
          ) : (
            <VerifyQuotaSection insideMode={insideMode} />
          )}
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
