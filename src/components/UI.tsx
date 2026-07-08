import { Children, isValidElement, useEffect, useId, useMemo, useRef, useState } from 'react'
import type { ReactElement, ReactNode, SelectHTMLAttributes } from 'react'
import { Check, ChevronDown, LoaderCircle } from 'lucide-react'

export function Panel({ children, className = '' }: { children: ReactNode; className?: string }) { return <section className={`border border-industrial bg-white ${className}`}>{children}</section> }
export function PanelHeader({ eyebrow, title, action }: { eyebrow?: string; title: string; action?: ReactNode }) { return <div className="flex items-end justify-between gap-4 border-b border-industrial bg-surface px-5 py-4"><div>{eyebrow && <div className="mb-2 text-[8px] font-bold uppercase tracking-[.2em] text-muted">{eyebrow}</div>}<h2 className="text-xl font-extrabold uppercase leading-none tracking-tight md:text-2xl">{title}</h2></div>{action}</div> }
export function MetricCard({ label, value, note }: { label:string; value:ReactNode; note?:string }) { return <Panel className="min-h-32 p-5"><div className="text-[9px] font-bold uppercase tracking-[.18em] text-muted">{label}</div><div className="mt-4 text-3xl font-extrabold tracking-tight md:text-4xl">{value}</div>{note && <div className="mt-2 text-[8px] font-bold uppercase tracking-widest text-muted">{note}</div>}</Panel> }
export function Badge({ children, tone = 'neutral' }: { children:ReactNode; tone?:'active'|'danger'|'neutral'|'dark' }) { const c = tone==='active'?'border-active text-active':tone==='danger'?'border-danger text-danger':tone==='dark'?'border-black bg-black text-white':'border-gray-400 text-gray-600'; return <span className={`inline-flex border px-2 py-1 text-[8px] font-bold uppercase tracking-widest ${c}`}>{children}</span> }
export function Button({ children, variant='primary', className='', ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?:'primary'|'secondary'|'danger' }) { const c=variant==='primary'?'bg-black text-white hover:bg-gray-800':variant==='danger'?'border border-danger text-danger hover:bg-red-50':'border border-industrial bg-white text-black hover:bg-gray-50'; return <button className={`inline-flex min-h-10 items-center justify-center gap-2 px-4 text-[9px] font-bold uppercase tracking-[.15em] disabled:cursor-not-allowed disabled:opacity-40 ${c} ${className}`} {...props}>{children}</button> }
export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) { return <input {...props} className={`min-h-11 w-full border border-industrial bg-white px-3 text-xs outline-none focus:border-black ${props.className || ''}`} /> }
export function AppSelector({ className = '', multiple, disabled, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  const generatedId = useId()
  const buttonId = props.id || generatedId
  const listboxId = `${buttonId}-options`
  const rootRef = useRef<HTMLSpanElement>(null)
  const [open, setOpen] = useState(false)
  const options = useMemo(() => selectorOptions(children), [children])
  const firstValue = options.find(option => !option.disabled)?.value || ''
  const [internalValue, setInternalValue] = useState(() => stringValue(props.defaultValue) || firstValue)
  const selectedValue = stringValue(props.value) || internalValue
  const selectedOption = options.find(option => option.value === selectedValue) || options[0]

  useEffect(() => {
    if (!open) return
    const close = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [open])

  const choose = (value: string, shouldClose = true) => {
    const option = options.find(item => item.value === value)
    if (!option || option.disabled) return
    if (props.value === undefined) setInternalValue(value)
    props.onChange?.({ target: { value } as HTMLSelectElement, currentTarget: { value } as HTMLSelectElement } as React.ChangeEvent<HTMLSelectElement>)
    if (shouldClose) setOpen(false)
  }

  const move = (direction: 1 | -1) => {
    const enabled = options.filter(option => !option.disabled)
    if (!enabled.length) return
    const index = enabled.findIndex(option => option.value === selectedValue)
    choose(enabled[index < 0 ? 0 : (index + direction + enabled.length) % enabled.length].value, false)
  }

  if (!multiple) return <span ref={rootRef} className="relative block w-full">
    {props.name && <select aria-hidden="true" tabIndex={-1} name={props.name} value={selectedValue} onChange={() => undefined} className="sr-only">{children}</select>}
    <button
      id={buttonId}
      type="button"
      disabled={disabled}
      aria-haspopup="listbox"
      aria-expanded={open}
      aria-controls={listboxId}
      onClick={() => setOpen(x => !x)}
      onKeyDown={event => {
        if (event.key === 'ArrowDown') { event.preventDefault(); open ? move(1) : setOpen(true) }
        if (event.key === 'ArrowUp') { event.preventDefault(); open ? move(-1) : setOpen(true) }
        if (event.key === 'Escape') setOpen(false)
      }}
      className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-none border border-industrial bg-white px-3 text-left text-xs outline-none transition-colors hover:border-black focus:border-black disabled:cursor-not-allowed disabled:bg-surface disabled:text-muted ${className}`}
    >
      <span className="min-w-0 truncate">{selectedOption?.label || 'Select an option'}</span>
      <ChevronDown aria-hidden="true" size={15} className={`shrink-0 transition-transform ${open ? 'rotate-180 text-black' : disabled ? 'text-muted' : 'text-gray-500'}`} />
    </button>
    {open && <div id={listboxId} role="listbox" aria-labelledby={buttonId} className="absolute left-0 right-0 top-[calc(100%+4px)] z-50 max-h-64 overflow-y-auto border border-black bg-white shadow-[6px_6px_0_0_rgba(0,0,0,0.10)]">
      {options.map(option => <button
        key={option.value}
        type="button"
        role="option"
        aria-selected={option.value === selectedValue}
        disabled={option.disabled}
        onClick={() => choose(option.value)}
        className={`flex min-h-10 w-full items-center justify-between gap-3 border-b border-industrial px-3 py-2 text-left text-[10px] font-bold uppercase tracking-[.08em] last:border-b-0 disabled:cursor-not-allowed disabled:text-muted ${option.value === selectedValue ? 'bg-black text-white' : 'bg-white text-black hover:bg-surface'}`}
      >
        <span className="min-w-0 truncate">{option.label}</span>
        {option.value === selectedValue && <Check aria-hidden="true" size={13} className="shrink-0" />}
      </button>)}
    </div>}
  </span>

  return <span className="relative block w-full">
    <select
      {...props}
      multiple={multiple}
      disabled={disabled}
      className={`min-h-11 w-full rounded-none border border-industrial bg-white px-3 text-xs outline-none transition-colors focus:border-black disabled:cursor-not-allowed disabled:bg-surface disabled:text-muted ${multiple ? 'py-3' : 'appearance-none pr-10'} ${className}`}
    >{children}</select>
    {!multiple && <ChevronDown aria-hidden="true" size={15} className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 ${disabled ? 'text-muted' : 'text-gray-500'}`} />}
  </span>
}
export const Select = AppSelector

function stringValue(value: SelectHTMLAttributes<HTMLSelectElement>['value'] | SelectHTMLAttributes<HTMLSelectElement>['defaultValue']) {
  if (value === undefined || Array.isArray(value)) return ''
  return String(value)
}

function selectorOptions(children: ReactNode) {
  return Children.toArray(children).flatMap(child => {
    if (!isValidElement(child)) return []
    const option = child as ReactElement<{ children?: ReactNode; disabled?: boolean; value?: string | number }>
    const label = option.props.children
    const fallbackValue = optionText(label)
    return [{ value: option.props.value === undefined ? fallbackValue : String(option.props.value), label, disabled: Boolean(option.props.disabled) }]
  })
}

function optionText(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === 'boolean') return ''
  if (Array.isArray(node)) return node.map(optionText).join('')
  if (isValidElement(node)) return optionText((node as ReactElement<{ children?: ReactNode }>).props.children)
  return String(node)
}
export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) { return <textarea {...props} className={`w-full border border-industrial bg-white px-3 py-3 text-xs outline-none focus:border-black ${props.className || ''}`} /> }
export function Field({ label, children, hint }: { label:string; children:ReactNode; hint?:string }) { return <label className="block"><span className="mb-2 block text-[9px] font-bold uppercase tracking-[.16em] text-muted">{label}</span>{children}{hint && <span className="mt-2 block text-[9px] leading-relaxed text-muted">{hint}</span>}</label> }
export function Empty({ title, copy }: { title:string; copy:string }) { return <div className="p-12 text-center"><div className="text-sm font-extrabold uppercase">{title}</div><p className="mx-auto mt-3 max-w-md text-[10px] leading-relaxed text-muted">{copy}</p></div> }
export function Loading() { return <div className="flex min-h-64 items-center justify-center"><LoaderCircle className="animate-spin" size={22}/></div> }
export function ErrorBox({ error }: { error:string }) { return <div className="border border-danger bg-red-50 p-4 text-xs text-danger">{error}</div> }
export function PageTitle({ eyebrow, title, action }: { eyebrow:string; title:string; action?:ReactNode }) { return <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><div className="mb-4 text-[9px] font-bold uppercase tracking-[.2em] text-muted">{eyebrow}</div><h1 className="text-4xl font-extrabold uppercase leading-[.9] tracking-[-.05em] sm:text-5xl lg:text-6xl">{title}</h1></div>{action}</div> }
export function DataTable({ headers, children }: { headers:string[]; children:ReactNode }) { return <div className="industrial-scroll overflow-x-auto"><table className="w-full min-w-[720px] border-collapse text-left"><thead><tr className="border-b border-industrial bg-surface">{headers.map(h=><th key={h} className="px-5 py-4 text-[8px] font-bold uppercase tracking-[.16em] text-muted">{h}</th>)}</tr></thead><tbody>{children}</tbody></table></div> }
export function Td({ children, className='' }: { children:ReactNode; className?:string }) { return <td className={`border-b border-industrial px-5 py-4 text-[10px] ${className}`}>{children}</td> }
