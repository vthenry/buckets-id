import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Check, Globe2, LockKeyhole, Upload } from 'lucide-react'
import { api } from '../lib/api'
import { bytes, date, shortId } from '../lib/format'
import { Badge, Button, DataTable, Empty, ErrorBox, Field, Loading, PageTitle, Panel, PanelHeader, AppSelector, Td, Textarea } from '../components/UI'

export function PhotoDetailPage() {
  const { id } = useParams()
  const [photo, setPhoto] = useState<any>()
  const [error, setError] = useState('')
  const [instruction, setInstruction] = useState('')
  const [baseRevision, setBaseRevision] = useState('')
  const [proposal, setProposal] = useState<any>()
  const [previewUrl, setPreviewUrl] = useState('')
  const [busy, setBusy] = useState(false)
  const load = () => api<any>(`/photos/${id}`).then(data => {
    setPhoto(data)
    if (!baseRevision && data.revisions?.[0]) setBaseRevision(data.revisions[0].id)
  }).catch(e => setError(e.message))
  useEffect(() => { void load() }, [id])
  useEffect(() => { if (!baseRevision) { setPreviewUrl(''); return } api<any>(`/revisions/${baseRevision}/preview-url`).then(r=>setPreviewUrl(r.url)).catch(()=>setPreviewUrl('')) }, [baseRevision])

  const upload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setBusy(true); setError('')
    const body = new FormData(); body.append('file', file)
    try { await api(`/photos/${id}/upload`, { method: 'POST', body, headers: {} }); await load() }
    catch (e:any) { setError(e.message) }
    finally { setBusy(false) }
  }
  const propose = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setError('')
    try { setProposal(await api(`/photos/${id}/edit-proposals`, { method:'POST', body:JSON.stringify({ base_revision_id: baseRevision, instruction }) })) }
    catch (e:any) { setError(e.message) }
    finally { setBusy(false) }
  }
  const confirm = async () => {
    if (!proposal) return
    setBusy(true)
    try { await api(`/edit-jobs/${proposal.id}/confirm`, { method:'POST' }); setProposal(undefined); setInstruction('') }
    catch (e:any) { setError(e.message) }
    finally { setBusy(false) }
  }
  const unpublish = async () => { setBusy(true); try { await api(`/photos/${id}/unpublish`, {method:'POST'}); await load() } catch(e:any){ setError(e.message) } finally { setBusy(false) } }
  const publish = async (revisionId:string, access_mode:'public'|'protected') => {
    setBusy(true); setError('')
    try { await api(`/revisions/${revisionId}/publish`, { method:'POST', body:JSON.stringify({access_mode}) }); await load() }
    catch (e:any) { setError(e.message) }
    finally { setBusy(false) }
  }

  if (error && !photo) return <ErrorBox error={error}/>
  if (!photo) return <Loading/>
  return <>
    <PageTitle eyebrow={`Photo / ${shortId(photo.id)}`} title={photo.label || 'Untitled photo'} action={<label className="inline-flex min-h-10 cursor-pointer items-center gap-2 bg-black px-4 text-[9px] font-bold uppercase tracking-[.15em] text-white"><Upload size={14}/>{busy?'Processing…':'Upload revision'}<input className="hidden" type="file" accept="image/*" onChange={upload}/></label>}/>
    {error && <ErrorBox error={error}/>} 
    <div className="grid gap-7 xl:grid-cols-[minmax(340px,1fr)_minmax(0,2fr)]">
      <Panel>
        <PanelHeader eyebrow="AI revision engine" title="Create edit proposal"/>
        <form onSubmit={propose} className="space-y-5 p-5">{previewUrl&&<div className="border border-industrial bg-surface p-3"><img src={previewUrl} alt="Selected revision preview" className="max-h-72 w-full object-contain"/></div>}
          <Field label="Base revision"><AppSelector value={baseRevision} onChange={e=>setBaseRevision(e.target.value)}>{photo.revisions.map((r:any)=><option key={r.id} value={r.id}>{shortId(r.id)} — {r.revision_type}</option>)}</AppSelector></Field>
          <Field label="Instruction" hint="The interpreted operations must be confirmed before processing."><Textarea required rows={6} value={instruction} onChange={e=>setInstruction(e.target.value)} placeholder="Remove the background and increase contrast."/></Field>
          <Button disabled={busy || !baseRevision} className="w-full">Interpret instruction</Button>
        </form>
        {proposal && <div className="border-t border-industrial p-5"><div className="text-[8px] font-bold uppercase tracking-[.2em] text-active">Confirmation required</div><p className="mt-4 text-[10px] leading-relaxed">{proposal.interpreted_json.summary}</p><div className="mt-4 space-y-2">{proposal.interpreted_json.operations.map((op:any,i:number)=><div key={i} className="border border-industrial bg-surface p-3 text-[9px] uppercase">{op.type} {op.factor || op.degrees || ''}</div>)}</div><Button className="mt-5 w-full" onClick={confirm} disabled={busy}><Check size={14}/>Confirm revision</Button></div>}
      </Panel>
      <Panel>
        <PanelHeader eyebrow="Immutable lineage" title="Revisions"/>
        {photo.revisions.length ? <DataTable headers={['Revision','Type','State','Size','Created','Publish']}>
          {photo.revisions.map((r:any)=><tr key={r.id}><Td>{shortId(r.id)}</Td><Td>{r.revision_type}</Td><Td><Badge tone={r.state==='published'?'active':r.state==='rejected'?'danger':'neutral'}>{r.state}</Badge></Td><Td>{bytes(r.size_bytes)}</Td><Td>{date(r.created_at)}</Td><Td><div className="flex gap-2"><Button variant="secondary" disabled={busy} onClick={()=>publish(r.id,'public')}><Globe2 size={13}/>Public</Button><Button variant="secondary" disabled={busy} onClick={()=>publish(r.id,'protected')}><LockKeyhole size={13}/>Protected</Button></div></Td></tr>)}
        </DataTable> : <Empty title="No revisions" copy="Upload the immutable original or import it from the configured incoming prefix."/>}
      </Panel>
    </div>
    {photo.status==='published' && <Panel className="mt-7 p-5"><div className="flex flex-wrap items-center justify-between gap-4"><div className="text-[8px] font-bold uppercase tracking-[.2em] text-active">Published delivery</div><Button variant="danger" onClick={unpublish} disabled={busy}>Unpublish</Button></div><div className="mt-3 text-[10px]">Mode: <strong>{photo.access_mode}</strong></div>{photo.access_mode==='public' && <a className="mt-3 block break-all text-[10px] font-bold underline" href={`/api/v1/media/${photo.id}`} target="_blank" rel="noreferrer">/api/v1/media/{photo.id}</a>}</Panel>}
  </>
}
