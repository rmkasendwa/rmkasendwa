import type { translator } from '@/i18n/translate';
import DistinctWorkspace from './workspace-preview';

const accents: Record<string, string> = {
  Sonavra: '#6855ce',
  'Rumble Unified Payment Flow': '#68a72c',
  Skattebasserne: '#287b68',
  Locals: '#d54e47',
  awamo360: '#147d93',
  'Formula.Monks Topology': '#7656c8',
  'Traccar SaaS': '#287dc8',
  'Sliding Tiles': '#dc8b34',
  'Airtable Client': '#b67d27',
  'Dubai Chamber Match': '#98723a',
  PIMIS: '#39735b',
  'PayWay Express': '#2475b5',
  'Market Intel': '#168b7a',
  TickScope: '#467bd5',
  GlobeShift: '#7465c8',
  Passmint: '#358b76',
  'airtable-client': '#b67d27',
  'mui-extensions / @infinite-debugger/react-mui': '#1675d1',
  '@infinite-debugger/swagger-to-ts': '#72962d',
  'infinite-debugger/rmk-utils': '#7656c8',
  'SVG Map Extra': '#267c9b',
  'Axios API Adapter': '#7664d9',
  'cropit contribution': '#b35f83',
};

export default function ProjectMockup({
  name,
  label,
  translate,
}: {
  name: string;
  label: string;
  translate: ReturnType<typeof translator>;
}) {
  const images: Record<string, string> = {
    Sonavra: 'sonavra',
    Skattebasserne: 'skattebasserne',
    'Market Intel': 'market-intel',
    'Traccar SaaS': 'traccar',
    'Rumble Unified Payment Flow': 'rumble',
    Locals: 'locals',
    awamo360: 'awamo360',
    'Formula.Monks Topology': 'topology',
    'Sliding Tiles': 'sliding-tiles',
    'Airtable Client': 'airtable-client',
    'airtable-client': 'airtable-client',
  };
  const image = images[name];

  if (image)
    return (
      <div className="product-art" style={{ padding: 0, background: 'transparent' }}>
        <img
          src={'/projects/' + image + '.webp'}
          alt={label}
          width={750}
          height={490}
          style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
        />
      </div>
    );

  return (
    <IllustrativeDashboard
      translate={translate}
      label={label}
      name={name}
      accent={accents[name] ?? '#6855ce'}
    />
  );
}

function IllustrativeDashboard({
  translate,
  name,
  accent,
  label,
}: {
  translate: ReturnType<typeof translator>;
  name: string;
  label: string;
  accent: string;
}) {
  const kind =
    name === 'SVG Map Extra'
      ? 'world'
      : name === 'Axios API Adapter'
        ? 'api'
        : /PayWay/.test(name)
          ? 'payments'
          : /Dubai/.test(name)
            ? 'matches'
            : /PIMIS/.test(name)
              ? 'registry'
              : /TickScope/.test(name)
                ? 'ticks'
                : /GlobeShift|SVG Map/.test(name)
                  ? 'map'
                  : /Passmint/.test(name)
                    ? 'passes'
                    : /mui/.test(name)
                      ? 'components'
                      : /cropit/.test(name)
                        ? 'editor'
                        : 'code';
  const dark =
    kind === 'ticks' || kind === 'code' || kind === 'map' || kind === 'world' || kind === 'api';
  const bg = dark ? '#111b2c' : '#f3f6fa',
    panel = dark ? '#1b2940' : '#ffffff',
    ink = dark ? '#e7eef9' : '#24334b',
    muted = dark ? '#9cacc4' : '#66768d',
    line = dark ? '#34435b' : '#dce4ee';

  return (
    <div className="product-art" style={{ padding: 0, background: 'transparent' }}>
      <svg
        viewBox="0 0 750 490"
        role="img"
        aria-label={label}
        style={{ display: 'block', width: '100%', height: '100%', maxHeight: '100%' }}
        fontFamily="Arial, sans-serif"
      >
        <rect width="750" height="490" rx="16" fill="#101a2c" />
        <circle cx="650" cy="65" r="180" fill={accent} opacity=".15" />
        <rect x="27" y="40" width="696" height="414" rx="12" fill="#050a13" opacity=".5" />
        <rect x="22" y="32" width="706" height="414" rx="10" fill={bg} />
        <rect x="22" y="32" width="706" height="32" rx="10" fill="#202b3e" />
        <rect x="22" y="54" width="706" height="10" fill="#202b3e" />
        {['#f28b82', '#f7c66b', '#75cba4'].map((c, i) => (
          <circle key={c} cx={37 + i * 12} cy="48" r="3.5" fill={c} />
        ))}
        <text x="375" y="52" textAnchor="middle" fontSize="10" fill="#cbd5e1">
          {name}
        </text>
        {[
          'world',
          'api',
          'code',
          'editor',
          'components',
          'map',
          'ticks',
          'passes',
          'matches',
          'payments',
          'registry',
        ].includes(kind) ? (
          <DistinctWorkspace
            translate={translate}
            kind={kind}
            name={name}
            accent={accent}
            ink={ink}
            muted={muted}
            panel={panel}
            bg={bg}
            line={line}
          />
        ) : null}
        <text x="375" y="473" textAnchor="middle" fontSize="10" fill="#aab9ce">
          {translate('preview.sample')}
        </text>
      </svg>
    </div>
  );
}
