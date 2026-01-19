export type VignetteId = string;

export type OptionId = '1' | '2';

export interface VignetteOption {
  id: OptionId;
  label: string;
  text: string;
}

export interface Vignette {
  id: VignetteId;
  title: string;
  test: string;
  situation: string;
  question: string;
  options: [VignetteOption, VignetteOption];
  variableIsolee: string;
}

export interface VignetteResponse {
  vignetteId: VignetteId;
  optionId: OptionId;
}

export type ResponseMap = Partial<Record<VignetteId, OptionId>>;
