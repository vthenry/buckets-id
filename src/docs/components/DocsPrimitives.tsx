import { Check, ChevronRight, Copy, ExternalLink as ExternalIcon, TerminalSquare } from 'lucide-react'
import { Children, isValidElement, useState, type AnchorHTMLAttributes, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { apiReferenceHref } from '../apiReference'
import { slugifyHeading } from '../registry'

export function Callout({ type = 'note', title, children }: { type?: 'note' | 'warning' | 'success'; title?: string; children: ReactNode }) {
  const tone = type === 'warning' ? 'border-danger' : type === 'success' ? 'border-active' : 'border-black'
  return <aside className={`my-7 border-l-4 ${tone} bg-surface px-5 py-4`}><div className="mb-2 text-[9px] font-extrabold uppercase tracking-[.16em]">{title || type}</div><div className="text-[11px] leading-6 text-gray-600">{children}</div></aside>
}

export function Steps({ children }: { children: ReactNode }) {
  return <ol className="docs-steps my-8 space-y-5">{Children.map(children, (child, index) => <li className="grid grid-cols-[32px_1fr] gap-4"><span className="flex h-8 w-8 items-center justify-center border border-black bg-black text-[10px] font-bold text-white">{index + 1}</span><div>{child}</div></li>)}</ol>
}

export function EndpointLink({ method, path, tag }: { method: string; path: string; operationId?: string; tag?: string }) {
  return <a href={apiReferenceHref(method, path, tag)} className="my-5 flex items-center justify-between border border-industrial bg-white px-4 py-3 text-[10px] font-bold uppercase tracking-[.08em] hover:border-black"><span><span className="mr-3 bg-black px-2 py-1 text-white">{method}</span>{path}</span><ChevronRight size={15}/></a>
}

export function StatusBadge({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'success' | 'danger' | 'neutral' }) {
  const classes = tone === 'success' ? 'border-active text-active' : tone === 'danger' ? 'border-danger text-danger' : 'border-gray-400 text-gray-600'
  return <span className={`inline-flex border px-2 py-1 text-[9px] font-bold uppercase ${classes}`}>{children}</span>
}

function textFromNode(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textFromNode).join('')
  if (isValidElement<{ children?: ReactNode }>(node)) return textFromNode(node.props.children)
  return ''
}

export function CodeBlock({ children }: { children?: ReactNode }) {
  const [copied, setCopied] = useState(false)
  const child = isValidElement<{ className?: string; children?: ReactNode }>(children) ? children : null
  const language = child?.props.className?.replace('language-', '') || 'text'
  const code = textFromNode(child?.props.children ?? children).replace(/\n$/, '')
  const copy = async () => { await navigator.clipboard.writeText(code); setCopied(true); window.setTimeout(() => setCopied(false), 1600) }
  return <div className="my-6 border border-black bg-[#111] text-white"><div className="flex items-center justify-between border-b border-white/20 px-4 py-2 text-[8px] font-bold uppercase tracking-[.16em] text-gray-400"><span className="flex items-center gap-2"><TerminalSquare size={13}/>{language}</span><button onClick={copy} className="flex min-h-9 items-center gap-2 px-2 text-white" aria-label="Copy code">{copied ? <Check size={13}/> : <Copy size={13}/>} {copied ? 'Copied' : 'Copy'}</button></div><pre className="industrial-scroll overflow-x-auto p-5 text-[11px] leading-6"><code>{code}</code></pre></div>
}

export function CodeTabs({ items }: { items: Array<{ label: string; language: string; code: string }> }) {
  const [active, setActive] = useState(0)
  const item = items[active]
  return <div className="my-7"><div className="flex overflow-x-auto border border-b-0 border-black bg-white">{items.map((entry, index) => <button key={entry.label} onClick={() => setActive(index)} className={`min-h-11 px-4 text-[9px] font-bold uppercase tracking-wider ${active === index ? 'bg-black text-white' : 'border-r border-industrial text-gray-500'}`}>{entry.label}</button>)}</div><CodeBlock><code className={`language-${item.language}`}>{item.code}</code></CodeBlock></div>
}

export function Diagram({ children }: { children: ReactNode }) {
  return <div className="industrial-scroll my-7 overflow-x-auto border border-industrial bg-surface p-5 font-mono text-[10px] leading-6"><pre>{children}</pre></div>
}

export function DocsLink({ href = '', children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  if (href.startsWith('/')) return <Link to={href} className="font-bold underline decoration-1 underline-offset-4" {...(props as object)}>{children}</Link>
  return <a href={href} className="inline-flex items-center gap-1 font-bold underline decoration-1 underline-offset-4" rel="noreferrer" {...props}>{children}<ExternalIcon size={11}/></a>
}

export const mdxComponents = {
  Callout,
  Steps,
  EndpointLink,
  StatusBadge,
  CodeTabs,
  Diagram,
  h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => <h1 className="sr-only" {...props}/>,
  h2: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => <h2 id={slugifyHeading(textFromNode(children))} className="scroll-mt-24 border-t border-industrial pt-10 text-2xl font-extrabold uppercase tracking-[-.03em] first:border-0 first:pt-0 md:text-3xl" {...props}>{children}</h2>,
  h3: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => <h3 id={slugifyHeading(textFromNode(children))} className="scroll-mt-24 text-lg font-extrabold uppercase tracking-[-.02em]" {...props}>{children}</h3>,
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => <p className="my-5 text-[12px] leading-7 text-gray-600" {...props}/>,
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => <ul className="my-5 list-square space-y-2 pl-5 text-[11px] leading-6 text-gray-600" {...props}/>,
  ol: (props: React.OlHTMLAttributes<HTMLOListElement>) => <ol className="my-5 list-decimal space-y-2 pl-5 text-[11px] leading-6 text-gray-600" {...props}/>,
  li: (props: React.LiHTMLAttributes<HTMLLIElement>) => <li className="pl-1" {...props}/>,
  a: DocsLink,
  pre: CodeBlock,
  code: (props: React.HTMLAttributes<HTMLElement>) => <code className="border border-industrial bg-surface px-1.5 py-0.5 text-[10px] text-black" {...props}/>,
  table: (props: React.TableHTMLAttributes<HTMLTableElement>) => <div className="industrial-scroll my-7 overflow-x-auto"><table className="w-full min-w-[620px] border-collapse text-left text-[10px]" {...props}/></div>,
  th: (props: React.ThHTMLAttributes<HTMLTableCellElement>) => <th className="border border-industrial bg-surface px-4 py-3 text-[8px] font-bold uppercase tracking-wider text-gray-500" {...props}/>,
  td: (props: React.TdHTMLAttributes<HTMLTableCellElement>) => <td className="border border-industrial bg-white px-4 py-3 align-top leading-5 text-gray-600" {...props}/>,
  blockquote: (props: React.BlockquoteHTMLAttributes<HTMLQuoteElement>) => <blockquote className="my-6 border-l-4 border-black bg-surface px-5 py-3 text-[11px] leading-6 text-gray-600" {...props}/>,
}
