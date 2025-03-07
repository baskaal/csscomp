import { css } from '@/core'

// Credits go to: https://github.com/kkrishguptaa/reseter.css

export const ResetStyle = css(({ main = true, text = true, forms = true, other = true }) => ({
  ...(main && {
    '*, *::before, *::after': {
      'margin': '0',
      'padding': '0',
      'box-sizing': 'inherit',
    },
  
    ':where(html)': {
      'box-sizing': 'border-box',
    },
  
    ':where(h1, h2, h3, h4, h5, h6)': {
      'font-weight': 'normal',
      'line-height': '1.5',
    },
  
    ':where(ul)': {
      'list-style': 'none',
    },
  
    ':where(img, video)': {
      'height': 'auto',
      'max-width': '100%',
    },
  
    ':where(iframe)': {
      'border': '0',
    },
  
    ':where(table)': {
      'border-collapse': 'collapse',
      'border-spacing': '0',
      'text-indent': '0',
      'border-color': 'inherit',
    },
  }),

  ...(text && {
    ':where(a)': {
      'color': 'inherit',
      'text-decoration': 'none',
      'background-color': 'transparent',
    },
    
    ':where(abbr[title])': {
      'text-decoration': 'underline dotted',
    },
    
    ':where(code, kbd, samp, pre)': {
      'font-family': 'monospace',
      'font-size': '1em',
    },
    
    ':where(sub, sup)': {
      'position': 'relative',
      'font-size': '75%',
      'line-height': '0',
      'vertical-align': 'baseline',
    },
    
    ':where(sub)': {
      'bottom': '-0.25em',
    },
    
    ':where(sup)': {
      'top': '-0.5em',
    },
  }),

  ...(forms && {
    ':where(button, input, optgroup, select, textarea)': {
      'border': '0',
      'line-height': 'inherit',
      'font-size': '1em',
    },
  
    ':where(button, [type="button"], [type="reset"], [type="submit"])': {
      'padding': '1px 6px',
      '-webkit-appearance': 'button',
    },
  
    ':where(button)': {
      'overflow': 'visible',
      'text-transform': 'none',
    },
  
    ':where(button):not(:disabled), :where([type="button"]):not(:disabled), :where([type="reset"]):not(:disabled), :where([type="submit"]):not(:disabled)': {
      'cursor': 'pointer',
    },
  
    ':where(input)': {
      'overflow': 'visible',
    },
  
    ':where(input, textarea)': {
      'padding': '1px',
    },
  
    ':where(fieldset)': {
      'margin': '0 2px',
      'border': '1px solid currentColor',
    },
  
    ':where(legend)': {
      'display': 'table',
      'color': 'inherit',
      'max-width': '100%',
      'white-space': 'normal',
    },
  
    ':where(progress)': {
      'display': 'inline-block',
      'vertical-align': 'baseline',
    },
  
    ':where(select)': {
      'text-transform': 'none',
    },
  
    ':where(textarea)': {
      'overflow': 'auto',
      'vertical-align': 'top',
    },
  
    ':where([type="search"])': {
      '-webkit-appearance': 'textfield',
      'outline-offset': '-2px',
    },
  
    ':where([type="color"])': {
      'background': 'inherit',
    },
  
    '::-webkit-inner-spin-button, ::-webkit-outer-spin-button': {
      'height': 'auto',
    },
  
    '::-webkit-input-placeholder': {
      'color': 'inherit',
      'opacity': '0.5',
    },
  
    '::-webkit-search-decoration, ::-webkit-file-upload-button': {
      'font': 'inherit',
      '-webkit-appearance': 'button',
    }
  }),

  ...(other && {
    ':where(hr)': {
      'height': '0',
      'color': 'inherit',
      'overflow': 'visible',
      'box-sizing': 'content-box',
    },
  
    ':where(dl, ol, ul)': {
      'margin': '1em 0',
    },
  
    ':where(ol ol, ol ul, ol dl, ul ol, ul ul, ul dl, dl ol, dl ul, dl dl)': {
      'margin': '0',
    },
  
    ':where(b, strong)': {
      'font-weight': 'bolder',
    },
  
    ':where(audio, video)': {
      'display': 'inline-block',
    },
  
    ':where(audio):not([controls])': {
      'display': 'none',
      'height': '0',
    },
  
    ':where(img)': {
      'border': '0',
    },
  
    ':where(svg):not(:root)': {
      'overflow': 'hidden',
      'display': 'block'
    },
  
    ':where(details)': {
      'display': 'block',
    },
  
    ':where(dialog)': {
      'position': 'absolute',
      'display': 'block',
      'left': '0',
      'right': '0',
      'width': 'fit-content',
      'height': 'fit-content',
      'margin': 'auto',
      'padding': '1em',
      'border': 'solid',
      'color': 'inherit',
      'background-color': 'inherit',
    },
  
    ':where(dialog):not([open])': {
      'display': 'none',
    },
  
    ':where(summary)': {
      'display': 'list-item',
    },
  
    ':where(canvas)': {
      'display': 'inline-block',
    },
  
    ':where(template)': {
      'display': 'none',
    },
  
    ':where([hidden])': {
      'display': 'none',
    },
  }),
}))
