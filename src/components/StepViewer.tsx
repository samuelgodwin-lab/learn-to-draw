import Image from 'next/image';
import { Lesson } from '@/types/lesson';

interface Props {
  lesson: Lesson;
  currentStep: number;
  onPrev: () => void;
  onNext: () => void;
}

export default function StepViewer({ lesson, currentStep, onPrev, onNext }: Props) {
  const step = lesson.steps[currentStep];
  const isFirst = currentStep === 0;
  const isLast = currentStep === lesson.steps.length - 1;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s4)' }}>
      <div style={{
        fontFamily: 'var(--font-m)',
        fontSize: '10px',
        color: 'var(--accent)',
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
      }}>
        STEP {String(step.stepNumber).padStart(2, '0')} / {String(lesson.stepCount).padStart(2, '0')}
      </div>

      <div style={{
        position: 'relative',
        aspectRatio: '1/1',
        background: 'white',
        border: '1px solid var(--border)',
      }}>
        <Image
          src={step.imageUrl}
          alt={`Step ${step.stepNumber}`}
          fill
          style={{ objectFit: 'contain' }}
          unoptimized
        />
      </div>

      <p style={{
        fontSize: '14px',
        color: 'var(--text-2)',
        paddingTop: 'var(--s4)',
        lineHeight: 1.6,
      }}>
        {step.tip}
      </p>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 'var(--s2)',
      }}>
        <button
          onClick={onPrev}
          disabled={isFirst}
          style={{
            fontFamily: 'var(--font-m)',
            fontSize: '12px',
            padding: '10px 20px',
            background: 'transparent',
            border: '1px solid var(--border)',
            color: isFirst ? 'var(--text-3)' : 'var(--text)',
            cursor: isFirst ? 'default' : 'pointer',
            opacity: isFirst ? 0.4 : 1,
            transition: 'border-color 150ms var(--ease-out)',
          }}
        >
          ← Prev
        </button>
        <button
          onClick={onNext}
          style={{
            fontFamily: 'var(--font-m)',
            fontSize: '12px',
            padding: '10px 24px',
            background: 'var(--text)',
            border: '1px solid var(--text)',
            color: 'var(--bg)',
            cursor: 'pointer',
            transition: 'background 150ms var(--ease-out)',
          }}
        >
          {isLast ? 'Complete →' : 'Next →'}
        </button>
      </div>
    </div>
  );
}
