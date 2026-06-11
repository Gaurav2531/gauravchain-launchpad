# GauravChain Launchpad

A modern Web3 dashboard demonstrating a token sale interface, NFT membership system, and smart contract activity viewer.

## Overview

GauravChain Launchpad is a React-based Web3 dashboard built to demonstrate blockchain product UI workflows. The project includes a mock token sale interface, NFT membership visualization system, and smart contract event monitoring dashboard.

The application is designed with a modular architecture that can easily be extended to integrate with deployed smart contracts through ethers.js.

---

## Features

### 1. Token Sale Interface

* Token purchase simulation
* Token sale progress tracking
* Purchase statistics
* Purchase history display
* Wallet connection UI
* Real-time token calculations

### 2. NFT Membership System

* Multiple membership tiers
* NFT ownership visualization
* Membership status indicators
* Premium access indicators
* Minted supply tracking
* Membership benefits display

### 3. Smart Contract Event Viewer

* Contract event monitoring
* Transaction activity feed
* Event filtering
* Success and failure status indicators
* Contract interaction logs
* Activity analytics dashboard

---

## Project Structure

```bash
web3-dashboard/
│
├── contracts/
│   ├── GauravToken.sol
│   └── GauravGenesisPass.sol
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── TokenSale.jsx
│   │   ├── NFTMembership.jsx
│   │   └── EventViewer.jsx
│   │
│   ├── data/
│   │   ├── mockEvents.js
│   │   └── membershipData.js
│   │
│   ├── assets/
│   │   ├── nft/
│   │   └── logos/
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── README.md
└── package.json
```

---

## Technology Stack

* React
* Vite
* JavaScript
* Tailwind CSS
* Ethers.js
* Solidity
* Lucide React

---

## Smart Contracts

### GauravToken

A simple token sale contract used to demonstrate token purchasing interactions.

### GauravGenesisPass

A membership NFT contract supporting multiple membership tiers and ownership states.

---

## Assignment Requirements Covered

### Token Sale Interface Mock Integration

✔ Token purchase flow

✔ Smart contract integration structure

✔ Interactive purchase interface

✔ Transaction feedback

---

### NFT Membership Display System

✔ Membership tiers

✔ NFT ownership states

✔ Subscription status

✔ Premium access indicators

---

### Smart Contract Event Viewer

✔ Contract events

✔ Transaction activity

✔ Interaction logs

✔ Status updates

---

## Getting Started

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Build production version:

```bash
npm run build
```

Preview build:

```bash
npm run preview
```

---

## Future Improvements

* Real smart contract deployment
* Sepolia / BSC testnet integration
* Live event streaming
* ERC20 token implementation
* ERC721 NFT implementation
* Wallet authentication
* User portfolio dashboard

---

## Author

Gaurav Patil

Blockchain & Smart Contract Developer
