import { comp } from '@/core'

export const Row = comp.div<{ gap: string }>(({ gap = 4, theme, css }) => ({
  d: 'flex',
  fxd: 'row',
  fxw: css.flexWrap || 'wrap',
  jc: 'center',
  w: gap && `calc(100% + ${theme.space[gap]})`,
  mx: gap && `calc(-${theme.space[gap]} / 2)`,

  '> *': {
    mb: css.flexWrap === 'wrap' && gap && `calc(${theme.space[gap]})`,
    px: gap && `calc(${theme.space[gap]} / 2)`
  }
}))
