import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { EcosystemService } from './ecosystem.service';
import { ALL_PROJECTS } from './projects';
import { getTeam, getTeamByDeployer } from './teams';

const REAL_CORE = '0xd438aac7a34a54e96c9c9095c9868d0bc0fd4eaa064e44af96fc0867cc493f39';
const REAL_UPGRADES_NOV = '0x6d63e1228f28cd9ca943ffd99dc573dd27046ea5ee203675f43aa75350ee537f';
const REAL_UPGRADES_DEC = '0x1c2c1419c3707401c65a8a8e8407e474882822c396978c94b60592560425677e';
const UNCONFIRMED_COPY = '0xb4a13f70b7ebf8cd1ba3d453505757f0302bd133528db935eb6bce8cceed0a23';
const PYTH = '0x610a7c8f0e7cb73d3c93d1b4919de1b76fc30a8efa8e967ccdbb1f7862ee6d27';
const TOKENLABS_ADMIN = '0x5555679093281ffa85c51c24b55fc45ff0f1bb6a57c0bee2c61eae3d5b54ae7c';
const TOKENLABS_POOL = '0x89a5f5df176776170e46525f8cf8b87beabf9582d8013d6b5c6e72d42964477e';
const STRANGER = '0x832cd8522f';

const EXCHANGE = ['account', 'admin', 'collateral', 'events', 'exchange', 'fee', 'insurance', 'market_v2', 'version', 'withdraw'];

function projectFor(deployer: string, modules: string[]): string | undefined {
  const service = Object.create(EcosystemService.prototype);
  return service.matchProject(new Set(modules), '0x1', deployer, 'mainnet')?.name;
}

describe('REAL Markets, Pyth Lazer and TokenLabs Pool', () => {
  it.each([
    ['the exchange core', REAL_CORE, EXCHANGE, 'REAL Markets'],
    ['a one-module helper of the exchange', REAL_CORE, ['filled'], 'REAL Markets'],
    ['the November upgrade', REAL_UPGRADES_NOV, EXCHANGE, 'REAL Markets'],
    ['the December upgrade', REAL_UPGRADES_DEC, [...EXCHANGE, 'ids'], 'REAL Markets'],
    ['the second instance with an unconfirmed owner', UNCONFIRMED_COPY, EXCHANGE, undefined],
    ['the Lazer package', PYTH, ['actions', 'feed', 'governance', 'pyth_lazer', 'state'], 'Pyth Lazer'],
    ['the older Pyth package', PYTH, ['batch_price_attestation', 'price_feed', 'pyth'], 'Pyth Oracle'],
    ['a Lazer consumer from someone else', STRANGER, ['pyth_lazer', 'vault'], undefined],
    ['the first pool version', TOKENLABS_POOL, ['pool'], 'TokenLabs Pool'],
    ['the pool upgrades', TOKENLABS_ADMIN, ['pool'], 'TokenLabs Pool'],
    ['a pool from someone else', STRANGER, ['pool'], undefined],
    ['the token launchpad on the pool wallet', TOKENLABS_POOL, ['curve', 'events', 'factory', 'graduation'], undefined],
  ])('labels %s', (_name, deployer, modules, expected) => {
    expect(projectFor(deployer, modules)).toBe(expected);
  });

  it('knows the team behind each new wallet', () => {
    const teams = [REAL_CORE, REAL_UPGRADES_NOV, REAL_UPGRADES_DEC, TOKENLABS_POOL].map((d) => getTeamByDeployer(d)?.id);
    expect(teams).toEqual(['real-markets', 'real-markets', 'real-markets', 'tokenlabs']);
  });

  it.each(['REAL Markets', 'Pyth Lazer', 'TokenLabs Pool'])('%s has a found date, a URL and a logo file', (name) => {
    const def = ALL_PROJECTS.find((p) => p.name === name)!;
    const logo = def.logo ?? getTeam(def.teamId)?.logo;
    expect(def.addedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(def.urls[0].href).toMatch(/^https:\/\//);
    expect(existsSync(join(__dirname, '../../../projects/website-v2/public', logo!))).toBe(true);
  });
});
