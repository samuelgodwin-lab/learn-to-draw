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
  const hasReference = Boolean(lesson.referenceUrl);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s6)' }}>

      {/* Step counter + focus label + progress dots */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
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
              fontSize: '22px',
              fontWeight: 700,
              color: 'var(--text)',
              lineHeight: 1.1,
            }}>
              {step.focus}
            </span>
          )}
        </div>
        <div style={{ display: 'flex', gap: 'var(--s1)', alignItems: 'center' }}>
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

      {/* Image area — side by side if reference exists, single column otherwise */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: hasReference ? '1fr 1fr' : '1fr',
        gap: 'var(--s4)',
        alignItems: 'start',
      }}>
        {/* Step guide SVG */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s2)' }}>
          <span style={{
            fontFamily: 'var(--font-m)',
            fontSize: '9px',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--text-3)',
          }}>
            Draw this
          </span>
          <div style={{
            position: 'relative',
            width: '100%',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
          }}>
            <Image
              src={step.imageUrl}
              alt={`Step ${step.stepNumber} of ${lesson.title}`}
              width={600}
              height={600}
              style={{ width: '100%', height: 'auto', display: 'block' }}
              unoptimized
              priority={currentStep === 0}
            />
          </div>
        </div>

        {/* Reference photo */}
        {hasReference && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s2)' }}>
            <span style={{
              fontFamily: 'var(--font-m)',
              fontSize: '9px',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--text-3)',
            }}>
              Reference
            </span>
            <div style={{
              position: 'relative',
              width: '100%',
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              overflow: 'hidden',
            }}>
              <Image
                src={lesson.referenceUrl!}
                alt={`Reference photo for ${lesson.title}`}
                width={600}
                height={600}
                style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover' }}
                unoptimized
              />
            </div>
          </div>
        )}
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
