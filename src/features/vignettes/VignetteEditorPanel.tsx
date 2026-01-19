import { useState } from 'react';
import { useQuestionnaireStore } from '@/store/questionnaireStore';
import { VignetteEditor } from './VignetteEditor';
import { MappingEditorView } from '@/features/mappings/MappingEditorView';
import { RelationshipEditorView } from '@/features/relationships/RelationshipEditorView';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { GlitchText } from '@/components/ui/GlitchText';
import { Vignette, VignetteId } from '@/types/vignette';
import { downloadVignettesJSON } from '@/utils/vignettePersistence';
import { downloadUnifiedConfig, importUnifiedConfig } from '@/utils/configPersistence';
import styles from './VignetteEditorPanel.module.css';

export const VignetteEditorPanel = () => {
  const {
    editorMode,
    editorTab,
    editingVignetteId,
    getActiveVignettes,
    getActiveMappings,
    getActiveRelationships,
    setEditorTab,
    setEditingVignette,
    saveVignette,
    deleteVignette,
    saveMapping,
    saveRelationship,
    resetVignettesToDefault,
    exitEditorMode,
  } = useQuestionnaireStore();

  const [importError, setImportError] = useState<string | null>(null);
  const [isCreatingVignette, setIsCreatingVignette] = useState(false);

  const vignettes = getActiveVignettes();

  const handleEdit = (id: VignetteId) => {
    setEditingVignette(id);
  };

  const handleSave = (vignette: Vignette) => {
    saveVignette(vignette);
    setEditingVignette(null);
  };

  const handleCancel = () => {
    setEditingVignette(null);
  };

  const handleDelete = (id: VignetteId) => {
    if (confirm(`Êtes-vous sûr de vouloir supprimer la vignette "${id}" ?`)) {
      deleteVignette(id);
      setEditingVignette(null);
    }
  };

  const handleExport = () => {
    downloadVignettesJSON(vignettes, 'questionnaire-vignettes.json');
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = e.target?.result as string;
        const imported = JSON.parse(json) as Vignette[];

        // Validation basique
        if (!Array.isArray(imported) || imported.length === 0) {
          setImportError('Format JSON invalide');
          return;
        }

        imported.forEach(v => saveVignette(v));
        setImportError(null);
      } catch (error) {
        setImportError('Erreur lors de l\'import: ' + (error as Error).message);
      }
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    if (confirm('Êtes-vous sûr de vouloir réinitialiser toutes les vignettes aux valeurs par défaut ?')) {
      resetVignettesToDefault();
      setEditingVignette(null);
    }
  };

  const handleExportUnified = () => {
    const vignettes = getActiveVignettes();
    const mappings = getActiveMappings();
    const relationships = getActiveRelationships();

    downloadUnifiedConfig(vignettes, mappings, relationships, 'questionnaire-config.json');
  };

  const handleImportUnified = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = e.target?.result as string;
        const result = importUnifiedConfig(json);

        if (!result.valid || !result.config) {
          setImportError(`Import échoué: ${result.errors.join(', ')}`);
          return;
        }

        const config = result.config;

        // Import vignettes
        if (config.vignettes) {
          config.vignettes.forEach(v => saveVignette(v));
        }

        // Import mappings
        if (config.mappings) {
          Object.entries(config.mappings).forEach(([key, positions]) => {
            const [vignetteId, optionId] = key.split('-');
            saveMapping(vignetteId as VignetteId, optionId as any, positions);
          });
        }

        // Import relationships (includes both support and attack/conflicts)
        if (config.relationships) {
          config.relationships.forEach(r => saveRelationship(r));
        }

        setImportError(null);
        alert('Configuration importée avec succès !');
      } catch (error) {
        setImportError('Erreur lors de l\'import: ' + (error as Error).message);
      }
    };
    reader.readAsText(file);
  };

  if (!editorMode) {
    return null;
  }

  const renderTabContent = () => {
    switch (editorTab) {
      case 'vignettes':
        return renderVignettesTab();
      case 'mappings':
        return <MappingEditorView />;
      case 'relationships':
        return <RelationshipEditorView />;
      default:
        return renderVignettesTab();
    }
  };

  const handleCreate = () => {
    setIsCreatingVignette(true);
  };

  const handleCancelCreate = () => {
    setIsCreatingVignette(false);
  };

  const renderVignettesTab = () => {
    // Show editor for creating new vignette
    if (isCreatingVignette) {
      return (
        <VignetteEditor
          onSave={(vignette) => {
            handleSave(vignette);
            setIsCreatingVignette(false);
          }}
          onCancel={handleCancelCreate}
        />
      );
    }

    // Show editor for editing existing vignette
    if (editingVignetteId) {
      const editingVignette = vignettes.find(v => v.id === editingVignetteId);
      if (editingVignette) {
        return (
          <VignetteEditor
            vignette={editingVignette}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        );
      }
    }

    return (
      <div className={styles.content}>
            <Card variant="highlight">
              <div className={styles.info}>
                <h3 className={styles.infoTitle}>Éditeur de Vignettes</h3>
                <p className={styles.infoText}>
                  Modifiez le contenu des vignettes pour personnaliser le questionnaire.
                  Les modifications sont sauvegardées localement et seront utilisées à la place des vignettes par défaut.
                </p>
              </div>
            </Card>

            <div className={styles.actions}>
              <Button variant="primary" onClick={handleCreate}>
                + Nouvelle Vignette
              </Button>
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

            <div className={styles.vignettes}>
              <h3 className={styles.sectionTitle}>Vignettes Disponibles ({vignettes.length})</h3>
              {vignettes.length === 0 ? (
                <Card>
                  <div className={styles.empty}>
                    Aucune vignette disponible. Créez votre première vignette avec le bouton ci-dessus.
                  </div>
                </Card>
              ) : (
                vignettes.map((vignette) => (
                  <Card key={vignette.id} className={styles.vignetteCard}>
                    <div className={styles.vignetteHeader}>
                      <div className={styles.vignetteInfo}>
                        <div className={styles.vignetteId}>{vignette.id}</div>
                        <div className={styles.vignetteTitle}>{vignette.title}</div>
                      </div>
                      <div className={styles.vignetteActions}>
                        <Button variant="primary" onClick={() => handleEdit(vignette.id)}>
                          Éditer
                        </Button>
                        <Button variant="ghost" onClick={() => handleDelete(vignette.id)}>
                          🗑️ Supprimer
                        </Button>
                      </div>
                    </div>
                    <div className={styles.vignetteTest}>{vignette.test}</div>
                  </Card>
                ))
              )}
            </div>
          </div>
    );
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.panel}>
        <div className={styles.header}>
          <h1 className={styles.title}>
            <GlitchText intensity="medium">MODE ÉDITEUR</GlitchText>
          </h1>
          <div className={styles.headerActions}>
            <Button variant="secondary" onClick={handleExportUnified}>
              📦 Export Complet
            </Button>
            <label className={styles.importLabel}>
              <span className={styles.importButton}>
                📦 Import Complet
              </span>
              <input
                type="file"
                accept=".json"
                onChange={handleImportUnified}
                className={styles.fileInput}
              />
            </label>
            <Button variant="ghost" onClick={exitEditorMode}>
              Fermer [Ctrl+Shift+E]
            </Button>
          </div>
        </div>

        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${editorTab === 'vignettes' ? styles.active : ''}`}
            onClick={() => setEditorTab('vignettes')}
          >
            Vignettes
          </button>
          <button
            className={`${styles.tab} ${editorTab === 'mappings' ? styles.active : ''}`}
            onClick={() => setEditorTab('mappings')}
          >
            Mappings
          </button>
          <button
            className={`${styles.tab} ${editorTab === 'relationships' ? styles.active : ''}`}
            onClick={() => setEditorTab('relationships')}
          >
            Relationships
          </button>
        </div>

        {renderTabContent()}
      </div>
    </div>
  );
};
