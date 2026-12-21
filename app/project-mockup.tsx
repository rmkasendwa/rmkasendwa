const specs: Record<string, [string, string, string[]]> = {
  Sonavra: [
    '#6855ce',
    'Transcription workspace',
    ['Interview recording.wav', 'Speaker 01 · 00:12', 'Speaker 02 · 00:48'],
  ],
  'Rumble Unified Payment Flow': [
    '#68a72c',
    'Complete your subscription',
    ['Premium membership', 'Card ending in 4242', 'Pay securely'],
  ],
  Skattebasserne: [
    '#287b68',
    'Din skattesag',
    ['Upload dit brev', 'AI-gennemgang', 'Din fuldmagt'],
  ],
  Locals: [
    '#d54e47',
    'Creator community',
    ['Latest posts', 'Members discussion', 'Exclusive video'],
  ],
  awamo360: [
    '#147d93',
    'Banking operations',
    ['Loan portfolio', 'Savings accounts', 'Fixed deposits'],
  ],
  'Formula.Monks Topology': [
    '#7656c8',
    'Workflow automation',
    ['New request', 'Review and approve', 'Publish result'],
  ],
  'Traccar SaaS': [
    '#287dc8',
    'Live fleet tracking',
    ['Vehicle 01 · Moving', 'Vehicle 02 · Parked', 'Vehicle 03 · Moving'],
  ],
  'Sliding Tiles': ['#dc8b34', 'Sliding puzzle', ['Moves: 24', 'Time: 01:42', 'New game']],
  'Airtable Client': [
    '#b67d27',
    'Typed API client',
    ['import { Airtable }', 'await table.select()', 'return records'],
  ],
  'Dubai Chamber Match': [
    '#98723a',
    'Business opportunities',
    ['Trade partners', 'Market opportunities', 'Recommended matches'],
  ],
  PIMIS: [
    '#39735b',
    'Information management',
    ['Project registry', 'Pending approvals', 'Audit history'],
  ],
  'PayWay Express': [
    '#2475b5',
    'Merchant payments',
    ['New payment', 'Scheduled transfers', 'Transaction history'],
  ],
  'Market Intel': ['#168b7a', 'Market intelligence', ['NASDAQ 100', 'BTC / USD', 'Market signals']],
  TickScope: ['#467bd5', 'Live tick stream', ['Bid / Ask', 'Order flow', 'Recent ticks']],
  GlobeShift: ['#7465c8', 'Global trading sessions', ['Tokyo', 'London', 'New York']],
  Passmint: ['#358b76', 'Pass management', ['Your passes', 'Create pass', 'Recent activity']],
  'airtable-client': [
    '#b67d27',
    'TypeScript SDK',
    ['Typed records', 'Query builder', 'API response'],
  ],
  'mui-extensions / @infinite-debugger/react-mui': [
    '#1675d1',
    'Component playground',
    ['Buttons', 'Data grid', 'Dialog'],
  ],
  '@infinite-debugger/swagger-to-ts': [
    '#72962d',
    'Schema converter',
    ['OpenAPI schema', 'Generate types', 'TypeScript output'],
  ],
  'infinite-debugger/rmk-utils': [
    '#7656c8',
    'Utility library',
    ['Collections', 'Strings', 'Async helpers'],
  ],
  'SVG Map Extra': ['#267c9b', 'Interactive map', ['Regions', 'Map layers', 'Selected area']],
  'Axios API Adapter': [
    '#7664d9',
    'API client workspace',
    ['Requests', 'Response mapping', 'Configuration'],
  ],
  'cropit contribution': [
    '#b35f83',
    'Image editor',
    ['Upload image', 'Crop area', 'Export preview'],
  ],
};
export default function ProjectMockup({ name }: { name: string }) {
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
          alt={name + ' — illustrative product preview'}
          width={750}
          height={490}
          style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
        />
      </div>
    );
  const [accent, title, rows] = specs[name] || [
    '#6855ce',
    name,
    ['Overview', 'Activity', 'Settings'],
  ];
  return <IllustrativeDashboard name={name} accent={accent} title={title} rows={rows} />;
}

function IllustrativeDashboard({
  name,
  accent,
  title,
  rows,
}: {
  name: string;
  accent: string;
  title: string;
  rows: string[];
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
        aria-label={name + ' — illustrative product preview'}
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
          Illustrative preview · sample data
        </text>
      </svg>
    </div>
  );
}

function DistinctWorkspace({
  kind,
  name,
  accent,
  ink,
  muted,
  panel,
  bg,
  line,
}: {
  kind: string;
  name: string;
  accent: string;
  ink: string;
  muted: string;
  panel: string;
  bg: string;
  line: string;
}) {
  const heading = (title: string, sub: string) => (
    <g>
      <text x="43" y="98" fontSize="21" fontWeight="bold" fill={ink}>
        {title}
      </text>
      <text x="43" y="119" fontSize="11" fill={muted}>
        {sub}
      </text>
    </g>
  );
  const rect = (x: number, y: number, w: number, h: number, fill = panel) => (
    <rect x={x} y={y} width={w} height={h} rx="7" fill={fill} stroke={line} />
  );
  const code = (lines: string[], x: number, y: number) =>
    lines.map((t, i) => (
      <text
        key={i}
        x={x}
        y={y + i * 22}
        fontSize="12"
        fontFamily="monospace"
        fill={i % 3 === 0 ? '#c4a7ff' : '#a5d6ff'}
      >
        {t}
      </text>
    ));
  if (kind === 'code' || kind === 'api') {
    const swagger = name.includes('swagger'),
      api = kind === 'api';
    return (
      <g>
        {heading(
          swagger ? 'OpenAPI to TypeScript' : api ? 'API request explorer' : 'Utility library',
          'Developer workspace · illustrative example',
        )}
        {rect(43, 140, 325, 285)}
        {rect(380, 140, 327, 285)}
        <text x="57" y="165" fontSize="12" fill={muted}>
          {swagger ? 'schema.yaml' : api ? 'Request · GET' : 'collections.ts'}
        </text>
        <text x="395" y="165" fontSize="12" fill={muted}>
          {swagger ? 'generated.ts' : api ? 'Response · 200 OK' : 'example.test.ts'}
        </text>
        {code(
          swagger
            ? [
                'openapi: 3.0.0',
                'components:',
                '  schemas:',
                '    Customer:',
                '      type: object',
                '      properties:',
                '        id:',
                '          type: string',
              ]
            : api
              ? [
                  'GET /api/customers',
                  'Accept: application/json',
                  '',
                  'const response =',
                  '  await client.get(path);',
                  '',
                  '// Map response data',
                ]
              : [
                  'export function groupBy<T>',
                  '  (items: T[], key: string) {',
                  '  // Group collection items',
                  '  return groups;',
                  '}',
                  '',
                  'export function unique<T>',
                  '  (items: T[]) { ... }',
                ],
          57,
          195,
        )}
        {code(
          swagger
            ? ['export interface Customer {', '  id?: string;', '}', '', '// Generated from schema']
            : api
              ? ['{', '  "data": [', '    { "id": "c_001" }', '  ],', '  "total": 1', '}']
              : [
                  'describe("collections", () => {',
                  '  it("groups items", () => {',
                  '    expect(result).toEqual({',
                  '      active: [item]',
                  '    });',
                  '  });',
                  '});',
                ],
          395,
          195,
        )}
        <text x="395" y="405" fill="#72d8a8" fontSize="12">
          ✓ Example output
        </text>
      </g>
    );
  }
  if (kind === 'editor')
    return (
      <g>
        {heading('Crop image', 'Adjust framing and export')}
        {rect(43, 140, 465, 282, '#27394a')}
        <svg x="55" y="151" width="441" height="260" viewBox="0 0 441 260">
          <rect width="441" height="260" fill="#9dc6d6" />
          <circle cx="340" cy="65" r="32" fill="#ffe3a1" />
          <path d="M0 210L110 75 210 190 300 100 441 220V260H0Z" fill="#527b83" />
          <path d="M0 240L150 150 250 230 350 170 441 220V260H0Z" fill="#31565b" />
          <rect x="85" y="32" width="270" height="196" fill="none" stroke="white" strokeWidth="2" />
          <path d="M175 32V228M265 32V228M85 97H355M85 163H355" stroke="white" opacity=".7" />
          {[
            [85, 32],
            [355, 32],
            [85, 228],
            [355, 228],
          ].map(([x, y], i) => (
            <rect key={i} x={x - 4} y={y - 4} width="8" height="8" fill="white" />
          ))}
        </svg>
        {rect(522, 140, 185, 282)}
        <text x="538" y="166" fontSize="13" fill={ink}>
          Crop settings
        </text>
        {[
          'Aspect ratio   4:3',
          'Zoom             125%',
          'Rotation         0°',
          'Output          PNG',
        ].map((t, i) => (
          <g key={t}>
            <text x="538" y={200 + i * 43} fontSize="12" fill={muted}>
              {t}
            </text>
            <path d={`M538 ${212 + i * 43}H690`} stroke={line} />
          </g>
        ))}
        <rect x="538" y="378" width="152" height="28" rx="5" fill={accent} />
        <text x="614" y="396" textAnchor="middle" fontSize="12" fill="white">
          Export image
        </text>
      </g>
    );
  if (kind === 'world' || kind === 'map')
    return (
      <g>
        {heading(
          kind === 'world' ? 'Interactive world map' : 'Trading sessions',
          kind === 'world' ? 'Regional data · SVG layers' : 'Market hours · UTC',
        )}
        {rect(43, 140, 664, 282)}
        {kind === 'world' ? (
          <g transform="translate(87 158)">
            {[
              'M275,127 260,111 262,96 279,77 298,75 306,75 305,80 319,86 322,82 343,84 343,90 340,88 356,116 370,116 366,126 351,142 353,158 344,166 345,173 333,187 320,190 307,163 310,152 302,136 303,128 295,124 275,127ZM368,160 363,174 358,174 359,160 367,154 368,160Z',
              'M378,106 358,114 343,90 346,76 332,76 330,71 342,67 353,69 355,67 352,65 366,68 369,70 367,74 374,75 372,70 376,69 368,63 373,59 366,60 362,57 364,54 386,53 384,51 386,48 399,46 411,47 416,53 428,56 444,55 446,51 462,56 477,55 486,49 498,58 504,57 492,71 495,78 490,79 489,71 482,72 483,69 476,72 484,74 479,79 483,88 473,98 457,103 463,116 456,121 448,113 447,120 455,132 445,122 443,107 439,109 434,98 417,109 412,122 404,100 401,101 394,94 374,92 366,86 371,96 378,92 384,99 378,106ZM457,144 452,141 440,126 454,134 457,144ZM479,126 472,141 464,139 462,134 475,123 479,126ZM508,148 509,143 501,141 502,138 497,136 502,136 505,140 514,139 514,149 508,148ZM510,79 498,80 497,85 495,81 500,78 505,78 514,68 510,79Z',
              'M273,73 273,66 286,64 281,57 301,49 302,43 305,42 306,48 319,47 323,43 327,43 325,40 335,38 322,37 322,33 329,30 326,29 317,34 318,38 313,45 309,46 305,39 297,41 297,34 327,21 354,26 341,28 347,32 358,29 358,25 362,28 384,25 385,23 398,25 395,21 404,18 404,29 408,26 405,20 407,18 418,20 417,17 455,10 471,13 463,16 491,17 498,21 513,18 576,24 576,30 572,31 575,35 550,39 547,47 539,53 537,44 551,34 539,36 536,40 516,40 504,47 514,49 512,57 497,67 504,57 498,58 488,49 482,49 477,55 462,56 446,51 444,55 428,56 416,53 411,47 399,46 386,48 384,51 386,53 364,54 362,57 367,60 363,63 365,69 347,62 351,59 342,63 337,60 333,67 324,70 325,76 319,67 309,61 308,64 318,70 314,74 302,63 293,65 285,76 279,77 273,73ZM283,48 279,42 283,41 283,45 290,52 279,54 283,48ZM16,29 0,30 0,24 16,29Z',
              'M132,94 132,101 137,105 149,100 146,109 155,110 155,118 163,120 164,122 161,120 159,123 148,113 122,105 104,84 113,97 109,95 89,70 89,57 92,59 91,56 87,54 84,53 73,41 53,37 45,40 47,36 35,45 24,47 37,40 23,38 23,35 31,31 19,29 29,29 21,25 37,20 134,27 137,24 134,20 138,20 148,27 151,23 158,25 137,37 140,43 156,46 160,52 160,47 166,44 163,35 170,34 180,41 185,38 199,49 192,54 182,54 174,59 184,56 185,60 187,61 190,61 191,59 192,61 183,65 185,62 181,62 167,71 168,73 166,75 166,72 167,78 158,84 159,94 154,87 147,86 136,87 132,94ZM255,2 237,3 268,4 256,6 260,6 256,8 258,11 253,12 257,16 248,19 253,21 246,22 252,22 224,30 219,38 205,33 202,27 207,23 201,23 206,21 199,20 200,18 194,14 171,10 192,3 255,2Z',
              'M495,185 472,189 470,170 481,166 489,157 495,158 500,152 506,153 505,158 512,163 516,151 522,165 533,176 528,194 522,197 513,195 509,189 507,191 508,187 506,190 495,185ZM514,139 524,144 529,151 520,147 514,149 514,139ZM568,201 568,194 564,190 574,195 568,201Z',
              'M183,210 174,221 168,218 167,212 172,202 169,204 175,164 166,158 158,142 165,128 164,121 173,115 173,120 176,115 189,117 197,125 202,125 201,131 206,128 207,135 224,139 232,146 222,169 212,174 202,189 195,189 197,193 184,200 186,203 180,207 183,210Z',
            ].map((d, i) => (
              <path
                key={d}
                d={d}
                fill={accent}
                opacity={0.4 + (i % 4) * 0.18}
                stroke="#9bd3e3"
                strokeWidth=".7"
              />
            ))}
            {[
              [130, 72],
              [191, 160],
              [288, 52],
              [339, 134],
              [474, 84],
              [516, 180],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="3" fill="#f6cf72" />
            ))}
          </g>
        ) : (
          <g>
            {Array.from({ length: 13 }, (_, i) => (
              <g key={i}>
                <text x={150 + i * 42} y="173" fontSize="10" fill={muted}>
                  {i * 2}
                </text>
                <path d={`M${155 + i * 42} 184V390`} stroke={line} />
              </g>
            ))}
            {['Sydney', 'Tokyo', 'London', 'New York'].map((t, i) => (
              <g key={t}>
                <text x="58" y={213 + i * 48} fontSize="12" fill={ink}>
                  {t}
                </text>
                <rect
                  x={155 + i * 95}
                  y={195 + i * 48}
                  width="180"
                  height="27"
                  rx="5"
                  fill={accent}
                  opacity={0.5 + i * 0.13}
                />
              </g>
            ))}
          </g>
        )}
        <text x="58" y="407" fontSize="11" fill={muted}>
          {kind === 'world'
            ? '● Sample regional values · Natural Earth outlines'
            : 'Session overlap · illustrative schedule'}
        </text>
      </g>
    );
  if (kind === 'components')
    return (
      <g>
        {heading('Component playground', 'Material UI · reusable interface patterns')}
        {rect(43, 140, 200, 282)}
        {['Buttons', 'Inputs', 'Data grid', 'Dialogs', 'Navigation'].map((t, i) => (
          <text key={t} x="60" y={175 + i * 43} fontSize="13" fill={i === 0 ? accent : ink}>
            {t}
          </text>
        ))}
        {rect(255, 140, 452, 282)}
        <text x="275" y="170" fontSize="14" fill={ink}>
          Button variants
        </text>
        {['Contained', 'Outlined', 'Text'].map((t, i) => (
          <g key={t}>
            <rect
              x={275 + i * 132}
              y="187"
              width="118"
              height="34"
              rx="5"
              fill={i === 0 ? accent : panel}
              stroke={i === 1 ? accent : line}
            />
            <text
              x={334 + i * 132}
              y="208"
              textAnchor="middle"
              fontSize="12"
              fill={i === 0 ? 'white' : ink}
            >
              {t}
            </text>
          </g>
        ))}
        <text x="275" y="250" fontSize="14" fill={ink}>
          Form controls
        </text>
        {rect(275, 265, 405, 36, bg)}
        <text x="288" y="288" fontSize="12" fill={muted}>
          Email address
        </text>
        <rect x="275" y="320" width="42" height="22" rx="11" fill={accent} />
        <circle cx="305" cy="331" r="8" fill="white" />
        <text x="330" y="335" fontSize="12" fill={ink}>
          Enabled
        </text>
        <text x="275" y="390" fontSize="12" fill={muted}>
          Accessible component states
        </text>
      </g>
    );
  if (kind === 'ticks')
    return (
      <g>
        {heading('Live tick stream', 'Market feed · sample events')}
        {rect(43, 140, 420, 282)}
        {rect(475, 140, 232, 282)}
        <text x="58" y="165" fontSize="12" fill={ink}>
          Price movement
        </text>
        {Array.from({ length: 28 }, (_, i) => {
          const y = 290 - i * 3 + Math.sin(i * 1.7) * 27;
          return (
            <g key={i} stroke={i % 3 ? '#36cba0' : '#f17c8c'}>
              <path d={`M${65 + i * 13} ${y - 15}v35`} />
              <rect
                x={61 + i * 13}
                y={y}
                width="8"
                height="13"
                fill={i % 3 ? '#36cba0' : '#f17c8c'}
              />
            </g>
          );
        })}
        <text x="490" y="165" fontSize="12" fill={ink}>
          Time &amp; sales
        </text>
        {Array.from({ length: 10 }, (_, i) => (
          <g key={i}>
            <text x="490" y={190 + i * 21} fontSize="11" fill={muted}>
              12:04:{10 + i}
            </text>
            <text x="560" y={190 + i * 21} fontSize="11" fill={i % 3 ? '#36cba0' : '#f17c8c'}>
              {23450 + i * 2}.25
            </text>
            <text x="665" y={190 + i * 21} fontSize="11" fill={ink}>
              {i + 1}
            </text>
          </g>
        ))}
      </g>
    );
  const titles: Record<string, string> = {
    passes: 'Digital passes',
    matches: 'Recommended business matches',
    payments: 'Merchant transactions',
    registry: 'Project registry',
  };
  const entries: Record<string, string[]> = {
    passes: ['Conference access', 'Visitor pass', 'Member card'],
    matches: ['Logistics partner', 'Renewable energy supplier', 'Technology services'],
    payments: ['Merchant settlement', 'Scheduled transfer', 'Card payment'],
    registry: ['Digital infrastructure', 'Service integration', 'Regional connectivity'],
  };
  return (
    <g>
      {heading(titles[kind] || name, 'Illustrative workspace · sample records')}
      {kind === 'passes' ? (
        entries.passes.map((t, i) => (
          <g key={t}>
            {rect(43 + i * 225, 150, 210, 240, i === 1 ? '#243b49' : accent)}
            <text x={60 + i * 225} y="183" fontSize="13" fill="white">
              PASSMINT
            </text>
            <text x={60 + i * 225} y="220" fontSize="16" fill="white">
              {t}
            </text>
            {Array.from({ length: 49 }, (_, j) =>
              (j * 13 + (j % 3)) % 5 < 3 ? (
                <rect
                  key={j}
                  x={105 + i * 225 + (j % 7) * 11}
                  y={253 + Math.floor(j / 7) * 11}
                  width="10"
                  height="10"
                  fill="white"
                />
              ) : null,
            )}
            <text x={60 + i * 225} y="370" fontSize="11" fill="white">
              Sample pass
            </text>
          </g>
        ))
      ) : kind === 'matches' ? (
        entries.matches.map((t, i) => (
          <g key={t}>
            {rect(43, 145 + i * 90, 664, 78)}
            <rect x="58" y={160 + i * 90} width="48" height="48" rx="9" fill={accent} />
            <text x="82" y={190 + i * 90} textAnchor="middle" fontSize="19" fill="white">
              {t[0]}
            </text>
            <text x="122" y={177 + i * 90} fontSize="15" fontWeight="bold" fill={ink}>
              {t}
            </text>
            <text x="122" y={198 + i * 90} fontSize="11" fill={muted}>
              Business opportunity · sample profile
            </text>
            <text x="650" y={186 + i * 90} textAnchor="end" fontSize="14" fill={accent}>
              {96 - i * 5}% match
            </text>
          </g>
        ))
      ) : (
        <g>
          {rect(43, 140, 664, 282)}
          <text x="60" y="166" fontSize="12" fill={muted}>
            {kind === 'payments' ? 'TRANSACTION' : 'PROJECT'}
          </text>
          <text x="460" y="166" fontSize="12" fill={muted}>
            {kind === 'payments' ? 'AMOUNT' : 'PROGRESS'}
          </text>
          <text x="610" y="166" fontSize="12" fill={muted}>
            STATUS
          </text>
          {[
            ...(entries[kind] || []),
            kind === 'payments' ? 'Utility payment' : 'Reporting upgrade',
          ].map((t, i) => (
            <g key={t}>
              <path d={`M58 ${181 + i * 56}H692`} stroke={line} />
              <text x="60" y={205 + i * 56} fontSize="13" fill={ink}>
                {t}
              </text>
              {kind === 'payments' ? (
                <text x="460" y={205 + i * 56} fontSize="12" fill={ink}>
                  UGX {(i + 1) * 125},000
                </text>
              ) : (
                <g>
                  <rect x="460" y={194 + i * 56} width="100" height="8" rx="4" fill={line} />
                  <rect
                    x="460"
                    y={194 + i * 56}
                    width={90 - i * 15}
                    height="8"
                    rx="4"
                    fill={accent}
                  />
                </g>
              )}
              <text x="610" y={205 + i * 56} fontSize="11" fill={accent}>
                {i === 1 ? 'Pending' : kind === 'payments' ? 'Settled' : 'Active'}
              </text>
            </g>
          ))}
        </g>
      )}
    </g>
  );
}
