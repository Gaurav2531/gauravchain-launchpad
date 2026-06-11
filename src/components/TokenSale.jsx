import { useState, useEffect } from 'react'
import { Zap, TrendingUp, ShoppingCart, CheckCircle, AlertCircle, Clock } from 'lucide-react'

const MOCK_CONTRACT = {
  address: '0x1234...abcd',
  totalSupply: 10000000,
  sold: 6843200,
  pricePerToken: 0.0001,
  minPurchase: 100,
  maxPurchase: 50000,
}

export default function TokenSale({ walletAddress }) {
  const [amount, setAmount] = useState('')
  const [status, setStatus] = useState(null) // null | 'pending' | 'success' | 'error'
  const [txHash, setTxHash] = useState(null)
  const [transactions, setTransactions] = useState([
    { hash: '0xabc1...f001', amount: 5000, eth: '0.5000', time: '2 min ago', status: 'success' },
    { hash: '0xabc2...f002', amount: 1200, eth: '0.1200', time: '8 min ago', status: 'success' },
    { hash: '0xabc3...f003', amount: 8000, eth: '0.8000', time: '15 min ago', status: 'success' },
  ])

  const soldPercent = ((MOCK_CONTRACT.sold / MOCK_CONTRACT.totalSupply) * 100).toFixed(1)
  const ethCost = amount ? (amount * MOCK_CONTRACT.pricePerToken).toFixed(4) : '0.0000'

  const handleBuy = async () => {
    if (!amount || amount < MOCK_CONTRACT.minPurchase) return
    setStatus('pending')
    setTxHash(null)

    await new Promise(r => setTimeout(r, 2000))

    const hash = '0x' + Math.random().toString(16).slice(2, 10) + '...' + Math.random().toString(16).slice(2, 6)
    setTxHash(hash)
    setStatus('success')

    setTransactions(prev => [{
      hash,
      amount: parseInt(amount),
      eth: ethCost,
      time: 'just now',
      status: 'success'
    }, ...prev.slice(0, 4)])

    setTimeout(() => setStatus(null), 4000)
  }

  return (
    <div className="animate-fade-in space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#172010] border border-[#253322] flex items-center justify-center">
          <Zap size={20} className="text-[#22c55e]" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">Token Sale</h1>
          <p className="text-sm text-gray-400">Purchase GRN tokens directly from the smart contract</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Stats */}
        <div className="lg:col-span-2 space-y-4">
          {/* Sale Progress */}
          <div className="bg-[#111a14] border border-[#253322] rounded-2xl p-6">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm text-gray-400 font-mono">SALE PROGRESS</span>
              <span className="text-sm font-mono text-[#22c55e]">{soldPercent}%</span>
            </div>
            <div className="w-full bg-[#172010] rounded-full h-3 mb-4">
              <div
                className="bg-gradient-to-r from-[#16a34a] to-[#4ade80] h-3 rounded-full transition-all duration-1000"
                style={{ width: `${soldPercent}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-gray-500 font-mono">
              <span>{(MOCK_CONTRACT.sold / 1000000).toFixed(2)}M sold</span>
              <span>{(MOCK_CONTRACT.totalSupply / 1000000)}M total</span>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 mt-6">
              {[
                { label: 'Token Price', value: `${MOCK_CONTRACT.pricePerToken} ETH`, icon: TrendingUp },
                { label: 'Tokens Sold', value: `${(MOCK_CONTRACT.sold/1000000).toFixed(2)}M`, icon: ShoppingCart },
                { label: 'Remaining', value: `${((MOCK_CONTRACT.totalSupply - MOCK_CONTRACT.sold)/1000000).toFixed(2)}M`, icon: Clock },
              ].map(({ label, value, icon: Icon }) => (
                <div key={label} className="bg-[#172010] rounded-xl p-4 border border-[#253322]">
                  <Icon size={16} className="text-[#22c55e] mb-2" />
                  <p className="text-xs text-gray-400 mb-1">{label}</p>
                  <p className="font-mono font-semibold text-white text-sm">{value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="bg-[#111a14] border border-[#253322] rounded-2xl p-6">
            <h3 className="text-sm font-mono text-gray-400 mb-4">RECENT PURCHASES</h3>
            <div className="space-y-3">
              {transactions.map((tx, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-[#172010] last:border-0">
                  <div className="flex items-center gap-3">
                    <CheckCircle size={14} className="text-[#22c55e]" />
                    <span className="font-mono text-xs text-gray-400">{tx.hash}</span>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-sm text-white">{tx.amount.toLocaleString()} GRN</p>
                    <p className="font-mono text-xs text-gray-500">{tx.eth} ETH · {tx.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Buy Panel */}
        <div className="bg-[#111a14] border border-[#253322] rounded-2xl p-6 h-fit">
          <h3 className="text-sm font-mono text-gray-400 mb-4">BUY GRN TOKENS</h3>

          <div className="space-y-4">
            <div>
              <label className="text-xs text-gray-400 mb-2 block">Amount (GRN)</label>
              <input
                type="number"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                placeholder="Min 100"
                className="w-full bg-[#172010] border border-[#253322] rounded-xl px-4 py-3 font-mono text-white text-sm focus:outline-none focus:border-[#22c55e] transition-colors"
              />
            </div>

            <div className="bg-[#172010] rounded-xl p-3 border border-[#253322]">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-400">You pay</span>
                <span className="font-mono text-white">{ethCost} ETH</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-400">You receive</span>
                <span className="font-mono text-[#22c55e]">{amount || 0} GRN</span>
              </div>
            </div>

            {/* Presets */}
            <div className="grid grid-cols-3 gap-2">
              {[500, 1000, 5000].map(v => (
                <button
                  key={v}
                  onClick={() => setAmount(v)}
                  className="py-2 rounded-lg bg-[#172010] border border-[#253322] text-xs font-mono text-gray-300 hover:border-[#22c55e] hover:text-[#22c55e] transition-all"
                >
                  {v.toLocaleString()}
                </button>
              ))}
            </div>

            <button
              onClick={handleBuy}
              disabled={!walletAddress || status === 'pending' || !amount}
              className="w-full py-3 rounded-xl bg-[#22c55e] text-black font-semibold text-sm hover:bg-[#16a34a] disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
            >
              {status === 'pending' ? (
                <>
                  <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full spinner" />
                  Confirming...
                </>
              ) : (
                <>
                  <ShoppingCart size={15} />
                  {walletAddress ? 'Buy Tokens' : 'Connect Wallet First'}
                </>
              )}
            </button>

            {/* Status Messages */}
            {status === 'success' && (
              <div className="flex items-start gap-2 bg-[#172010] border border-[#22c55e] rounded-xl p-3">
                <CheckCircle size={14} className="text-[#22c55e] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-[#22c55e] font-semibold">Purchase Successful!</p>
                  <p className="text-xs text-gray-400 font-mono mt-1">{txHash}</p>
                </div>
              </div>
            )}

            {!walletAddress && (
              <div className="flex items-center gap-2 bg-[#172010] border border-[#253322] rounded-xl p-3">
                <AlertCircle size={14} className="text-yellow-500" />
                <p className="text-xs text-gray-400">Connect your wallet to purchase tokens</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}