import { Team } from '../team.interface';

export const realMarkets: Team = {
  id: 'real-markets',
  name: 'REAL Markets',
  description: 'Operates REAL, a perpetual futures exchange on IOTA L1 with USDT0 collateral.',
  urls: [
    { label: 'Website', href: 'https://real.xyz' },
    { label: 'Docs', href: 'https://docs.real.xyz' },
    { label: 'Twitter/X', href: 'https://x.com/realx' },
  ],
  deployers: [
    { address: '0xd438aac7a34a54e96c9c9095c9868d0bc0fd4eaa064e44af96fc0867cc493f39', network: 'mainnet' },
    { address: '0x6d63e1228f28cd9ca943ffd99dc573dd27046ea5ee203675f43aa75350ee537f', network: 'mainnet' },
    { address: '0x1c2c1419c3707401c65a8a8e8407e474882822c396978c94b60592560425677e', network: 'mainnet' },
  ],
  logo: '/logos/real-markets.png',
  attribution: `
Checked on 2026-12-26 against REAL's own public API and IOTA mainnet.

- REAL's indexer (\`indexer.api.real.xyz/api/v1/markets\`) publishes the on-chain ID of every market. All 13 \`market_v2::Market\` objects of package \`0xe92eb206a2a10973e0f29a094d7264de3b80a866d860a85e6ad4927686f61bc8\` are in that list.
- That package was published by \`0xd438aac7a34a54e96c9c9095c9868d0bc0fd4eaa064e44af96fc0867cc493f39\` on 2026-09-23, together with 18 others.
- \`0x6d63e1228f28cd9ca943ffd99dc573dd27046ea5ee203675f43aa75350ee537f\` (2026-11-09) and \`0x1c2c1419c3707401c65a8a8e8407e474882822c396978c94b60592560425677e\` (2026-12-17) published upgrades of the same packages. An upgrade needs the package's \`UpgradeCap\`, so both wallets act for the same team.

Not included: \`0xb4a13f70b7ebf8cd1ba3d453505757f0302bd133528db935eb6bce8cceed0a23\` and \`0xf038e6e9d38ab4ab6519f9d361bc1676e14adb4cf5a9312f95dc342f1ffe5290\` run a second instance with the same module names. Its markets are not in REAL's list, so its owner is unconfirmed.
`.trim(),
};
