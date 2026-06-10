export type QuestionType =
  | 'single-choice'
  | 'multi-choice'
  | 'scale'
  | 'text'
  | 'email'
  | 'phone'
  | 'transition'
  | 'social-proof'
  | 'loading'
  | 'result';

export interface QuestionOption {
  id: string;
  label: string;
  emoji?: string;
  image?: string;
  value: string | number;
  description?: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  title: string;
  subtitle?: string;
  options?: QuestionOption[];
  required?: boolean;
  trackEvent?: string;
}

export interface FunnelAnswers {
  [questionId: string]: string | string[] | number | null;
}

export interface FunnelState {
  currentStep: number;
  answers: FunnelAnswers;
  startedAt: string | null;
  completedAt: string | null;
}
