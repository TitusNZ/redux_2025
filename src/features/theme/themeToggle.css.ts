import { style } from '@vanilla-extract/css';
import { vars } from '../../styles/theme.css';

export const toggleButton = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space.sm,
  padding: `${vars.space.xs} ${vars.space.md}`,
  background: vars.colors.backgroundTertiary,
  border: `1px solid ${vars.colors.border}`,
  borderRadius: vars.borderRadius.full,
  color: vars.colors.text,
  cursor: 'pointer',
  transition: vars.transition.fast,
  ':hover': {
    background: vars.colors.surfaceHover,
    borderColor: vars.colors.primary500,
  },
});

export const iconWrapper = style({
  position: 'relative',
  width: '20px',
  height: '20px',
});

export const icon = style({
  position: 'absolute',
  top: 0,
  left: 0,
  transition: `opacity 0.2s ease, transform 0.2s ease`,
  color: vars.colors.text,
});

export const iconVisible = style({
  opacity: 1,
  transform: 'rotate(0deg) scale(1)',
});

export const iconHidden = style({
  opacity: 0,
  transform: 'rotate(-90deg) scale(0.5)',
});

export const label = style({
  fontSize: vars.fontSize.sm,
  fontWeight: vars.fontWeight.medium,
});
