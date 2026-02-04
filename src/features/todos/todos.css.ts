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

export const container = style({
  background: vars.colors.white,
  borderRadius: vars.borderRadius.xl,
  padding: vars.space['2xl'],
  boxShadow: vars.shadow.lg,
  maxWidth: '500px',
  margin: '0 auto',
});

export const title = style({
  fontSize: vars.fontSize['2xl'],
  fontWeight: vars.fontWeight.bold,
  color: vars.colors.gray800,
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
  border: `2px solid ${vars.colors.gray200}`,
  transition: vars.transition.fast,
  ':focus': {
    outline: 'none',
    borderColor: vars.colors.primary500,
  },
  '::placeholder': {
    color: vars.colors.gray500,
  },
});

export const addButton = style({
  padding: `${vars.space.md} ${vars.space.lg}`,
  background: `linear-gradient(135deg, ${vars.colors.accent500} 0%, ${vars.colors.accent600} 100%)`,
  color: vars.colors.white,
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
  background: vars.colors.gray100,
  borderRadius: vars.borderRadius.md,
});

export const filterButton = style({
  padding: `${vars.space.xs} ${vars.space.md}`,
  fontSize: vars.fontSize.sm,
  fontWeight: vars.fontWeight.medium,
  borderRadius: vars.borderRadius.sm,
  border: 'none',
  cursor: 'pointer',
  background: 'transparent',
  color: vars.colors.gray600,
  transition: vars.transition.fast,
  ':hover': {
    color: vars.colors.primary600,
  },
});

export const filterButtonActive = style([filterButton, {
  background: vars.colors.white,
  color: vars.colors.primary600,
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
  borderBottom: `1px solid ${vars.colors.gray100}`,
  animation: `${fadeIn} 0.3s ease`,
  transition: vars.transition.normal,
  ':hover': {
    background: vars.colors.gray50,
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
  border: `2px solid ${vars.colors.gray300}`,
  cursor: 'pointer',
  appearance: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: vars.transition.fast,
  flexShrink: 0,
  ':checked': {
    background: vars.colors.primary500,
    borderColor: vars.colors.primary500,
  },
  ':checked::after': {
    content: '"✓"',
    color: vars.colors.white,
    fontSize: vars.fontSize.xs,
    fontWeight: vars.fontWeight.bold,
  },
});

export const todoText = style({
  flex: 1,
  fontSize: vars.fontSize.base,
  color: vars.colors.gray800,
  transition: vars.transition.fast,
});

export const todoTextCompleted = style([todoText, {
  textDecoration: 'line-through',
  color: vars.colors.gray500,
}]);

export const deleteButton = style({
  padding: vars.space.xs,
  background: 'transparent',
  color: vars.colors.gray400,
  border: 'none',
  cursor: 'pointer',
  fontSize: vars.fontSize.lg,
  lineHeight: 1,
  borderRadius: vars.borderRadius.sm,
  transition: vars.transition.fast,
  ':hover': {
    color: vars.colors.error,
    background: vars.colors.gray100,
  },
});

export const footer = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginTop: vars.space.lg,
  paddingTop: vars.space.md,
  borderTop: `1px solid ${vars.colors.gray200}`,
});

export const statsText = style({
  fontSize: vars.fontSize.sm,
  color: vars.colors.gray500,
});

export const clearButton = style({
  fontSize: vars.fontSize.sm,
  color: vars.colors.gray500,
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
  border: `3px solid ${vars.colors.gray200}`,
  borderTopColor: vars.colors.primary500,
  borderRadius: vars.borderRadius.full,
  animation: 'spin 0.8s linear infinite',
  '@keyframes': {
    spin: {
      to: { transform: 'rotate(360deg)' },
    },
  },
});

export const emptyState = style({
  textAlign: 'center',
  padding: vars.space.xl,
  color: vars.colors.gray500,
  fontSize: vars.fontSize.base,
});
