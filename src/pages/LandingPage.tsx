import { ArrowRight, Braces, Check, Code2, GitBranch, ShieldCheck, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { API_REFERENCE_URL, DOCS_URL } from '../lib/links'

const Cell = ({ children, className = '', ...props }: { children: React.ReactNode; className?: string } & React.HTMLAttributes<HTMLDivElement>) => <div {...props} className={`border border-industrial bg-white p-7 md:p-10 ${className}`}>{children}</div>

function HomeIdentityDiagram() {
  return <div className="relative mx-auto mt-10 min-h-[360px] max-w-3xl overflow-hidden md:min-h-[420px]">
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 760 420" role="img" aria-labelledby="home-diagram-title home-diagram-desc">
      <title id="home-diagram-title">From storage object to identity bucket</title>
      <desc id="home-diagram-desc">A diagram showing existing storage syncing into an identity map, resolving into a governed micro bucket, immutable revisions, and public or protected delivery URLs.</desc>
      <defs>
        <marker id="home-diagram-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 Z" fill="#1a1c1c" />
        </marker>
      </defs>
      <path d="M154 186 H242" stroke="#1a1c1c" strokeWidth="1.5" markerEnd="url(#home-diagram-arrow)" />
      <path d="M365 186 H442" stroke="#1a1c1c" strokeWidth="1.5" markerEnd="url(#home-diagram-arrow)" />
      <path d="M590 148 C622 132 644 126 678 122" stroke="#1a1c1c" strokeWidth="1.5" fill="none" markerEnd="url(#home-diagram-arrow)" />
      <path d="M590 226 C630 242 655 272 675 318" stroke="#1a1c1c" strokeWidth="1.5" fill="none" markerEnd="url(#home-diagram-arrow)" />

      <g transform="translate(18 116)">
        <rect width="136" height="140" fill="#fff" stroke="#e5e7eb" />
        <text x="18" y="34" className="fill-gray-400 text-[9px] font-extrabold uppercase tracking-[.18em]">Source</text>
        <text x="18" y="66" className="fill-black text-[15px] font-extrabold uppercase tracking-[-.04em]">Your Space</text>
        <line x1="18" y1="86" x2="118" y2="86" stroke="#e5e7eb" />
        <text x="18" y="112" className="fill-gray-500 text-[10px]">incoming/</text>
        <text x="18" y="130" className="fill-gray-500 text-[10px]">raw objects</text>
      </g>

      <g transform="translate(242 96)">
        <rect width="123" height="180" fill="#fff" stroke="#e5e7eb" />
        <text x="18" y="34" className="fill-gray-400 text-[9px] font-extrabold uppercase tracking-[.18em]">Resolve</text>
        <text x="18" y="68" className="fill-black text-[15px] font-extrabold uppercase tracking-[-.04em]">Identity</text>
        <text x="18" y="90" className="fill-black text-[15px] font-extrabold uppercase tracking-[-.04em]">Map</text>
        <line x1="18" y1="112" x2="105" y2="112" stroke="#e5e7eb" />
        <text x="18" y="138" className="fill-gray-500 text-[10px]">entity id</text>
        <text x="18" y="158" className="fill-gray-500 text-[10px]">category id</text>
      </g>

      <g transform="translate(442 64)">
        <rect width="148" height="244" fill="#000" stroke="#000" />
        <text x="20" y="38" className="fill-gray-300 text-[9px] font-extrabold uppercase tracking-[.18em]">Micro bucket</text>
        <text x="20" y="88" className="fill-white text-[32px] font-extrabold uppercase tracking-[-.06em]">ID_01</text>
        <line x1="20" y1="112" x2="128" y2="112" stroke="#fff" opacity="0.35" />
        <text x="20" y="146" className="fill-gray-300 text-[10px]">published_revision</text>
        <text x="20" y="174" className="fill-gray-300 text-[10px]">review_policy</text>
        <text x="20" y="202" className="fill-gray-300 text-[10px]">access_mode</text>
      </g>

      <g transform="translate(678 72)">
        <rect x="20" y="22" width="64" height="92" fill="#fff" stroke="#e5e7eb" />
        <rect x="10" y="11" width="64" height="92" fill="#fff" stroke="#e5e7eb" />
        <rect width="64" height="92" fill="#fff" stroke="#e5e7eb" />
        <text x="12" y="36" className="fill-gray-400 text-[8px] font-extrabold uppercase tracking-[.12em]">Immutable</text>
        <text x="12" y="62" className="fill-black text-[13px] font-extrabold uppercase tracking-[-.04em]">Revs</text>
      </g>

      <g transform="translate(646 314)">
        <rect width="96" height="38" fill="#fff" stroke="#e5e7eb" />
        <text x="14" y="25" className="fill-black text-[9px] font-bold uppercase tracking-[.12em]">Public URL</text>
        <rect y="52" width="96" height="38" fill="#fff" stroke="#e5e7eb" />
        <text x="14" y="77" className="fill-black text-[9px] font-bold uppercase tracking-[.12em]">Token URL</text>
      </g>

      <g transform="translate(18 350)">
        <rect width="572" height="54" fill="#fff" stroke="#e5e7eb" />
        <text x="18" y="22" className="fill-gray-400 text-[8px] font-extrabold uppercase tracking-[.18em]">Delivery controls</text>
        <circle cx="22" cy="38" r="3" fill="#006d44" />
        <text x="34" y="42" className="fill-black text-[8px] font-bold uppercase tracking-[.12em]">Presets</text>
        <circle cx="132" cy="38" r="3" fill="#006d44" />
        <text x="144" y="42" className="fill-black text-[8px] font-bold uppercase tracking-[.12em]">Watermark</text>
        <circle cx="274" cy="38" r="3" fill="#006d44" />
        <text x="286" y="42" className="fill-black text-[8px] font-bold uppercase tracking-[.12em]">Review state</text>
        <circle cx="440" cy="38" r="3" fill="#006d44" />
        <text x="452" y="42" className="fill-black text-[8px] font-bold uppercase tracking-[.12em]">Cache headers</text>
      </g>
    </svg>
    <div className="absolute bottom-0 left-0 hidden text-[8px] font-bold uppercase tracking-widest text-gray-400 sm:block">Sync → Resolve → Govern → Deliver</div>
  </div>
}

export function LandingPage() {
  return <div className="dot-grid min-h-screen bg-white text-black">
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-industrial bg-white/95 px-5 backdrop-blur md:px-10">
      <div className="flex items-center gap-12"><div className="flex items-center gap-2 text-xl font-bold lowercase tracking-tighter"><Braces size={23}/>buckets.id</div><nav className="hidden gap-8 text-[9px] font-bold uppercase tracking-widest lg:flex"><a href="#product">Product</a><a href="#developers">Developers</a><Link to={DOCS_URL}>Docs</Link><a href={API_REFERENCE_URL}>API Reference</a></nav></div>
      <div className="flex items-center gap-4"><Link to="/login" className="bg-black px-5 py-2.5 text-[9px] font-bold uppercase tracking-widest text-white">Console Access</Link></div>
    </header>
    <main>
      <section className="mx-auto max-w-7xl px-5 pb-20 pt-20 text-center md:px-10 md:pt-28"><div className="inline-block border border-industrial px-4 py-2 text-[8px] font-bold uppercase tracking-[.18em] text-gray-400">Image identity infrastructure // v1</div><h1 className="mx-auto mt-10 max-w-6xl text-5xl font-extrabold uppercase leading-[.88] tracking-[-.06em] sm:text-7xl lg:text-[9rem]">Give every identity its own bucket.</h1><p className="mx-auto mt-8 max-w-xl text-[10px] leading-relaxed text-gray-500">Connect your DigitalOcean Spaces storage and create a micro bucket for every model, member, creator, property, product or listing.</p><div className="mt-9 flex flex-wrap justify-center gap-3"><Link to={DOCS_URL} className="bg-black px-5 py-3 text-[9px] font-bold uppercase tracking-widest text-white">Read documentation</Link><a href={API_REFERENCE_URL} className="border border-black bg-white px-5 py-3 text-[9px] font-bold uppercase tracking-widest">Open API reference</a></div></section>
      <section id="product" className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-5 pb-24 md:px-10 lg:grid-cols-12">
        <Cell className="relative min-h-[460px] overflow-hidden lg:col-span-8"><div className="text-[8px] font-bold uppercase tracking-[.2em] text-gray-400">System // storage to delivery</div><h2 className="mt-8 max-w-xl text-3xl font-extrabold uppercase leading-[.9] tracking-[-.05em] md:text-5xl">From storage object to identity bucket</h2><HomeIdentityDiagram/></Cell>
        <div className="grid gap-6 lg:col-span-4">{[['STORAGE','YOUR SPACE'],['SYNC','OBJECT / PREFIX / ALL'],['REVISIONS','IMMUTABLE'],['DELIVERY','PUBLIC / PROTECTED']].map(([a,b])=><Cell key={a}><div className="text-[8px] font-bold uppercase tracking-widest text-gray-400">{a}</div><div className="mt-4 text-xl font-extrabold uppercase">{b}</div></Cell>)}</div>
        <Cell className="bg-black text-white lg:col-span-4"><h2 className="text-4xl font-extrabold uppercase leading-[.9]">Initiate deployment</h2><Link to="/signup" className="mt-12 flex items-center justify-between bg-white px-5 py-4 text-[9px] font-bold uppercase tracking-widest text-black">Get started <ArrowRight size={16}/></Link></Cell>
        <Cell className="lg:col-span-4"><div className="text-[8px] font-bold uppercase tracking-widest text-gray-400">Concept // identity mapping</div><h3 className="mt-8 text-2xl font-extrabold uppercase leading-none">File to identity map</h3><p className="mt-5 text-[10px] leading-relaxed text-gray-500">Your external entity, category and photo IDs map to UUID resources without giving up storage ownership.</p><div className="mt-8 space-y-3 text-[8px] font-bold uppercase tracking-widest"><div className="flex gap-2"><Check size={12}/>Required external IDs</div><div className="flex gap-2"><Check size={12}/>Immutable originals</div><div className="flex gap-2"><Check size={12}/>Tenant isolation</div></div></Cell>
        <Cell id="developers" className="lg:col-span-4"><Code2 size={20}/><pre className="mt-8 overflow-x-auto text-[9px] leading-7">{`const bucket = await client.buckets.create({\n  external_entity_type: 'model',\n  external_entity_id: 'MODEL-182'\n});\n\nawait client.sync.object(key);`}</pre><Link to="/docs/v1/quickstart" className="mt-8 inline-flex items-center gap-2 text-[9px] font-bold uppercase underline underline-offset-4">Open quickstart <ArrowRight size={13}/></Link></Cell>
      </section>
      <section className="border-y border-industrial bg-white px-5 py-24 md:px-10"><div className="mx-auto max-w-7xl"><div className="text-[8px] font-bold uppercase tracking-[.2em] text-gray-400">Module // AI revision engine</div><h2 className="mt-8 max-w-5xl text-4xl font-extrabold uppercase leading-[.92] tracking-[-.05em] sm:text-6xl">One confirmed command. One new revision.</h2><div className="mt-16 grid gap-6 lg:grid-cols-3">{[[Sparkles,'Interpret','Review a structured edit proposal before generation.'],[GitBranch,'Revise','Every edit branches into a new immutable object key.'],[ShieldCheck,'Publish','Apply review policy, token protection and output formats.']].map(([Icon,title,copy]: any)=><Cell key={title}><Icon size={20}/><h3 className="mt-8 text-xl font-extrabold uppercase">{title}</h3><p className="mt-4 text-[10px] leading-relaxed text-gray-500">{copy}</p></Cell>)}</div></div></section>
    </main>
    <footer className="grid gap-10 bg-white px-8 py-14 md:grid-cols-3 lg:px-20"><div><div className="flex items-center gap-2 text-xl font-bold"><Braces/>buckets.id</div><p className="mt-5 text-[9px] uppercase text-gray-400">Your storage. Structured image workflows.</p></div><div className="text-[9px] font-bold uppercase leading-8"><a href={API_REFERENCE_URL}>API_REFERENCE</a><br/><Link to="/docs/v1/quickstart">SDK_GUIDES</Link><br/><Link to="/docs/v1/concepts/core-concepts">PROTOCOLS</Link></div><div className="text-[9px] font-bold uppercase leading-8">STATUS_OK<br/><Link to="/docs/v1/security">SECURITY_MD</Link><br/>CONTACT</div></footer>
  </div>
}
