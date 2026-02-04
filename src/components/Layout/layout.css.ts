import { style } from '@vanilla-extract/css';
import { vars } from '../../styles/theme.css';

// App container with theme-aware background
export const appContainer = style({
  minHeight: '100vh',
  background: vars.colors.background,
  color: vars.colors.text,
  transition: 'background-color 0.3s ease, color 0.3s ease',
});

export const header = style({
  background: vars.colors.backgroundSecondary,
  borderBottom: `1px solid ${vars.colors.border}`,
  padding: `${vars.space.lg} ${vars.space.xl}`,
  transition: 'background-color 0.3s ease, border-color 0.3s ease',
});

export const headerContent = style({
  maxWidth: '1200px',
  margin: '0 auto',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
});

export const logo = style({
  fontSize: vars.fontSize['2xl'],
  fontWeight: vars.fontWeight.bold,
  color: vars.colors.text,
  display: 'flex',
  alignItems: 'center',
  gap: vars.space.sm,
});

export const logoIcon = style({
  width: '32px',
  height: '32px',
  background: `linear-gradient(135deg, ${vars.colors.primary500} 0%, ${vars.colors.accent500} 100%)`,
  borderRadius: vars.borderRadius.md,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#ffffff',
  fontSize: vars.fontSize.lg,
  fontWeight: vars.fontWeight.bold,
});

export const nav = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space.md,
});

export const navLink = style({
  color: vars.colors.textMuted,
  fontSize: vars.fontSize.sm,
  textDecoration: 'none',
  padding: `${vars.space.xs} ${vars.space.sm}`,
  borderRadius: vars.borderRadius.sm,
  transition: vars.transition.fast,
  ':hover': {
    color: vars.colors.text,
    background: vars.colors.surfaceHover,
  },
});

export const main = style({
  minHeight: 'calc(100vh - 200px)',
  padding: `${vars.space['2xl']} ${vars.space.lg}`,
});

// Page title styles
export const pageTitle = style({
  fontSize: vars.fontSize['4xl'],
  fontWeight: vars.fontWeight.bold,
  color: vars.colors.text,
  marginBottom: vars.space.md,
});

export const gradientText = style({
  backgroundImage: `linear-gradient(135deg, ${vars.colors.primary500} 0%, ${vars.colors.accent500} 100%)`,
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
});

export const pageSubtitle = style({
  color: vars.colors.textMuted,
  maxWidth: '42rem',
  margin: '0 auto',
  lineHeight: 1.6,
});

// Features grid
export const featuresGrid = style({
  maxWidth: '72rem',
  margin: '0 auto',
  display: 'grid',
  gap: vars.space.xl,
  '@media': {
    '(min-width: 768px)': {
      gridTemplateColumns: 'repeat(2, 1fr)',
    },
  },
});

export const featureBadge = style({
  display: 'inline-block',
  padding: `${vars.space.xs} ${vars.space.md}`,
  fontSize: vars.fontSize.xs,
  fontWeight: vars.fontWeight.semibold,
  color: vars.colors.primary600,
  background: vars.colors.primary50,
  borderRadius: vars.borderRadius.full,
});

export const featureBadgeAccent = style({
  display: 'inline-block',
  padding: `${vars.space.xs} ${vars.space.md}`,
  fontSize: vars.fontSize.xs,
  fontWeight: vars.fontWeight.semibold,
  color: vars.colors.accent600,
  background: vars.colors.accent100,
  borderRadius: vars.borderRadius.full,
});

// Concepts section
export const conceptsSection = style({
  maxWidth: '56rem',
  margin: `${vars.space['3xl']} auto 0`,
});

export const conceptsTitle = style({
  fontSize: vars.fontSize['2xl'],
  fontWeight: vars.fontWeight.bold,
  color: vars.colors.text,
  marginBottom: vars.space.lg,
  textAlign: 'center',
});

export const conceptsGrid = style({
  display: 'grid',
  gap: vars.space.md,
  '@media': {
    '(min-width: 640px)': {
      gridTemplateColumns: 'repeat(2, 1fr)',
    },
    '(min-width: 1024px)': {
      gridTemplateColumns: 'repeat(4, 1fr)',
    },
  },
});

export const conceptCardPrimary = style({
  padding: vars.space.md,
  borderRadius: vars.borderRadius.lg,
  border: `2px solid ${vars.colors.primary100}`,
  background: vars.colors.primary50,
  transition: vars.transition.fast,
});

export const conceptCardAccent = style({
  padding: vars.space.md,
  borderRadius: vars.borderRadius.lg,
  border: `2px solid ${vars.colors.accent100}`,
  background: vars.colors.accent100,
  transition: vars.transition.fast,
});

export const conceptCardTitle = style({
  fontWeight: vars.fontWeight.semibold,
  color: vars.colors.text,
  marginBottom: vars.space.xs,
});

export const conceptCardDescription = style({
  fontSize: vars.fontSize.sm,
  color: vars.colors.textSecondary,
});

// Footer
export const footer = style({
  background: vars.colors.backgroundSecondary,
  borderTop: `1px solid ${vars.colors.border}`,
  padding: `${vars.space.lg} ${vars.space.xl}`,
  textAlign: 'center',
  color: vars.colors.textMuted,
  fontSize: vars.fontSize.sm,
  transition: 'background-color 0.3s ease, border-color 0.3s ease',
});

export const footerLink = style({
  color: vars.colors.primary500,
  textDecoration: 'none',
  ':hover': {
    textDecoration: 'underline',
  },
});
