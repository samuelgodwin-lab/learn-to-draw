'use client';

export default function NavBar() {
  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      height: '56px',
      background: 'var(--bg)',
      borderBottom: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      paddingLeft: 'var(--w-padding)',
      paddingRight: 'var(--w-padding)',
      zIndex: 100,
    }}>
      <span style={{
        fontFamily: 'var(--font-d)',
        fontWeight: 800,
        fontSize: '18px',
        letterSpacing: '-0.02em',
      }}>
        Learn to Draw<span style={{ color: 'var(--accent)' }}>.</span>
      </span>
    </nav>
  );
}
