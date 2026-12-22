/**
 * Convertit un texte simple en état Lexical (éditeur riche de Payload) pour le seed.
 * Syntaxe : « ## » titre H2, « ### » titre H3, « - » puce, « 1. » liste numérotée,
 * **gras**, [texte](url) ; ligne vide = nouveau paragraphe.
 */

type Node = Record<string, unknown>

const textNodes = (input: string): Node[] => {
  const nodes: Node[] = []
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g
  let last = 0
  let m: RegExpExecArray | null
  const text = (t: string, format = 0): Node => ({ type: 'text', text: t, format, detail: 0, mode: 'normal', style: '', version: 1 })
  while ((m = re.exec(input))) {
    if (m.index > last) nodes.push(text(input.slice(last, m.index)))
    if (m[1]) nodes.push(text(m[1], 1))
    else
      nodes.push({
        type: 'link',
        version: 3,
        direction: 'ltr',
        format: '',
        indent: 0,
        fields: { linkType: 'custom', url: m[3], newTab: false },
        children: [text(m[2])],
      })
    last = m.index + m[0].length
  }
  if (last < input.length) nodes.push(text(input.slice(last)))
  return nodes
}

const block = (type: string, children: Node[], extra: Node = {}): Node => ({
  type,
  version: 1,
  direction: 'ltr',
  format: '',
  indent: 0,
  children,
  ...extra,
})

export const lexical = (source: string) => {
  const children: Node[] = []
  const lines = source.trim().split('\n')
  let i = 0
  while (i < lines.length) {
    const line = lines[i].trim()
    if (!line) {
      i++
      continue
    }
    const h = line.match(/^(#{2,3})\s+(.*)$/)
    if (h) {
      children.push(block('heading', textNodes(h[2]), { tag: h[1] === '##' ? 'h2' : 'h3' }))
      i++
      continue
    }
    const isBullet = /^-\s+/.test(line)
    const isNumber = /^\d+\.\s+/.test(line)
    if (isBullet || isNumber) {
      const items: Node[] = []
      while (i < lines.length && (isBullet ? /^-\s+/ : /^\d+\.\s+/).test(lines[i].trim())) {
        const t = lines[i].trim().replace(/^(-|\d+\.)\s+/, '')
        items.push(block('listitem', textNodes(t), { value: items.length + 1 }))
        i++
      }
      children.push(block('list', items, { listType: isBullet ? 'bullet' : 'number', tag: isBullet ? 'ul' : 'ol', start: 1 }))
      continue
    }
    const para: string[] = []
    while (i < lines.length && lines[i].trim() && !/^(#{2,3}\s|-\s|\d+\.\s)/.test(lines[i].trim())) {
      para.push(lines[i].trim())
      i++
    }
    children.push(block('paragraph', textNodes(para.join(' ')), { textFormat: 0, textStyle: '' }))
  }
  return { root: { type: 'root', version: 1, direction: 'ltr' as const, format: '' as const, indent: 0, children } }
}
