import { ProjectDefinition } from '../project.interface';

export const pythLazer: ProjectDefinition = {
  name: 'Pyth Lazer',
  layer: 'L1',
  category: 'Oracle',
  subcategory: 'Price Feed',
  description: 'Low-latency price feeds from Pyth Network, now sold as Pyth Pro. Apps pass a signed price update into their own transaction and this contract verifies it on-chain.',
  addedAt: '2026-12-26',
  urls: [
    { label: 'Website', href: 'https://pyth.network' },
    { label: 'IOTA docs', href: 'https://docs.pyth.network/pro/use-prices-on-blockchain/iota' },
    { label: 'Contract addresses', href: 'https://docs.pyth.network/pro/contract-addresses' },
  ],
  teamId: 'wormhole-foundation',
  logo: '/logos/pyth.png',
  match: {
    deployerAddresses: ['0x610a7c8f0e7cb73d3c93d1b4919de1b76fc30a8efa8e967ccdbb1f7862ee6d27'],
    all: ['pyth_lazer'],
  },
  attribution: `
On-chain evidence: Move package with module \`pyth_lazer\`, published by the deployer that also ships Pyth Oracle and Wormhole on IOTA.

Pyth's contract address page (\`docs.pyth.network/pro/contract-addresses\`) lists the IOTA mainnet package verbatim: \`0x8aa43bd5c14eac8de636e2106f53a1cc9dc2bc0e1a1ad51c9846a0b167552e29\`.

The deployer is part of the rule because apps that consume the feed can ship their own \`pyth_lazer\` module.
`.trim(),
};
