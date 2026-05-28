export interface LessonStep {
  stepNumber: number;
  imageUrl: string;
  focus: string;
  tip: string;
}

export interface Lesson {
  id: string;
  title: string;
  category: 'Animal' | 'Object' | 'Nature' | 'Character';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  stepCount: number;
  thumbnailUrl: string;
  referenceUrl?: string;
  steps: LessonStep[];
}
