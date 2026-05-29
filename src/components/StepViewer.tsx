'use client';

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
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s6)' }}>

      {/* Step counter + focus label + progress dots */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--s4)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s1)' }}>
          <span style={{
            fontFamily: 'var(--font-m)',
            fontSize: '10px',
            color: 'var(--accent)',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
          }}>
            Step {String(step.stepNumber).padStart(2, '0')} / {String(lesson.stepCount).padStart(2, '0')}
          </span>
          {step.focus && (
            <span style={{
              fontFamily: 'var(--font-d)',
              fontSize: 'clamp(20px, 2.5vw, 28px)',
              fontWeight: 700,
              color: 'var(--text)',
              lineHeight: 1.1,
            }}>
              {step.focus}
            </span>
          )}
        </div>
        <div style={{ display: 'flex', gap: 'var(--s1)', alignItems: 'center', paddingTop: '4px', flexShrink: 0 }}>
          {lesson.steps.map((_, i) => (
            <div key={i} style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: i === currentStep ? 'var(--accent)' : i < currentStep ? 'var(--accent-muted)' : 'var(--border)',
              transition: 'background 200ms var(--ease-out)',
            }} />
          ))}
        </div>
      </div>

      {/* Step image */}
      <div style={{
        width: '100%',
        background: 'var(--surface)',
        border: '1px solid var(--border)',
      }}>
        <Image
          src={step.imageUrl}
          alt={`Step ${step.stepNumber}: ${step.focus || lesson.title}`}
          width={600}
          height={600}
          style={{ width: '100%', height: 'auto', display: 'block' }}
          unoptimized
          priority={currentStep === 0}
        />
      </div>

      {/* Tip */}
      <div style={{
        padding: 'var(--s4) var(--s6)',
        borderLeft: '2px solid var(--accent)',
        background: 'var(--accent-soft)',
      }}>
        <p style={{
          fontSize: '15px',
          color: 'var(--text-2)',
          lineHeight: 1.7,
          fontFamily: 'var(--font-d)',
        }}>
          {step.tip}
        </p>
      </div>

      {/* Navigation */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 'var(--s2)',
      }}>
        <button
          onClick={onPrev}
          disabled={isFirst}
          style={{
            fontFamily: 'var(--font-m)',
            fontSize: '12px',
            padding: '12px 24px',
            background: 'transparent',
            border: '1px solid var(--border)',
            color: isFirst ? 'var(--text-3)' : 'var(--text)',
            cursor: isFirst ? 'default' : 'pointer',
            opacity: isFirst ? 0.35 : 1,
            transition: 'border-color 150ms var(--ease-out), opacity 150ms var(--ease-out)',
          }}
        >
          ← Prev
        </button>
        <button
          onClick={onNext}
          style={{
            fontFamily: 'var(--font-m)',
            fontSize: '12px',
            padding: '12px 28px',
            background: 'var(--text)',
            border: '1px solid var(--text)',
            color: 'var(--bg)',
            cursor: 'pointer',
          }}
        >
          {isLast ? 'Complete →' : 'Next step →'}
        </button>
      </div>
    </div>
  );
}
