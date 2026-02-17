# 🚀 Quick Start Guide - RamaBridge

Get your RamaBridge portal up and running in minutes!

## 📋 Prerequisites

Before you begin, ensure you have:
- ✅ **Node.js 18+** installed ([Download](https://nodejs.org/))
- ✅ **npm** or **yarn** package manager
- ✅ **MetaMask** or compatible Web3 wallet ([Download](https://metamask.io/))
- ✅ A code editor like VS Code (optional)

## ⚡ Installation Steps

### 1. Navigate to the project directory
```bash
cd "/Users/dev/Downloads/Blockchain/Ramestta V1/RamaBridge"
```

### 2. Install dependencies (Already completed!)
```bash
npm install
```

### 3. Start the development server (Already running!)
```bash
npm run dev
```

### 4. Open your browser
Navigate to: **http://localhost:3000**

## 🎨 Project Features

### Pages Available:
1. **🌉 Bridge** (/) - Transfer assets between networks
2. **💼 Portfolio** (/portfolio) - View your assets
3. **📊 Transactions** (/transactions) - Track transaction history
4. **💎 Stake** (/stake) - Earn rewards by staking
5. **💧 Faucet** (/faucet) - Get testnet tokens

## 🔧 Configuration

### Environment Variables (Optional)
Create a `.env.local` file from `.env.example`:
```bash
cp .env.example .env.local
```

Then edit with your values:
```env
NEXT_PUBLIC_ETHEREUM_RPC=your_rpc_url
NEXT_PUBLIC_RAMESTTA_RPC=your_rpc_url
NEXT_PUBLIC_BRIDGE_CONTRACT=your_contract_address
```

## 🌟 Key Features

### Bridge Types:
- **PoS Bridge**: Fast transfers (~30 min), higher fees
- **Plasma Bridge**: Slower transfers (~3 hours), lower fees

### Supported Tokens:
- RAMA (Ramestta)
- ETH (Ethereum)
- USDT (Tether)
- USDC (USD Coin)

## 📱 Using the Application

### Step 1: Connect Your Wallet
Click **"Connect Wallet"** in the top right corner

### Step 2: Select Bridge Type
Choose between PoS or Plasma bridge

### Step 3: Enter Details
- Select source and destination networks
- Choose token
- Enter amount

### Step 4: Confirm Transaction
Review details and click **"Transfer"**

## 🛠️ Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 📂 Project Structure

```
RamaBridge/
├── app/              # Next.js pages
├── components/       # React components
├── store/           # State management
├── types/           # TypeScript types
├── utils/           # Utility functions
└── public/          # Static assets
```

## 🎯 Next Steps

1. **Customize Branding**: Update colors in `tailwind.config.ts`
2. **Add Contract Logic**: Implement actual smart contract interactions in stores
3. **Configure Networks**: Set up your blockchain networks in `utils/constants.ts`
4. **Deploy**: Deploy to Vercel, Netlify, or your preferred host

## 🐛 Troubleshooting

### Port 3000 already in use?
```bash
# Use a different port
PORT=3001 npm run dev
```

### Dependencies not installing?
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build errors?
```bash
# Clean Next.js cache
rm -rf .next
npm run dev
```

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Ethers.js](https://docs.ethers.org/)
- [Framer Motion](https://www.framer.com/motion/)

## 🎉 You're All Set!

Your RamaBridge portal is now running at **http://localhost:3000**

Enjoy building your cross-chain bridge! 🚀
