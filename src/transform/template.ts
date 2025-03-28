export const joinTemplate = (strings: TemplateStringsArray, ...values: any[]) => {
  let result = ''

  strings.forEach((str, i) => {
    result += str + (values[i] ?? '')
  })

  return result
}

export const parseTemplate = (template: string) => {
  const cleaned = template
    // add missing semicolons to end of lines
    .replaceAll(/(?<=[^;{}\s])\n/g, ';\n')
    // remove lines with missing values
    .replaceAll(/(?<=\n)\s*[^:]+:\s*\n/g, '')
    // remove lines with missing properties
    .replaceAll(/(?<=\n)\s*:.+\n/g, '')
    // remove whitespace except between : and ;
    .replaceAll(/\s+(?![^:]*[;])/g, '')
    // replace { with :{
    .replaceAll(/{/g, ':{')
    // wrap keys in double quotes
    .replaceAll(/([^;{}]+)(:)/g, '"$1"$2')
    // wrap values in double quotes
    .replaceAll(/([^:{}]+)(;)/g, '"$1"$2')
    // trim values
    .replaceAll(/\s*(?=["])|(?<=")\s*/g, '')
    // replace semicolons with commas
    .replaceAll(/;/g, ',')
    // remove block ending comma
    .replaceAll(/,}/g, '}')
    // remove ending comma
    .replaceAll(/,$/g, '')

  return JSON.parse(`{${cleaned}}`)
}
