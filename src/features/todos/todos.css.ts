import { style, keyframes } from '@vanilla-extract/css';
import { vars } from '../../styles/theme.css';

const fadeIn = keyframes({
  from: { opacity: 0, transform: 'translateY(-10px)' },
  to: { opacity: 1, transform: 'translateY(0)' },
});

const slideOut = keyframes({
  from: { opacity: 1, transform: 'translateX(0)' },
  to: { opacity: 0, transform: 'translateX(100%)' },
});

const spin = keyframes({
  to: { transform: 'rotate(360deg)' },
});

export const container = style({
  background: vars.colors.surface,
  borderRadius: vars.borderRadius.xl,
  padding: vars.space['2xl'],
  boxShadow: vars.shadow.lg,
  maxWidth: '500px',
  margin: '0 auto',
  border: `1px solid ${vars.colors.border}`,
  transition: 'background-color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
});

export const title = style({
  fontSize: vars.fontSize['2xl'],
  fontWeight: vars.fontWeight.bold,
  color: vars.colors.text,
  marginBottom: vars.space.lg,
  textAlign: 'center',
});

export const inputContainer = style({
  display: 'flex',
  gap: vars.space.sm,
  marginBottom: vars.space.lg,
});

export const input = style({
  flex: 1,
  padding: vars.space.md,
  fontSize: vars.fontSize.base,
  borderRadius: vars.borderRadius.md,
  border: `2px solid ${vars.colors.border}`,
  background: vars.colors.surface,
  color: vars.colors.text,
  transition: vars.transition.fast,
  ':focus': {
    outline: 'none',
    borderColor: vars.colors.primary500,
  },
  '::placeholder': {
    color: vars.colors.textMuted,
  },
});

export const addButton = style({
  padding: `${vars.space.md} ${vars.space.lg}`,
  background: `linear-gradient(135deg, ${vars.colors.accent500} 0%, ${vars.colors.accent600} 100%)`,
  color: '#ffffff',
  fontWeight: vars.fontWeight.medium,
  borderRadius: vars.borderRadius.md,
  border: 'none',
  cursor: 'pointer',
  transition: vars.transition.fast,
  ':hover': {
    transform: 'translateY(-2px)',
    boxShadow: vars.shadow.md,
  },
  ':active': {
    transform: 'translateY(0)',
  },
  ':disabled': {
    opacity: 0.6,
    cursor: 'not-allowed',
    transform: 'none',
  },
});

export const filterContainer = style({
  display: 'flex',
  gap: vars.space.xs,
  justifyContent: 'center',
  marginBottom: vars.space.lg,
  padding: vars.space.sm,
  background: vars.colors.backgroundSecondary,
  borderRadius: vars.borderRadius.md,
  transition: 'background-color 0.3s ease',
});

export const filterButton = style({
  padding: `${vars.space.xs} ${vars.space.md}`,
  fontSize: vars.fontSize.sm,
  fontWeight: vars.fontWeight.medium,
  borderRadius: vars.borderRadius.sm,
  border: 'none',
  cursor: 'pointer',
  background: 'transparent',
  color: vars.colors.textMuted,
  transition: vars.transition.fast,
  ':hover': {
    color: vars.colors.primary500,
  },
});

export const filterButtonActive = style([filterButton, {
  background: vars.colors.surface,
  color: vars.colors.primary500,
  boxShadow: vars.shadow.sm,
}]);

export const todoList = style({
  listStyle: 'none',
  padding: 0,
  margin: 0,
});

export const todoItem = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space.md,
  padding: vars.space.md,
  borderBottom: `1px solid ${vars.colors.borderLight}`,
  animation: `${fadeIn} 0.3s ease`,
  transition: 'background-color 0.2s ease',
  ':hover': {
    background: vars.colors.surfaceHover,
  },
  ':last-child': {
    borderBottom: 'none',
  },
});

export const todoItemDeleting = style([todoItem, {
  animation: `${slideOut} 0.3s ease forwards`,
}]);

export const checkbox = style({
  width: '20px',
  height: '20px',
  borderRadius: vars.borderRadius.sm,
  border: `2px solid ${vars.colors.border}`,
  cursor: 'pointer',
  appearance: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: vars.transition.fast,
  flexShrink: 0,
  background: vars.colors.surface,
  ':checked': {
    background: vars.colors.primary500,
    borderColor: vars.colors.primary500,
  },
  ':checked::after': {
    content: '"✓"',
    color: '#ffffff',
    fontSize: vars.fontSize.xs,
    fontWeight: vars.fontWeight.bold,
  },
});

export const todoText = style({
  flex: 1,
  fontSize: vars.fontSize.base,
  color: vars.colors.text,
  transition: vars.transition.fast,
});

export const todoTextCompleted = style([todoText, {
  textDecoration: 'line-through',
  color: vars.colors.textMuted,
}]);

export const deleteButton = style({
  padding: vars.space.xs,
  background: 'transparent',
  color: vars.colors.textMuted,
  border: 'none',
  cursor: 'pointer',
  fontSize: vars.fontSize.lg,
  lineHeight: 1,
  borderRadius: vars.borderRadius.sm,
  transition: vars.transition.fast,
  ':hover': {
    color: vars.colors.error,
    background: vars.colors.backgroundSecondary,
  },
});

export const footer = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginTop: vars.space.lg,
  paddingTop: vars.space.md,
  borderTop: `1px solid ${vars.colors.border}`,
});

export const statsText = style({
  fontSize: vars.fontSize.sm,
  color: vars.colors.textMuted,
});

export const clearButton = style({
  fontSize: vars.fontSize.sm,
  color: vars.colors.textMuted,
  background: 'transparent',
  border: 'none',
  cursor: 'pointer',
  textDecoration: 'underline',
  transition: vars.transition.fast,
  ':hover': {
    color: vars.colors.error,
  },
});

export const loadingContainer = style({
  display: 'flex',
  justifyContent: 'center',
  padding: vars.space.xl,
});

export const spinner = style({
  width: '40px',
  height: '40px',
  border: `3px solid ${vars.colors.border}`,
  borderTopColor: vars.colors.primary500,
  borderRadius: vars.borderRadius.full,
  animation: `${spin} 0.8s linear infinite`,
});

export const emptyState = style({
  textAlign: 'center',
  padding: vars.space.xl,
  color: vars.colors.textMuted,
  fontSize: vars.fontSize.base,
});
