import { Vignette } from '@/types/vignette';

export interface ValidationError {
  field: string;
  message: string;
}

export const validateVignette = (vignette: Partial<Vignette>): ValidationError[] => {
  const errors: ValidationError[] = [];

  if (!vignette.id || vignette.id.trim() === '') {
    errors.push({ field: 'id', message: 'L\'ID est requis' });
  }

  if (!vignette.title || vignette.title.trim() === '') {
    errors.push({ field: 'title', message: 'Le titre est requis' });
  }

  if (!vignette.situation || vignette.situation.trim() === '') {
    errors.push({ field: 'situation', message: 'La situation est requise' });
  }

  if (!vignette.question || vignette.question.trim() === '') {
    errors.push({ field: 'question', message: 'La question est requise' });
  }

  if (!vignette.options || vignette.options.length !== 2) {
    errors.push({ field: 'options', message: 'Deux options sont requises' });
  } else {
    vignette.options.forEach((option, index) => {
      if (!option.label || option.label.trim() === '') {
        errors.push({ field: `options.${index}.label`, message: `Le label de l'option ${index + 1} est requis` });
      }
      if (!option.text || option.text.trim() === '') {
        errors.push({ field: `options.${index}.text`, message: `Le texte de l'option ${index + 1} est requis` });
      }
    });
  }

  return errors;
};

export const isVignetteValid = (vignette: Partial<Vignette>): boolean => {
  return validateVignette(vignette).length === 0;
};
