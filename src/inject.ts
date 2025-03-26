const tags: HTMLStyleElement[] = []
const injected: string[] = []
let ruleCount = 0

const createTag = () => {
  const tag = document.createElement('style')
  tag.appendChild(document.createTextNode(''))
  return tag
}

const insertTag = () => {
  const tag = createTag()
  document.head.appendChild(tag)
  tags.push(tag)
  ruleCount = 0
}

const insertRule = (cssRule: string) => {
  const tag = tags[tags.length - 1]

  try {
    tag.sheet?.insertRule(cssRule, tag.sheet?.cssRules.length)
  } catch (err) {
    console.log(err)
  }

  ruleCount++
}

const insertRules = (cssString: string) => {
  const cssRules = cssString.split(/}\n/)

  for (const cssRule of cssRules) {
    if (cssRule) insertRule(cssRule)
  }
}

export const inject = (cssString: string, id: string) => {
  if (typeof window === 'undefined') return
  if (injected.includes(id)) return
  if (ruleCount % 50000 === 0) insertTag()

  injected.push(id)
  insertRules(cssString)
}
