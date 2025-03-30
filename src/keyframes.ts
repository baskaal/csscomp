import { CssKeyframes, inject, merge, transform, useCSS } from '@/core'

export const keyframes = <Props>(name: string, keyframes: CssKeyframes): (props: Props) => null => {
  return (props): null => {
    const { theme } = useCSS()
    const merged = merge([keyframes], { ...props, theme })
    const id = `cssc-${name}`
    // Note: removing newlines prevents injection error
    const css = `@keyframes ${name} {${transform(merged)}}`.replaceAll('\n', '')
    inject(css, id)

    return null
  }
}
