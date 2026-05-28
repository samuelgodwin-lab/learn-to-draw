import NavBar from '@/components/NavBar';
import LessonCard from '@/components/LessonCard';
import lessonsData from '@/data/lessons.json';
import { Lesson } from '@/types/lesson';

const lessons = lessonsData as Lesson[];

export default function Home() {
  return (
    <>
      <NavBar />
      <main style={{
        paddingTop: 'calc(56px + var(--s24))',
        paddingLeft: 'var(--w-padding)',
        paddingRight: 'var(--w-padding)',
        paddingBottom: 'var(--s24)',
        maxWidth: 'var(--w-max)',
        margin: '0 auto',
      }}>
        <section>
          <div style={{
            fontFamily: 'var(--font-m)',
            fontSize: '10px',
            color: 'var(--accent)',
            letterSpacing: '0.20em',
            textTransform: 'uppercase',
            marginBottom: 'var(--s4)',
          }}>
            ✦ Learn to Draw
          </div>
          <h1 style={{
            fontFamily: 'var(--font-d)',
            fontWeight: 800,
            fontSize: 'clamp(40px, 6vw, 72px)',
            letterSpacing: '-0.042em',
            lineHeight: 1.05,
            marginBottom: 'var(--s6)',
          }}>
            Draw anything,<br />
            <em style={{ fontStyle: 'normal', color: 'var(--accent)' }}>step by step.</em>
          </h1>
          <p style={{
            fontSize: '18px',
            color: 'var(--text-2)',
            maxWidth: '520px',
            lineHeight: 1.6,
          }}>
            Pick a subject, follow the illustrated steps, and draw along on your own canvas. No experience needed.
          </p>
        </section>

        <section style={{ marginTop: 'var(--s12)' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: 'var(--s6)',
          }}>
            {lessons.map(lesson => (
              <LessonCard key={lesson.id} lesson={lesson} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
