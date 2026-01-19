import { useEffect } from 'react';
import { useQuestionnaireStore } from '@/store/questionnaireStore';
import { CosmicContainer } from '@/components/layout/CosmicContainer';
import { VignetteFlow } from '@/features/vignettes/VignetteFlow';
import { VignetteEditorPanel } from '@/features/vignettes/VignetteEditorPanel';
import { ResultsView } from '@/features/results/ResultsView';
import { Button } from '@/components/ui/Button';
import { GlitchText } from '@/components/ui/GlitchText';
import styles from './App.module.css';

const IntroScreen = () => {
  const setScreen = useQuestionnaireStore(state => state.setScreen);
  const getActiveVignettes = useQuestionnaireStore(state => state.getActiveVignettes);
  const enterEditorMode = useQuestionnaireStore(state => state.enterEditorMode);

  const vignettes = getActiveVignettes();
  const hasVignettes = vignettes.length > 0;

  return (
    <div className={styles.intro}>
      <div className={styles.introContent}>
        <h1 className={styles.introTitle}>
          <GlitchText intensity="high" continuous>
            QUESTIONNAIRE PHILOSOPHIQUE
          </GlitchText>
        </h1>
        <p className={styles.introSubtitle}>
          Cartographie de vos croyances philosophiques
        </p>
        <p className={styles.introDescription}>
          {hasVignettes
            ? `Répondez à ${vignettes.length} vignette${vignettes.length > 1 ? 's' : ''} narrative${vignettes.length > 1 ? 's' : ''} pour découvrir vos positions philosophiques et identifier d'éventuelles incohérences logiques dans votre pensée.`
            : "Créez vos propres vignettes narratives pour explorer vos positions philosophiques et identifier d'éventuelles incohérences logiques dans votre pensée."}
        </p>
        {hasVignettes && (
          <div className={styles.introWarning}>
            <p>⚠️ Aucune réponse n'est "correcte" ou "incorrecte"</p>
            <p>Ce questionnaire vise à révéler la structure de vos intuitions morales</p>
          </div>
        )}
        {hasVignettes ? (
          <Button variant="primary" onClick={() => setScreen('vignettes')}>
            Commencer →
          </Button>
        ) : (
          <Button variant="primary" onClick={enterEditorMode}>
            Créer des Vignettes
          </Button>
        )}
      </div>
    </div>
  );
};

function App() {
  const currentScreen = useQuestionnaireStore(state => state.currentScreen);
  const enterEditorMode = useQuestionnaireStore(state => state.enterEditorMode);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Check for Ctrl+Shift+E (case insensitive)
      if (e.ctrlKey && e.shiftKey && (e.key === 'E' || e.key === 'e')) {
        e.preventDefault();
        const store = useQuestionnaireStore.getState();
        if (store.editorMode) {
          store.exitEditorMode();
        } else {
          store.enterEditorMode();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <CosmicContainer maxWidth={currentScreen === 'results' ? 'wide' : 'desktop'}>
        <div className={styles.app}>
          {currentScreen === 'intro' && <IntroScreen />}
          {currentScreen === 'vignettes' && <VignetteFlow />}
          {currentScreen === 'results' && <ResultsView />}
        </div>
      </CosmicContainer>
      <VignetteEditorPanel />
      <button
        className={styles.editorToggle}
        onClick={enterEditorMode}
        title="Ouvrir le mode éditeur (Ctrl+Shift+E)"
      >
        ⚙️
      </button>
    </>
  );
}

export default App;
