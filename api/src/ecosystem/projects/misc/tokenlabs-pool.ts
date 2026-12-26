import { ProjectDefinition } from '../project.interface';

export const tokenlabsPool: ProjectDefinition = {
  name: 'TokenLabs Pool',
  layer: 'L1',
  category: 'DeFi',
  subcategory: 'DEX',
  description: 'Liquidity pools by TokenLabs. Used by the TokenLabs swap page to trade IOTA, TLN, vIOTA and other IOTA L1 tokens.',
  addedAt: '2026-12-26',
  urls: [
    { label: 'Website', href: 'https://tokenlabs.network' },
    { label: 'Swap', href: 'https://tokenlabs.network/swap' },
  ],
  teamId: 'tokenlabs',
  match: {
    deployerAddresses: [
      '0x5555679093281ffa85c51c24b55fc45ff0f1bb6a57c0bee2c61eae3d5b54ae7c',
      '0x89a5f5df176776170e46525f8cf8b87beabf9582d8013d6b5c6e72d42964477e',
    ],
    exact: ['pool'],
  },
  attribution: `
On-chain evidence: single-module \`pool\` packages from two TokenLabs wallets. The module name is generic, so the deployers are part of the rule.

- v1 \`0xf1b6e1fb384d4d308aa97722066ab93a801b071552ca647c2f4504c2928079cb\` was published by \`0x89a5f5df176776170e46525f8cf8b87beabf9582d8013d6b5c6e72d42964477e\`. The code of \`tokenlabs.network/swap\` contains this package address.
- v2 and v3 were published by \`0x5555679093281ffa85c51c24b55fc45ff0f1bb6a57c0bee2c61eae3d5b54ae7c\`, the known TokenLabs admin wallet. An upgrade needs the package's \`UpgradeCap\`, so both wallets act for TokenLabs.
`.trim(),
};
