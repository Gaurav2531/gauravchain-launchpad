import { Wallet, Zap, Image, Activity } from 'lucide-react'

export default function Navbar({ activeTab, setActiveTab, walletAddress, walletBalance, connectWallet, disconnectWallet }) {
  const tabs = [
    { id: 'token', label: 'Token Sale', icon: Zap },
    { id: 'nft', label: 'NFT Membership', icon: Image },
    { id: 'events', label: 'Event Viewer', icon: Activity },
  ]

  return (
    <nav className="border-b border-[#253322] bg-[#0a0f0d] sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#22c55e] flex items-center justify-center">
              <Zap size={16} className="text-black" />
            </div>
            <span className="font-mono font-bold text-[#22c55e] text-lg tracking-tight">Web3Dashboard</span>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-1">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTab === id
                    ? 'bg-[#172010] text-[#22c55e] border border-[#253322]'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-[#111a14]'
                }`}
              >
                <Icon size={15} />
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </div>

          {/* Wallet */}
          <div>
            {walletAddress ? (
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex flex-col items-end">
                  <span className="text-xs text-gray-400 font-mono">
                    {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
                  </span>
                  <span className="text-xs text-[#22c55e] font-mono">{walletBalance} ETH</span>
                </div>
                <button
                  onClick={disconnectWallet}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#172010] border border-[#253322] text-[#22c55e] text-sm hover:bg-[#1e2b1a] transition-all"
                >
                  <div className="w-2 h-2 rounded-full bg-[#22c55e] pulse-green" />
                  Connected
                </button>
              </div>
            ) : (
              <button
                onClick={connectWallet}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#22c55e] text-black text-sm font-semibold hover:bg-[#16a34a] transition-all"
              >
                <Wallet size={15} />
                Connect Wallet
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}