import { useState } from 'react'
import Navbar from './components/Navbar'
import TokenSale from './components/TokenSale'
import NFTMembership from './components/NFTMembership'
import EventViewer from './components/EventViewer'

export default function App() {
  const [activeTab, setActiveTab] = useState('token')
  const [walletAddress, setWalletAddress] = useState(null)
  const [walletBalance, setWalletBalance] = useState(null)

  const connectWallet = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
        setWalletAddress(accounts[0])
        const { ethers } = await import('ethers')
        const provider = new ethers.BrowserProvider(window.ethereum)
        const balance = await provider.getBalance(accounts[0])
        setWalletBalance(ethers.formatEther(balance).slice(0, 6))
      } catch (err) {
        console.error(err)
      }
    } else {
      // Mock wallet for demo
      setWalletAddress('0xMock...A1B2C3')
      setWalletBalance('4.2069')
    }
  }

  const disconnectWallet = () => {
    setWalletAddress(null)
    setWalletBalance(null)
  }

  return (
    <div className="min-h-screen bg-[#0a0f0d]">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        walletAddress={walletAddress}
        walletBalance={walletBalance}
        connectWallet={connectWallet}
        disconnectWallet={disconnectWallet}
      />
      <main className="max-w-6xl mx-auto px-4 py-8">
        {activeTab === 'token' && <TokenSale walletAddress={walletAddress} />}
        {activeTab === 'nft' && <NFTMembership walletAddress={walletAddress} />}
        {activeTab === 'events' && <EventViewer walletAddress={walletAddress} />}
      </main>
    </div>
  )
}