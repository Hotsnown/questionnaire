import { useEffect } from 'react';
import { useQuestionnaireStore } from '@/store/questionnaireStore';
import { PhilosophicalGraph } from '../graph/PhilosophicalGraph';
import { ConflictExplanation } from './ConflictExplanation';
import { SEPLinks } from './SEPLinks';
import { Button } from '@/components/ui/Button';
import { GlitchText } from '@/components/ui/GlitchText';
import { buildGraphFromResponses } from '@/utils/graphBuilder';
import { analyzeConflicts } from '@/utils/conflictAnalyzer';
import { mapResponseToPositions } from '@/data/philosophicalMapping';
import styles from './ResultsView.module.css';

export const ResultsView = () => {
  const {
    responses,
    graphData,
    detectedConflicts,
    selectedPositions,
    buildGraph,
    detectConflicts,
    reset,
  } = useQuestionnaireStore();

  useEffect(() => {
    const positions: string[] = [];

    Object.entries(responses).forEach(([vignetteId, optionId]) => {
      if (optionId) {
        const mapped = mapResponseToPositions(vignetteId as any, optionId);
        positions.push(...mapped);
      }
    });

    const uniquePositions = Array.from(new Set(positions));

    if (uniquePositions.length > 0) {
      const graph = buildGraphFromResponses(responses);
      buildGraph(uniquePositions as any);

      const conflicts = analyzeConflicts(uniquePositions as any);
      detectConflicts(uniquePositions as any);

      useQuestionnaireStore.setState({
        graphData: graph,
        detectedConflicts: conflicts,
        selectedPositions: uniquePositions as any,
      });
    }
  }, [responses, buildGraph, detectConflicts]);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>
          <GlitchText intensity="medium">Votre Carte Philosophique</GlitchText>
        </h1>
        <Button variant="ghost" onClick={reset}>
          Recommencer
        </Button>
      </div>

      <div className={styles.content}>
        <div className={styles.graph}>
          <PhilosophicalGraph graphData={graphData} />
        </div>

        <div className={styles.details}>
          <ConflictExplanation conflicts={detectedConflicts} />
          <SEPLinks positions={selectedPositions} />
        </div>
      </div>
    </div>
  );
};
