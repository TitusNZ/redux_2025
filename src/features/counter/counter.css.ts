import { style, keyframes } from '@vanilla-extract/css';
import { vars } from '../../styles/theme.css';

const pulse = keyframes({
  '0%, 100%': { transform: 'scale(1)' },
  '50%': { transform: 'scale(1.05)' },
});

export const container = style({
  background: `linear-gradient(135deg, ${vars.colors.white} 0%, ${vars.colors.gray50} 100%)`,
  borderRadius: vars.borderRadius.xl,
  padding: vars.space['2xl'],
  boxShadow: vars.shadow.lg,
  maxWidth: '400px',
  margin: '0 auto',
});

export const title = style({
  fontSize: vars.fontSize['2xl'],
  fontWeight: vars.fontWeight.bold,
  color: vars.colors.gray800,
  marginBottom: vars.space.lg,
  textAlign: 'center',
});

export const countDisplay = style({
  fontSize: vars.fontSize['4xl'],
  fontWeight: vars.fontWeight.bold,
  color: vars.colors.primary600,
  textAlign: 'center',
  padding: vars.space.xl,
  background: vars.colors.primary50,
  borderRadius: vars.borderRadius.lg,
  marginBottom: vars.space.lg,
  transition: vars.transition.normal,
  ':hover': {
    animation: `${pulse} 0.5s ease-in-out`,
  },
});

export const buttonGroup = style({
  display: 'flex',
  gap: vars.space.md,
  justifyContent: 'center',
  flexWrap: 'wrap',
});

export const button = style({
  padding: `${vars.space.sm} ${vars.space.lg}`,
  fontSize: vars.fontSize.base,
  fontWeight: vars.fontWeight.medium,
  borderRadius: vars.borderRadius.md,
  border: 'none',
  cursor: 'pointer',
  transition: vars.transition.fast,
  ':hover': {
    transform: 'translateY(-2px)',
  },
  ':active': {
    transform: 'translateY(0)',
  },
});

export const primaryButton = style([button, {
  background: `linear-gradient(135deg, ${vars.colors.primary500} 0%, ${vars.colors.primary600} 100%)`,
  color: vars.colors.white,
  ':hover': {
    boxShadow: vars.shadow.md,
  },
}]);

export const secondaryButton = style([button, {
  background: vars.colors.gray200,
  color: vars.colors.gray700,
  ':hover': {
    background: vars.colors.gray300,
  },
}]);

export const dangerButton = style([button, {
  background: `linear-gradient(135deg, ${vars.colors.error} 0%, #dc2626 100%)`,
  color: vars.colors.white,
  ':hover': {
    boxShadow: vars.shadow.md,
  },
}]);

export const inputGroup = style({
  display: 'flex',
  gap: vars.space.sm,
  justifyContent: 'center',
  marginTop: vars.space.lg,
});

export const input = style({
  width: '80px',
  padding: vars.space.sm,
  fontSize: vars.fontSize.base,
  borderRadius: vars.borderRadius.md,
  border: `2px solid ${vars.colors.gray200}`,
  textAlign: 'center',
  transition: vars.transition.fast,
  ':focus': {
    outline: 'none',
    borderColor: vars.colors.primary500,
  },
});

export const historySection = style({
  marginTop: vars.space.xl,
  padding: vars.space.md,
  background: vars.colors.gray50,
  borderRadius: vars.borderRadius.md,
  maxHeight: '150px',
  overflowY: 'auto',
});

export const historyTitle = style({
  fontSize: vars.fontSize.sm,
  fontWeight: vars.fontWeight.semibold,
  color: vars.colors.gray500,
  marginBottom: vars.space.sm,
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
});

export const historyItem = style({
  fontSize: vars.fontSize.xs,
  color: vars.colors.gray600,
  padding: `${vars.space.xs} 0`,
  borderBottom: `1px solid ${vars.colors.gray200}`,
  fontFamily: 'JetBrains Mono, monospace',
  ':last-child': {
    borderBottom: 'none',
  },
});
