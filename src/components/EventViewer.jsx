import { useState, useEffect, useRef } from 'react'
import { Activity, Zap, ArrowRightLeft, Users, CheckCircle, XCircle, Clock, RefreshCw, Filter, Download } from 'lucide-react'

const EVENT_TYPES = {
  TokensPurchased: { color: '#22c55e', bg: '#0f2010', icon: Zap, label: 'Token Purchase' },
  Transfer:        { color: '#60a5fa', bg: '#0a1628', icon: ArrowRightLeft, label: 'Transfer' },
  MembershipMinted:{ color: '#ffd700', bg: '#131108', icon: Users, label: 'NFT Minted' },
  Approval:        { color: '#a78bfa', bg: '#130f28', icon: CheckCircle, label: 'Approval' },
  SaleStarted:     { color: '#fb923c', bg: '#1a0f08', icon: Activity, label: 'Sale Event' },
}

function randomAddress() {
  return '0x' + [...Array(4)].map(() => Math.floor(Math.random()*0xFFFF).toString(16).padStart(4,'0')).join('') + '...' + Math.floor(Math.random()*0xFFFF).toString(16).padStart(4,'0')
}

function generateEvent(id) {
  const types = Object.keys(EVENT_TYPES)
  const type = types[Math.floor(Math.random() * types.length)]
  const amounts = { TokensPurchased: `${(Math.random()*9000+100).toFixed(0)} GRN`, Transfer: `${(Math.random()*2).toFixed(4)} ETH`, MembershipMinted: `Token #${Math.floor(Math.random()*9000+1000)}`, Approval: `${(Math.random()*10000).toFixed(0)} GRN`, SaleStarted: `Block #${Math.floor(Math.random()*100000+18000000)}` }
  return {
    id,
    type,
    from: randomAddress(),
    to: randomAddress(),
    value: amounts[type],
    txHash: '0x' + [...Array(8)].map(() => Math.floor(Math.random()*0xFFFF).toString(16).padStart(4,'0')).join('').slice(0,8) + '...' + Math.floor(Math.random()*0xFFFF).toString(16).padStart(4,'0'),
    block: Math.floor(Math.random() * 100 + 18942000),
    gas: (Math.random() * 0.002 + 0.0001).toFixed(5),
    timestamp: new Date(),
    status: Math.random() > 0.08 ? 'success' : 'failed',
    confirmations: Math.floor(Math.random() * 24 + 1),
  }
}

const INITIAL_EVENTS = Array.from({ length: 12 }, (_, i) => {
  const e = generateEvent(i + 1)
  e.timestamp = new Date(Date.now() - (12 - i) * 45000)
  return e
})

function timeAgo(date) {
  const s = Math.floor((Date.now() - date) / 1000)
  if (s < 60) return `${s}s ago`
  if (s < 3600) return `${Math.floor(s/60)}m ago`
  return `${Math.floor(s/3600)}h ago`
}

export default function EventViewer({ walletAddress }) {
  const [events, setEvents] = useState(INITIAL_EVENTS)
  const [live, setLive] = useState(true)
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const [newCount, setNewCount] = useState(0)
  const [, forceUpdate] = useState(0)
  const idRef = useRef(INITIAL_EVENTS.length + 1)

  // Live streaming
  useEffect(() => {
    if (!live) return
    const interval = setInterval(() => {
      const e = generateEvent(idRef.current++)
      setEvents(prev => [e, ...prev].slice(0, 50))
      setNewCount(n => n + 1)
      setTimeout(() => setNewCount(n => Math.max(0, n - 1)), 3000)
    }, 3200)
    return () => clearInterval(interval)
  }, [live])

  // Tick for timeAgo updates
  useEffect(() => {
    const t = setInterval(() => forceUpdate(n => n + 1), 10000)
    return () => clearInterval(t)
  }, [])

  const filterTypes = ['All', ...Object.keys(EVENT_TYPES)]
  const filtered = filter === 'All' ? events : events.filter(e => e.type === filter)

  const stats = {
    total: events.length,
    success: events.filter(e => e.status === 'success').length,
    failed: events.filter(e => e.status === 'failed').length,
    types: Object.fromEntries(Object.keys(EVENT_TYPES).map(k => [k, events.filter(e => e.type === k).length]))
  }

  return (
    <div className="animate-fade-in space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#172010] border border-[#253322] flex items-center justify-center">
            <Activity size={20} className="text-[#22c55e]" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Contract Event Viewer</h1>
            <p className="text-sm text-gray-400">Live on-chain activity from smart contracts</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {newCount > 0 && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#172010] border border-[#22c55e]">
              <div className="w-1.5 h-1.5 rounded-full bg-[#22c55e] pulse-green" />
              <span className="text-xs text-[#22c55e] font-mono">+{newCount} new</span>
            </div>
          )}
          <button
            onClick={() => setLive(l => !l)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-all ${
              live ? 'bg-[#172010] border-[#22c55e] text-[#22c55e]' : 'bg-[#111a14] border-[#253322] text-gray-400 hover:text-gray-200'
            }`}
          >
            {live ? <><div className="w-2 h-2 rounded-full bg-[#22c55e] pulse-green" />Live</> : <><RefreshCw size={13} />Paused</>}
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total Events', value: stats.total, color: '#22c55e', icon: Activity },
          { label: 'Success', value: stats.success, color: '#22c55e', icon: CheckCircle },
          { label: 'Failed', value: stats.failed, color: '#f87171', icon: XCircle },
          { label: 'Blocks Watched', value: '~24', color: '#60a5fa', icon: Clock },
        ].map(({ label, value, color, icon: Icon }) => (
          <div key={label} className="bg-[#111a14] border border-[#253322] rounded-xl p-4">
            <Icon size={14} style={{ color }} className="mb-2" />
            <p className="text-xs text-gray-400">{label}</p>
            <p className="font-mono font-bold text-white text-lg">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Event Feed */}
        <div className="lg:col-span-2 space-y-3">
          {/* Filter Bar */}
          <div className="flex gap-2 flex-wrap">
            <Filter size={14} className="text-gray-400 self-center" />
            {filterTypes.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  filter === f ? 'bg-[#172010] border border-[#22c55e] text-[#22c55e]' : 'bg-[#111a14] border border-[#253322] text-gray-400 hover:text-gray-200'
                }`}
              >
                {f === 'All' ? `All (${events.length})` : `${f.replace(/([A-Z])/g, ' $1').trim()} (${stats.types[f] || 0})`}
              </button>
            ))}
          </div>

          {/* Events List */}
          <div className="bg-[#111a14] border border-[#253322] rounded-2xl overflow-hidden">
            <div className="max-h-[520px] overflow-y-auto">
              {filtered.length === 0 && (
                <div className="p-8 text-center text-gray-500 text-sm">No events yet</div>
              )}
              {filtered.map((event, i) => {
                const meta = EVENT_TYPES[event.type]
                const isNew = i === 0 && live
                return (
                  <div
                    key={event.id}
                    onClick={() => setSelected(selected?.id === event.id ? null : event)}
                    className={`flex items-center gap-3 px-4 py-3 border-b border-[#172010] last:border-0 cursor-pointer transition-all hover:bg-[#172010] ${
                      selected?.id === event.id ? 'bg-[#172010]' : ''
                    } ${isNew ? 'animate-fade-in' : ''}`}
                  >
                    {/* Icon */}
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: meta.bg }}>
                      <meta.icon size={14} style={{ color: meta.color }} />
                    </div>

                    {/* Main Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-sm font-medium text-white">{meta.label}</span>
                        <span className="text-xs font-mono px-1.5 py-0.5 rounded" style={{ background: meta.bg, color: meta.color }}>
                          {event.type}
                        </span>
                        {event.status === 'failed' && (
                          <span className="text-xs px-1.5 py-0.5 rounded bg-red-950 text-red-400 border border-red-900">FAILED</span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-400 font-mono truncate">
                        <span>{event.from}</span>
                        <ArrowRightLeft size={10} />
                        <span>{event.to}</span>
                      </div>
                    </div>

                    {/* Right */}
                    <div className="text-right shrink-0">
                      <p className="font-mono text-sm font-semibold text-white">{event.value}</p>
                      <p className="font-mono text-xs text-gray-500">{timeAgo(event.timestamp)}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="space-y-4">
          {/* Selected Event Detail */}
          {selected ? (
            <div className="bg-[#111a14] border border-[#253322] rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-mono text-gray-400">EVENT DETAIL</h3>
                <button onClick={() => setSelected(null)} className="text-xs text-gray-500 hover:text-gray-300">✕ close</button>
              </div>
              {(() => {
                const meta = EVENT_TYPES[selected.type]
                return (
                  <>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: meta.bg }}>
                        <meta.icon size={14} style={{ color: meta.color }} />
                      </div>
                      <div>
                        <p className="text-white font-semibold">{meta.label}</p>
                        <p className="text-xs font-mono" style={{ color: meta.color }}>{selected.type}</p>
                      </div>
                    </div>
                    {[
                      ['Tx Hash', selected.txHash],
                      ['Block', `#${selected.block}`],
                      ['From', selected.from],
                      ['To', selected.to],
                      ['Value', selected.value],
                      ['Gas Used', `${selected.gas} ETH`],
                      ['Confirmations', selected.confirmations],
                      ['Status', selected.status.toUpperCase()],
                      ['Time', selected.timestamp.toLocaleTimeString()],
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between items-start py-2 border-b border-[#172010] last:border-0">
                        <span className="text-xs text-gray-400">{k}</span>
                        <span className={`text-xs font-mono text-right max-w-[60%] break-all ${
                          k === 'Status' ? (selected.status === 'success' ? 'text-[#22c55e]' : 'text-red-400') : 'text-white'
                        }`}>{v}</span>
                      </div>
                    ))}
                  </>
                )
              })()}
            </div>
          ) : (
            <div className="bg-[#111a14] border border-[#253322] rounded-2xl p-5">
              <h3 className="text-sm font-mono text-gray-400 mb-3">EVENT DETAIL</h3>
              <div className="text-center py-6">
                <Activity size={28} className="text-gray-600 mx-auto mb-2" />
                <p className="text-xs text-gray-500">Click any event to see full transaction details</p>
              </div>
            </div>
          )}

          {/* Activity Breakdown */}
          <div className="bg-[#111a14] border border-[#253322] rounded-2xl p-5">
            <h3 className="text-sm font-mono text-gray-400 mb-4">ACTIVITY BREAKDOWN</h3>
            <div className="space-y-3">
              {Object.entries(EVENT_TYPES).map(([type, meta]) => {
                const count = stats.types[type] || 0
                const pct = stats.total > 0 ? ((count / stats.total) * 100).toFixed(0) : 0
                return (
                  <div key={type}>
                    <div className="flex justify-between text-xs mb-1">
                      <span style={{ color: meta.color }}>{meta.label}</span>
                      <span className="font-mono text-gray-400">{count} ({pct}%)</span>
                    </div>
                    <div className="w-full bg-[#172010] rounded-full h-1.5">
                      <div className="h-1.5 rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: meta.color }} />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Contract Info */}
          <div className="bg-[#111a14] border border-[#253322] rounded-2xl p-5">
            <h3 className="text-sm font-mono text-gray-400 mb-3">CONTRACT INFO</h3>
            {[
              ['Token Contract', '0x1234...abcd'],
              ['NFT Contract', '0x5678...efgh'],
              ['Network', 'BSC Testnet'],
              ['Chain ID', '97'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between py-2 border-b border-[#172010] last:border-0">
                <span className="text-xs text-gray-400">{k}</span>
                <span className="text-xs font-mono text-white">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}