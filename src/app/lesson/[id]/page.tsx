'use client';

import { notFound } from 'next/navigation';
import { use, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import NavBar from '@/components/NavBar';
import StepViewer from '@/components/StepViewer';
import lessonsData from '@/data/lessons.json';
import { Lesson } from '@/types/lesson';

const lessons = lessonsData as Lesson[];

interface Props {
  params: Promise<{ id: string }>;
}

export default function LessonPage({ params }: Props) {
  const { id } = use(params);
  const lesson = lessons.find(l => l.id === id);

  if (!lesson) {
    notFound();
  }

  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useState(false);

  const handlePrev = () => {
    if (currentStep > 0) setCurrentStep(s => s - 1);
  };

  const handleNext = () => {
    if (currentStep < lesson.steps.length - 1) {
      setCurrentStep(s => s + 1);
    } else {
      setCompleted(true);
    }
  };

  if (completed) {
    return (
      <>
        <NavBar />
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'var(--bg)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          paddingLeft: 'var(--w-padding)',
          paddingRight: 'var(--w-padding)',
          zIndex: 50,
        }}>
          <div style={{
            fontFamily: 'var(--font-m)',
            fontSize: '10px',
            color: 'var(--accent)',
            letterSpacing: '0.20em',
            textTransform: 'uppercase',
            marginBottom: 'var(--s4)',
          }}>
            Complete
          </div>
          <h2 style={{
            fontFamily: 'var(--font-d)',
            fontWeight: 800,
            fontSize: 'clamp(32px, 5vw, 60px)',
            letterSpacing: '-0.042em',
            lineHeight: 1.05,
            marginBottom: 'var(--s6)',
          }}>
            You drew a {lesson.title}.
          </h2>
          <p style={{
            fontSize: '18px',
            color: 'var(--text-2)',
            marginBottom: 'var(--s8)',
            maxWidth: '480px',
          }}>
            Great work following the steps. Ready for another one?
          </p>
          <div style={{ display: 'flex', gap: 'var(--s4)' }}>
            <button
              onClick={() => { setCurrentStep(0); setCompleted(false); }}
              style={{
                fontFamily: 'var(--font-m)',
                fontSize: '12px',
                padding: '12px 24px',
                background: 'transparent',
                border: '1px solid var(--border)',
                color: 'var(--text)',
                cursor: 'pointer',
              }}
            >
              Draw again
            </button>
            <Link href="/" style={{
              fontFamily: 'var(--font-m)',
              fontSize: '12px',
              padding: '12px 24px',
              background: 'var(--text)',
              border: '1px solid var(--text)',
              color: 'var(--bg)',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
            }}>
              Back to lessons
            </Link>
          </div>
        </div>
      </>
    );
  }

  const hasReference = Boolean(lesson.referenceUrl);

  return (
    <>
      <NavBar />
      <main style={{
        paddingTop: 'calc(56px + var(--s8))',
        paddingLeft: 'var(--w-padding)',
        paddingRight: 'var(--w-padding)',
        paddingBottom: 'var(--s16)',
        maxWidth: hasReference ? '1240px' : '760px',
        margin: '0 auto',
      }}>

        {/* Header */}
        <div style={{ marginBottom: 'var(--s8)' }}>
          <Link href="/" style={{
            fontFamily: 'var(--font-m)',
            fontSize: '11px',
            color: 'var(--text-3)',
            textDecoration: 'none',
            letterSpacing: '0.08em',
          }}>
            ← All lessons
          </Link>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--s4)', marginTop: 'var(--s3)' }}>
            <h1 style={{
              fontFamily: 'var(--font-d)',
              fontWeight: 800,
              fontSize: 'clamp(24px, 3vw, 40px)',
              letterSpacing: '-0.03em',
            }}>
              {lesson.title}
            </h1>
            <span style={{
              fontFamily: 'var(--font-m)',
              fontSize: '10px',
              color: 'var(--accent)',
              border: '1px solid var(--accent-muted)',
              padding: '2px 8px',
              letterSpacing: '0.08em',
            }}>
              {lesson.difficulty}
            </span>
          </div>
          <p style={{
            fontFamily: 'var(--font-m)',
            fontSize: '11px',
            color: 'var(--text-3)',
            marginTop: 'var(--s2)',
            letterSpacing: '0.05em',
          }}>
            Follow each step on paper with a pen or pencil.
          </p>
        </div>

        {/* Body — two columns when reference exists, single column otherwise */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: hasReference ? '1fr 340px' : '1fr',
          gap: 'var(--s12)',
          alignItems: 'start',
        }}>

          {/* Left: step guide */}
          <div>
            <StepViewer
              lesson={lesson}
              currentStep={currentStep}
              onPrev={handlePrev}
              onNext={handleNext}
            />
          </div>

          {/* Right: sticky reference photo */}
          {hasReference && (
            <div style={{
              position: 'sticky',
              top: 'calc(56px + var(--s6))',
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--s2)',
            }}>
              <span style={{
                fontFamily: 'var(--font-m)',
                fontSize: '9px',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--text-3)',
              }}>
                Reference
              </span>
              <div style={{
                border: '1px solid var(--border)',
                overflow: 'hidden',
              }}>
                <Image
                  src={lesson.referenceUrl!}
                  alt={`Reference for ${lesson.title}`}
                  width={340}
                  height={420}
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                  unoptimized
                />
              </div>
              <p style={{
                fontFamily: 'var(--font-m)',
                fontSize: '10px',
                color: 'var(--text-3)',
                lineHeight: 1.5,
                letterSpacing: '0.02em',
              }}>
                Keep this in view as you draw each step.
              </p>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
