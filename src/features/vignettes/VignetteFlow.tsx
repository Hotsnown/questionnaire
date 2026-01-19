import { useQuestionnaireStore } from '@/store/questionnaireStore';
import { VignetteCard } from './VignetteCard';
import { Button } from '@/components/ui/Button';
import { ProgressIndicator } from '@/components/ui/ProgressIndicator';
import { Card } from '@/components/ui/Card';
import { OptionId, VignetteId } from '@/types/vignette';
import styles from './VignetteFlow.module.css';

export const VignetteFlow = () => {
  const {
    currentVignetteId,
    responses,
    setResponse,
    nextVignette,
    previousVignette,
    getActiveVignettes,
    enterEditorMode,
  } = useQuestionnaireStore();

  const vignettes = getActiveVignettes();

  // Handle case when there are no vignettes
  if (vignettes.length === 0) {
    return (
      <div className={styles.container}>
        <Card variant="highlight">
          <div className={styles.emptyState}>
            <h2 className={styles.emptyTitle}>Aucune vignette disponible</h2>
            <p className={styles.emptyText}>
              Vous devez d'abord créer des vignettes en mode éditeur.
            </p>
            <Button variant="primary" onClick={enterEditorMode}>
              Ouvrir le Mode Éditeur
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const currentVignette = vignettes.find(v => v.id === currentVignetteId);
  const currentIndex = vignettes.findIndex(v => v.id === currentVignetteId);
  const selectedOption = responses[currentVignetteId];
  const canGoNext = selectedOption !== undefined;

  if (!currentVignette) {
    return <div>Vignette introuvable</div>;
  }

  const handleSelectOption = (optionId: OptionId) => {
    setResponse(currentVignetteId as VignetteId, optionId);
  };

  return (
    <div className={styles.container}>
      <div className={styles.progress}>
        <ProgressIndicator
          current={currentIndex + 1}
          total={vignettes.length}
        />
      </div>

      <div className={styles.vignette}>
        <VignetteCard
          vignette={currentVignette}
          selectedOption={selectedOption}
          onSelectOption={handleSelectOption}
        />
      </div>

      <div className={styles.navigation}>
        {currentIndex > 0 && (
          <Button variant="secondary" onClick={previousVignette}>
            ← Précédent
          </Button>
        )}
        <Button
          variant="primary"
          onClick={nextVignette}
          disabled={!canGoNext}
        >
          {currentIndex === vignettes.length - 1 ? 'Voir les Résultats' : 'Suivant →'}
        </Button>
      </div>
    </div>
  );
};
