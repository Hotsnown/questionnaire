import { useState } from 'react';
import { useQuestionnaireStore } from '@/store/questionnaireStore';
import { VignetteId, OptionId } from '@/types/vignette';
import { PositionId } from '@/types/philosophical';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { MappingCard } from './MappingCard';
import { MappingEditor } from './MappingEditor';
import { downloadMappingsJSON } from '@/utils/mappingPersistence';
import { importMappingsFromJSON } from '@/utils/mappingPersistence';
import styles from './MappingEditorView.module.css';

export const MappingEditorView = () => {
  const {
    getActiveVignettes,
    getActiveMappings,
    saveMapping,
    deleteMapping,
    resetMappings,
  } = useQuestionnaireStore();

  const [editingVignetteId, setEditingVignetteId] = useState<VignetteId | null>(null);
  const [importError, setImportError] = useState<string | null>(null);

  const vignettes = getActiveVignettes();
  const mappings = getActiveMappings();

  const editingVignette = editingVignetteId
    ? vignettes.find(v => v.id === editingVignetteId)
    : null;

  const handleEdit = (vignetteId: VignetteId) => {
    setEditingVignetteId(vignetteId);
  };

  const handleSave = (option1: PositionId[], option2: PositionId[]) => {
    if (!editingVignette) return;

    saveMapping(editingVignette.id, editingVignette.options[0].id, option1);
    saveMapping(editingVignette.id, editingVignette.options[1].id, option2);
    setEditingVignetteId(null);
  };

  const handleCancel = () => {
    setEditingVignetteId(null);
  };

  const handleDelete = (vignetteId: VignetteId) => {
    const vignette = vignettes.find(v => v.id === vignetteId);
    if (!vignette) return;

    if (confirm(`Êtes-vous sûr de vouloir supprimer tous les mappings de la vignette "${vignette.title}" ?`)) {
      // Delete mappings for all options of this vignette
      vignette.options.forEach(option => {
        deleteMapping(vignetteId, option.id);
      });
    }
  };

  const handleExport = () => {
    downloadMappingsJSON(mappings, 'questionnaire-mappings.json');
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = e.target?.result as string;
        const imported = importMappingsFromJSON(json);

        if (!imported) {
          setImportError('Format JSON invalide');
          return;
        }

        // Save all imported mappings
        Object.entries(imported).forEach(([key, positions]) => {
          const [vignetteId, optionId] = key.split('-');
          saveMapping(vignetteId as VignetteId, optionId as OptionId, positions);
        });

        setImportError(null);
      } catch (error) {
        setImportError('Erreur lors de l\'import: ' + (error as Error).message);
      }
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    if (confirm('Êtes-vous sûr de vouloir réinitialiser tous les mappings aux valeurs par défaut ?')) {
      resetMappings();
      setEditingVignetteId(null);
    }
  };

  if (editingVignette) {
    const option1Key = `${editingVignette.id}-${editingVignette.options[0].id}`;
    const option2Key = `${editingVignette.id}-${editingVignette.options[1].id}`;
    const option1Positions = mappings[option1Key] || [];
    const option2Positions = mappings[option2Key] || [];

    return (
      <MappingEditor
        vignette={editingVignette}
        option1Positions={option1Positions}
        option2Positions={option2Positions}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    );
  }

  return (
    <div className={styles.container}>
      <Card variant="highlight">
        <div className={styles.info}>
          <h3 className={styles.infoTitle}>Éditeur de Mappings</h3>
          <p className={styles.infoText}>
            Configurez les mappings entre les options de vignettes et les positions philosophiques.
            Chaque option peut mapper vers 0 à 6 positions.
          </p>
        </div>
      </Card>

      <div className={styles.actions}>
        <Button variant="secondary" onClick={handleExport}>
          📥 Exporter (JSON)
        </Button>
        <label className={styles.importLabel}>
          <span className={styles.importButton}>
            📤 Importer (JSON)
          </span>
          <input
            type="file"
            accept=".json"
            onChange={handleImport}
            className={styles.fileInput}
          />
        </label>
        <Button variant="ghost" onClick={handleReset}>
          ⟲ Réinitialiser
        </Button>
      </div>

      {importError && (
        <div className={styles.error}>
          ⚠️ {importError}
        </div>
      )}

      <div className={styles.mappings}>
        <h3 className={styles.sectionTitle}>Mappings par Vignette</h3>
        {vignettes.map((vignette) => {
          const option1Key = `${vignette.id}-${vignette.options[0].id}`;
          const option2Key = `${vignette.id}-${vignette.options[1].id}`;
          const option1Positions = mappings[option1Key] || [];
          const option2Positions = mappings[option2Key] || [];

          return (
            <MappingCard
              key={vignette.id}
              vignette={vignette}
              option1Positions={option1Positions}
              option2Positions={option2Positions}
              onEdit={() => handleEdit(vignette.id)}
              onDelete={() => handleDelete(vignette.id)}
            />
          );
        })}
      </div>
    </div>
  );
};
