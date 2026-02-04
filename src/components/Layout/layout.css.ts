import { style } from '@vanilla-extract/css';
import { vars } from '../../styles/theme.css';

export const header = style({
  background: `linear-gradient(135deg, ${vars.colors.gray900} 0%, ${vars.colors.gray800} 100%)`,
  padding: `${vars.space.lg} ${vars.space.xl}`,
  boxShadow: vars.shadow.lg,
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
  color: vars.colors.white,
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
  color: vars.colors.white,
  fontSize: vars.fontSize.lg,
  fontWeight: vars.fontWeight.bold,
});

export const nav = style({
  display: 'flex',
  gap: vars.space.md,
});

export const navLink = style({
  color: vars.colors.gray300,
  fontSize: vars.fontSize.sm,
  textDecoration: 'none',
  padding: `${vars.space.xs} ${vars.space.sm}`,
  borderRadius: vars.borderRadius.sm,
  transition: vars.transition.fast,
  ':hover': {
    color: vars.colors.white,
    background: 'rgba(255, 255, 255, 0.1)',
  },
});

export const main = style({
  minHeight: 'calc(100vh - 200px)',
  padding: `${vars.space['2xl']} ${vars.space.lg}`,
});

export const footer = style({
  background: vars.colors.gray100,
  padding: `${vars.space.lg} ${vars.space.xl}`,
  textAlign: 'center',
  color: vars.colors.gray500,
  fontSize: vars.fontSize.sm,
});

export const footerLink = style({
  color: vars.colors.primary600,
  textDecoration: 'none',
  ':hover': {
    textDecoration: 'underline',
  },
});
