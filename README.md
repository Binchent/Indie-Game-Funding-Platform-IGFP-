# Indie Game Funding Platform (IGFP)

Empowering Filipino indie game developers through tokenized revenue shares on Stellar.

## Problem
Indie Filipino game developers often struggle to access traditional funding or venture capital. This lack of financial support prevents high-potential local projects from reaching completion, leaving many talented creators without the resources to compete on a global scale.

## How It Works
1. **Developer Setup:** The game developer sets a funding goal and initializes a Soroban smart contract to manage the investment escrow.
2. **Backer Investment:** Supporters connect their **Freighter Wallet** and invest USDC into the project to support development costs.
3. **Share Issuance:** In exchange for their support, backers receive tokenized "shares" representing a claim on the game's future revenue.
4. **Revenue Share:** Once the game is launched, the smart contract handles the transparent distribution of revenue to all share token holders.

## How It Uses Stellar
- **Soroban Smart Contracts:** The core logic for escrowing investment funds and managing revenue distributions is handled on-chain for 100% transparency.
- **USDC (Classic Asset):** Investments are made in USDC to provide developers with stable capital, avoiding the volatility of other assets.
- **Classic Assets:** Game equity is represented as digital tokens on the Stellar network, allowing for easy distribution and verification.
- **Freighter API:** Used for secure identity verification and signing of investment and payout transactions.
- **Why Stellar?** Stellar's low transaction fees (less than $0.01) and fast 5-second finality make it the perfect platform for micro-investments and automated revenue sharing.

## Track
StellarX Philippines Workshop @ PUP QC

## Tech Stack
- Framework: Next.js (TypeScript)
- Stellar SDK: @stellar/stellar-sdk ^15.1.0
- Wallet API: @stellar/freighter-api ^6.0.1
- Network: Testnet
- Styling: TailwindCSS 4.0 (Indie Dev Modern Dark Theme)

## Setup & Run
To run this project locally, follow these steps:

```bash
# Clone the repository
git clone https://github.com/Binchent/Indie-Game-Funding-Platform-IGFP-.git
cd "Project 3"

# Install dependencies
cd web
npm install

# Deploy Smart Contracts (PowerShell)
# This will set your NEXT_PUBLIC_CONTRACT_ID in web/.env.local
cd ..
.\scripts\deploy.ps1

# Start the development server
cd web
npm run dev
```

## Network Details
- **Network:** Testnet
- **RPC URL:** https://soroban-testnet.stellar.org
- **Passphrase:** Test SDF Network ; September 2015
- **Contract IDs:** Defined in `web/.env.local` after running deployment scripts.

## Team
- Vincent Adolf L. Sablay — @Binchent

## License
MIT
