import { ProjectDefinition } from '../project.interface';

export const realMarkets: ProjectDefinition = {
  name: 'REAL Markets',
  layer: 'L1',
  category: 'DeFi',
  subcategory: 'Perpetuals',
  description: 'Perpetual futures exchange on IOTA L1 with USDT0 as collateral. Lists crypto and stock markets (e.g. BTC-USDT, NVDA-USDT) and settles trades on-chain through a sequencer.',
  addedAt: '2026-12-26',
  urls: [
    { label: 'Website', href: 'https://real.xyz' },
    { label: 'App', href: 'https://app.real.xyz' },
    { label: 'Docs', href: 'https://docs.real.xyz' },
  ],
  teamId: 'real-markets',
  match: {
    deployerAddresses: [
      '0xd438aac7a34a54e96c9c9095c9868d0bc0fd4eaa064e44af96fc0867cc493f39',
      '0x6d63e1228f28cd9ca943ffd99dc573dd27046ea5ee203675f43aa75350ee537f',
      '0x1c2c1419c3707401c65a8a8e8407e474882822c396978c94b60592560425677e',
    ],
  },
  attribution: `
On-chain evidence: every package published by REAL Markets' three deployers. See the team entry for how the wallets were tied to the brand.

The exchange core is package \`0xe92eb206a2a10973e0f29a094d7264de3b80a866d860a85e6ad4927686f61bc8\` (modules \`account, admin, collateral, events, exchange, fee, insurance, market_v2, version, withdraw\`), published 2026-09-23.
`.trim(),
};
