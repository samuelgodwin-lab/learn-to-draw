'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Lesson } from '@/types/lesson';

interface Props {
  lesson: Lesson;
}

export default function LessonCard({ lesson }: Props) {
  return (
    <Link href={`/lesson/${lesson.id}`} style={{ display: 'block', textDecoration: 'none' }}>
      <article style={{
        border: '1px solid var(--border)',
        overflow: 'hidden',
        transition: 'border-color 200ms var(--ease-out), box-shadow 200ms var(--ease-out), transform 200ms var(--ease-out)',
        cursor: 'pointer',
      }}
        onMouseEnter={e => {
          const el = e.currentTarget as HTMLElement;
          el.style.borderColor = 'var(--accent)';
          el.style.boxShadow = '3px 3px 0 0 var(--accent)';
          el.style.transform = 'translate(-1.5px, -1.5px)';
        }}
        onMouseLeave={e => {
          const el = e.currentTarget as HTMLElement;
          el.style.borderColor = 'var(--border)';
          el.style.boxShadow = 'none';
          el.style.transform = 'none';
        }}
      >
        <div style={{ position: 'relative', aspectRatio: '4/5', background: 'var(--surface)' }}>
          <Image
            src={lesson.thumbnailUrl}
            alt={lesson.title}
            fill
            style={{ objectFit: 'cover' }}
            unoptimized
          />
        </div>
        <div style={{ padding: 'var(--s4)' }}>
          <div style={{
            fontFamily: 'var(--font-d)',
            fontWeight: 700,
            fontSize: '16px',
            color: 'var(--text)',
            marginBottom: 'var(--s1)',
          }}>
            {lesson.title}
          </div>
          <div style={{
            fontFamily: 'var(--font-m)',
            fontSize: '10px',
            textTransform: 'uppercase',
            color: 'var(--text-3)',
            letterSpacing: '0.08em',
            marginBottom: 'var(--s2)',
          }}>
            {lesson.category}
          </div>
          <span style={{
            display: 'inline-block',
            fontFamily: 'var(--font-m)',
            fontSize: '9px',
            color: 'var(--accent)',
            border: '1px solid var(--accent-muted)',
            padding: '1px 6px',
          }}>
            {lesson.difficulty}
          </span>
        </div>
      </article>
    </Link>
  );
}
