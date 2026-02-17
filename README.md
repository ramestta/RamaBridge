# 🌉 RamaBridge - Plasma & PoS Bridge Portal

A beautiful, futuristic cross-chain bridge application built with Next.js 14, TypeScript, and Tailwind CSS. Transfer assets seamlessly between networks using Plasma and PoS bridge technology.

![RamaBridge](https://img.shields.io/badge/RamaBridge-v1.0.0-purple)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-cyan)

## ✨ Features

### 🌐 Multi-Page Portal
- **Bridge** - Transfer assets with Plasma or PoS bridges
- **Portfolio** - View and manage your cross-chain assets
- **Transactions** - Track all bridge transaction history
- **Stake** - Earn rewards by staking tokens
- **Faucet** - Get testnet tokens for development

### 🎨 Beautiful UI/UX
- Futuristic glassmorphism design
- Smooth animations with Framer Motion
- Responsive layout for all devices
- Dynamic gradients and glow effects
- Interactive hover states

### 🔗 Bridge Types
- **PoS Bridge** - Faster transfers with checkpoint-based security (~30 min)
- **Plasma Bridge** - Lower fees with 7-day challenge period (~3 hours)

### 🔐 Web3 Integration
- MetaMask wallet connection
- Multi-chain support
- Real-time balance updates
- Network switching

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- MetaMask or compatible Web3 wallet

### Installation

1. **Install dependencies**
```bash
npm install
```

2. **Run development server**
```bash
npm run dev
```

3. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
RamaBridge/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # Root layout with navbar/footer
│   ├── page.tsx             # Home page (Bridge)
│   ├── portfolio/           # Portfolio page
│   ├── transactions/        # Transactions page
│   ├── stake/               # Staking page
│   ├── faucet/              # Faucet page
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── Navbar.tsx           # Navigation header
│   ├── Footer.tsx           # Footer component
│   ├── Hero.tsx             # Hero section
│   ├── BridgeInterface.tsx  # Main bridge interface
│   └── Stats.tsx            # Statistics display
├── store/                   # State management (Zustand)
│   ├── walletStore.ts       # Wallet connection state
│   └── bridgeStore.ts       # Bridge transactions state
├── public/                  # Static assets
├── tailwind.config.ts       # Tailwind configuration
├── next.config.js           # Next.js configuration
└── package.json             # Dependencies
```

## 🎨 Design Features

### Color Scheme
- **Primary Purple**: `#8B5CF6`
- **Primary Blue**: `#3B82F6`
- **Cyan Accent**: `#06B6D4`
- **Pink Accent**: `#EC4899`

### Custom Effects
- Glassmorphism cards
- Animated gradients
- Glow effects on hover
- Floating animations
- Smooth page transitions

## 🔧 Technologies Used

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Web3**: Ethers.js v6
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

## 📦 Key Dependencies

```json
{
  "next": "^14.1.0",
  "react": "^18.2.0",
  "ethers": "^6.10.0",
  "framer-motion": "^11.0.3",
  "zustand": "^4.5.0",
  "tailwindcss": "^3.4.1",
  "lucide-react": "^0.323.0",
  "react-hot-toast": "^2.4.1"
}
```

## 🌟 Pages Overview

### 1. Bridge (Home)
- Select bridge type (PoS or Plasma)
- Enter amount and select token
- View estimated fees and time
- Execute cross-chain transfers

### 2. Portfolio
- View all your cross-chain assets
- Track portfolio value
- Recent activity feed
- Asset performance metrics

### 3. Transactions
- Complete transaction history
- Filter by status (pending, completed, failed)
- Search by token or hash
- View transaction details

### 4. Stake
- Multiple staking plans (30d to 365d)
- Dynamic APY calculation
- Active stakes management
- Rewards tracking

### 5. Faucet
- Get testnet tokens
- 24-hour cooldown period
- Multiple token support
- Recent claims history

## 🛠️ Development

### Environment Variables
Create a `.env.local` file:

```env
NEXT_PUBLIC_ETHEREUM_RPC=your_ethereum_rpc
NEXT_PUBLIC_RAMESTTA_RPC=your_ramestta_rpc
NEXT_PUBLIC_BRIDGE_CONTRACT=your_bridge_contract_address
```

### Code Style
- TypeScript strict mode enabled
- ESLint configuration included
- Tailwind CSS for all styling
- Component-based architecture

## 🚀 Deployment

### Vercel (Recommended)
```bash
vercel deploy
```

### Other Platforms
```bash
npm run build
```
Deploy the `.next` folder to your hosting platform.

## 🔮 Future Enhancements

- [ ] Multi-language support
- [ ] NFT bridge functionality
- [ ] Advanced analytics dashboard
- [ ] Governance features
- [ ] Mobile app (React Native)
- [ ] Advanced charting
- [ ] Social features

## 📄 License

MIT License - feel free to use this project for your own purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For questions or support, please visit [ramabridge.com](https://ramabridge.com)

---

Built with ❤️ for the blockchain community
