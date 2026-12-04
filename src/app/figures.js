const d = { pathLength: 1, className: "d" };
const wave = "q20-12 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0";

const art = {
  identify: (
    <>
      <path {...d} d="M36 98h104M36 116h82M36 134h96M36 152h58" />
      <path {...d} d="M156 125h42m-10-9 10 9-10 9" />
      <g transform="translate(206 16) scale(.95)">
        <path {...d} d="M56 49Q100 1 145 49L156 107Q149 163 103 193Q58 167 45 109Z" />
        <path {...d} d="M57 50Q101 71 145 49M57 87Q76 71 88 89M113 89Q132 70 146 88M101 90L91 126L109 128M75 148Q102 163 130 146M65 173L60 213M139 175L145 214M59 211Q100 232 146 212" />
        <ellipse {...d} cx="77" cy="93" rx="6" ry="4" />
        <ellipse {...d} cx="128" cy="93" rx="6" ry="4" />
      </g>
      <path className="scan" d="M214 118h170" />
    </>
  ),
  echo: (
    <>
      <path {...d} d="M44 204h262" />
      {[36, 62, 50, 88, 74, 112, 98, 134].map((height, index) => (
        <rect {...d} key={index} x={56 + index * 30} y={204 - height} width="18" height={height} />
      ))}
      <path {...d} d="M65 156 95 130 125 142 155 104 185 118 215 80 245 94 275 58" />
      <path {...d} d="M300 34h72a6 6 0 0 1 6 6v30a6 6 0 0 1-6 6h-44l-12 12V76h-16a6 6 0 0 1-6-6V40a6 6 0 0 1 6-6z" />
      <path className="dots" d="M322 55h.01M336 55h.01M350 55h.01" />
    </>
  ),
  calm: (
    <>
      <circle {...d} cx="200" cy="114" r="26" />
      <circle {...d} cx="200" cy="114" r="50" opacity=".7" />
      <circle {...d} cx="200" cy="114" r="74" opacity=".45" />
      <circle {...d} cx="200" cy="114" r="98" opacity=".25" />
      <circle className="core" cx="200" cy="114" r="9" />
      <path {...d} d="M40 220c26-14 54-14 80 0s54 14 80 0 54-14 80 0 54 14 80 0" />
    </>
  ),
  rain: (
    <>
      <circle {...d} cx="262" cy="88" r="32" />
      <path {...d} className="d solid" d="M120 170a34 34 0 0 1 8-67 48 48 0 0 1 92-10 38 38 0 0 1 46 38 30 30 0 0 1-12 39z" />
      <path className="drops" d="M140 188l-9 26M176 188l-9 26M212 188l-9 26M248 188l-9 26" />
    </>
  ),
  airdash: (
    <>
      <path {...d} d="M250 0v84h36V0M250 260v-96h36v96M330 0v118h36V0M330 260v-62h36v62" />
      <path className="trail" d="M36 176q52-74 112-46t118-8 86 34" />
      <circle {...d} className="d solid" cx="150" cy="130" r="15" />
      <path {...d} d="M164 125l13 5-13 5M141 131q8 9 17 0" />
      <path {...d} d="M118 108V96h12M182 108V96h-12M118 152v12h12M182 152v12h-12" />
    </>
  ),
  krakens: (
    <>
      <circle {...d} cx="312" cy="62" r="24" />
      <path {...d} d="M20 168q70-78 150-34t210-30" />
      <path {...d} d="M112 142c0-34 22-52 54-56 2 32-16 54-54 56zm0 0 36-38" />
      <path {...d} d={`M20 198${wave}`} />
      <path {...d} opacity=".6" d={`M20 214${wave}`} />
      <path {...d} opacity=".35" d={`M20 230${wave}`} />
    </>
  ),
};

export default function ProjectFigure({ id, number, caption }) {
  return (
    <svg className="fig" viewBox="0 0 400 260" aria-hidden="true">
      <text x="16" y="24">FIG. {number}</text>
      <text x="16" y="250">{caption}</text>
      {art[id]}
    </svg>
  );
}
