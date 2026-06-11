import { useState } from 'react'
import { Shield, Star, Crown, Lock, CheckCircle, Award, Users, Zap } from 'lucide-react'

const TIERS = [
  {
    id: 'bronze',
    name: 'Bronze',
    icon: Shield,
    color: '#cd7f32',
    bg: '#1a1208',
    border: '#3d2a0a',
    price: '0.05 ETH',
    supply: 5000,
    minted: 4231,
    perks: ['Basic Dashboard Access', 'Community Forum', 'Monthly Newsletter', 'Early Sale Access'],
    tokenId: '#4821',
  },
  {
    id: 'silver',
    name: 'Silver',
    icon: Star,
    color: '#c0c0c0',
    bg: '#111418',
    border: '#2a2f38',
    price: '0.2 ETH',
    supply: 2000,
    minted: 1456,
    perks: ['All Bronze Perks', 'Advanced Analytics', 'Priority Support', 'Governance Voting', '5% Fee Discount'],
    tokenId: null,
  },
  {
    id: 'gold',
    name: 'Gold',
    icon: Crown,
    color: '#ffd700',
    bg: '#131108',
    border: '#3d3600',
    price: '0.5 ETH',
    supply: 500,
    minted: 312,
    perks: ['All Silver Perks', 'Private Alpha Access', 'Direct Dev Chat', '15% Fee Discount', 'Revenue Share', 'Whitelist Guaranteed'],
    tokenId: null,
  },
]

const MOCK_OWNED = {
  bronze: { owned: true, tokenId: '#4821', since: 'Jan 2025', expires: 'Jan 2026', active: true },
  silver: { owned: false },
  gold:   { owned: false },
}

export default function NFTMembership({ walletAddress }) {
  const [owned, setOwned] = useState(MOCK_OWNED)
  const [minting, setMinting] = useState(null)
  const [mintSuccess, setMintSuccess] = useState(null)
  const [activeDetail, setActiveDetail] = useState('bronze')

  const handleMint = async (tierId) => {
    if (!walletAddress) return
    setMinting(tierId)
    await new Promise(r => setTimeout(r, 2200))
    const newTokenId = '#' + Math.floor(1000 + Math.random() * 8999)
    setOwned(prev => ({
      ...prev,
      [tierId]: { owned: true, tokenId: newTokenId, since: 'Jun 2026', expires: 'Jun 2027', active: true }
    }))
    setMinting(null)
    setMintSuccess(tierId)
    setTimeout(() => setMintSuccess(null), 4000)
  }

  const activeTier = TIERS.find(t => t.id === activeDetail)
  const ownedTiers = TIERS.filter(t => owned[t.id]?.owned)

  return (
    <div className="animate-fade-in space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#172010] border border-[#253322] flex items-center justify-center">
          <Award size={20} className="text-[#22c55e]" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">NFT Membership</h1>
          <p className="text-sm text-gray-400">Tiered access NFTs — own your membership on-chain</p>
        </div>
        {ownedTiers.length > 0 && (
          <div className="ml-auto flex items-center gap-2 bg-[#172010] border border-[#22c55e] rounded-xl px-3 py-2">
            <CheckCircle size={14} className="text-[#22c55e]" />
            <span className="text-xs text-[#22c55e] font-mono">{ownedTiers.length} NFT{ownedTiers.length > 1 ? 's' : ''} Owned</span>
          </div>
        )}
      </div>

      {/* Owned Badge Strip */}
      {ownedTiers.length > 0 && (
        <div className="flex gap-3 flex-wrap">
          {ownedTiers.map(t => {
            const Info = owned[t.id]
            return (
              <div key={t.id} className="flex items-center gap-2 px-4 py-2 rounded-xl border"
                style={{ background: t.bg, borderColor: t.border }}>
                <t.icon size={14} style={{ color: t.color }} />
                <span className="text-xs font-mono" style={{ color: t.color }}>{t.name} Member</span>
                <span className="text-xs text-gray-500 font-mono">{Info.tokenId}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
                <span className="text-xs text-[#22c55e]">Active</span>
              </div>
            )
          })}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tier Cards */}
        <div className="space-y-4">
          {TIERS.map(tier => {
            const Info = owned[tier.id]
            const mintPct = ((tier.minted / tier.supply) * 100).toFixed(0)
            return (
              <div
                key={tier.id}
                onClick={() => setActiveDetail(tier.id)}
                className="cursor-pointer rounded-2xl p-4 border transition-all duration-200"
                style={{
                  background: activeDetail === tier.id ? tier.bg : '#111a14',
                  borderColor: activeDetail === tier.id ? tier.color : '#253322',
                  boxShadow: activeDetail === tier.id ? `0 0 0 1px ${tier.color}22` : 'none'
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <tier.icon size={18} style={{ color: tier.color }} />
                    <span className="font-semibold text-white">{tier.name}</span>
                    {Info.owned && (
                      <span className="text-xs px-2 py-0.5 rounded-full font-mono"
                        style={{ background: tier.bg, color: tier.color, border: `1px solid ${tier.border}` }}>
                        OWNED
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-sm font-bold" style={{ color: tier.color }}>{tier.price}</span>
                </div>
                <div className="w-full bg-[#0a0f0d] rounded-full h-1.5 mb-2">
                  <div className="h-1.5 rounded-full transition-all" style={{ width: `${mintPct}%`, background: tier.color }} />
                </div>
                <div className="flex justify-between text-xs text-gray-500 font-mono">
                  <span>{tier.minted.toLocaleString()} minted</span>
                  <span>{tier.supply.toLocaleString()} max</span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Detail Panel */}
        <div className="lg:col-span-2 space-y-4">
          {/* NFT Card Visual */}
          <div className="rounded-2xl border p-6 relative overflow-hidden"
            style={{ background: activeTier.bg, borderColor: activeTier.border }}>
            <div className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-5"
              style={{ background: activeTier.color, transform: 'translate(30%, -30%)' }} />
            <div className="relative z-10">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <activeTier.icon size={24} style={{ color: activeTier.color }} />
                    <span className="text-2xl font-bold text-white">{activeTier.name} Membership</span>
                  </div>
                  <p className="text-sm text-gray-400 font-mono">Web3Dashboard NFT Collection</p>
                </div>
                {owned[activeTier.id]?.owned ? (
                  <div className="text-right">
                    <div className="text-xs text-gray-400 font-mono">Token ID</div>
                    <div className="font-mono font-bold" style={{ color: activeTier.color }}>
                      {owned[activeTier.id].tokenId}
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#111a14] border border-[#253322]">
                    <Lock size={12} className="text-gray-400" />
                    <span className="text-xs text-gray-400">Not Owned</span>
                  </div>
                )}
              </div>

              {/* Perks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                {activeTier.perks.map(perk => (
                  <div key={perk} className="flex items-center gap-2">
                    <CheckCircle size={13} style={{ color: activeTier.color }} />
                    <span className="text-sm text-gray-300">{perk}</span>
                  </div>
                ))}
              </div>

              {/* Ownership Info */}
              {owned[activeTier.id]?.owned ? (
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {[
                    ['Status', 'Active ✓'],
                    ['Since', owned[activeTier.id].since],
                    ['Expires', owned[activeTier.id].expires],
                  ].map(([label, val]) => (
                    <div key={label} className="bg-[#0a0f0d] rounded-xl p-3 border border-[#253322]">
                      <p className="text-xs text-gray-400 mb-1">{label}</p>
                      <p className="text-sm font-mono font-semibold" style={{ color: activeTier.color }}>{val}</p>
                    </div>
                  ))}
                </div>
              ) : null}

              {/* Mint Button */}
              {owned[activeTier.id]?.owned ? (
                <div className="flex items-center gap-2 px-4 py-3 rounded-xl border"
                  style={{ background: '#0a0f0d', borderColor: activeTier.color + '44' }}>
                  <Shield size={15} style={{ color: activeTier.color }} />
                  <span className="text-sm font-semibold" style={{ color: activeTier.color }}>
                    Premium Access Granted — {activeTier.name} Member
                  </span>
                </div>
              ) : (
                <button
                  onClick={() => handleMint(activeTier.id)}
                  disabled={!walletAddress || minting === activeTier.id}
                  className="w-full py-3 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{ background: activeTier.color, color: '#000' }}
                >
                  {minting === activeTier.id ? (
                    <>
                      <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full spinner" />
                      Minting NFT...
                    </>
                  ) : (
                    <>
                      <Zap size={15} />
                      {walletAddress ? `Mint ${activeTier.name} — ${activeTier.price}` : 'Connect Wallet to Mint'}
                    </>
                  )}
                </button>
              )}

              {mintSuccess === activeTier.id && (
                <div className="mt-3 flex items-center gap-2 px-4 py-3 rounded-xl border border-[#22c55e] bg-[#0a0f0d]">
                  <CheckCircle size={14} className="text-[#22c55e]" />
                  <span className="text-sm text-[#22c55e]">NFT Minted Successfully! Check your wallet.</span>
                </div>
              )}
            </div>
          </div>

          {/* Supply Stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Total Supply', value: activeTier.supply.toLocaleString(), icon: Users },
              { label: 'Already Minted', value: activeTier.minted.toLocaleString(), icon: CheckCircle },
              { label: 'Remaining', value: (activeTier.supply - activeTier.minted).toLocaleString(), icon: Zap },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="bg-[#111a14] border border-[#253322] rounded-xl p-4">
                <Icon size={14} className="text-[#22c55e] mb-2" />
                <p className="text-xs text-gray-400">{label}</p>
                <p className="font-mono font-bold text-white">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}