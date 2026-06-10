# Indie Game Funding Platform (IGFP)

## Idea
- **Track:** DeFi & Social Impact
- **Idea #:** 
- **One-liner:** Empowering Filipino indie game developers through tokenized revenue shares on Stellar.

## Problem
Indie Filipino game developers often struggle to access traditional funding or venture capital. This lack of financial support prevents high-potential local projects from reaching completion, leaving many talented creators without the resources to compete on a global scale.

## Solution
Issue game "shares" as tokens; backers invest USDC and receive a revenue share. This creates a transparent, trustless bridge between creators and their community.

## How it uses Stellar
- **Soroban Smart Contracts:** The core logic for escrowing investment funds and tracking revenue share eligibility is handled on-chain.
- **Classic Assets:** Game shares are issued as tokens on the Stellar network for easy distribution.
- **USDC Integration:** Used for stable value investments to avoid crypto volatility.
- **Freighter API:** Used for secure identity verification and transaction signing.

## What works in the demo
- [x] Connect wallet (Freighter, testnet)
- [x] View project funding state and milestones
- [x] Invest USDC into the game funding contract
- [x] Real-time balance updates and transaction tracking

## Setup / run
- Network: **testnet**
- `.\scripts\deploy.ps1` to deploy contract
- `.\dev.ps1` to start frontend
...
## Demo
- 2–4 min video link: (Pending)
- Public repo link: (Pending)

## Submission checklist
- [x] Public GitHub repo with a license (MIT)
- [x] README explains problem, Stellar usage, and setup
- [ ] Demo video (2–4 min)
- [x] Submitted via the workshop's official GitHub issue template
