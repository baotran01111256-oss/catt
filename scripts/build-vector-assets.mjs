import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve("assets/vector");
fs.mkdirSync(outDir, { recursive: true });

const ink = "#493a32";
const defs = `
  <defs>
    <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f3c6a4"/>
      <stop offset="1" stop-color="#dfa17c"/>
    </linearGradient>
    <linearGradient id="skinSoft" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f8d7ba"/>
      <stop offset="1" stop-color="#eeb28e"/>
    </linearGradient>
    <linearGradient id="hair" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#5a4138"/>
      <stop offset="1" stop-color="#382a25"/>
    </linearGradient>
    <linearGradient id="sage" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#93ad96"/>
      <stop offset="1" stop-color="#6f8c75"/>
    </linearGradient>
    <linearGradient id="cream" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fff0d5"/>
      <stop offset="1" stop-color="#e8c99f"/>
    </linearGradient>
    <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c69a72"/>
      <stop offset="1" stop-color="#a57655"/>
    </linearGradient>
    <filter id="softShadow" x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#4b3426" flood-opacity=".16"/>
    </filter>
  </defs>`;

function svg(width, height, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${defs}${body}</svg>`;
}

function write(name, width, height, body) {
  fs.writeFileSync(path.join(outDir, name), svg(width, height, body));
}

const stroke = `stroke="${ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`;

write("customer-torso.svg", 160, 220, `
  <path d="M37 207 Q25 114 39 49 Q47 15 78 11 Q118 7 132 42 Q145 107 132 207 Z" fill="url(#sage)" ${stroke}/>
  <path d="M62 15 Q79 42 99 15" fill="none" ${stroke}/>
  <path d="M45 80 Q77 99 130 76 M43 146 Q82 162 134 142" fill="none" stroke="#58745f" stroke-width="3" opacity=".55"/>
  <path d="M51 187 Q83 198 122 185" fill="none" stroke="#b7c8b5" stroke-width="4" opacity=".65"/>
  <path d="M62 16 L62 4 Q80 -3 99 4 L99 16" fill="url(#skinSoft)" ${stroke}/>
`);

write("customer-head-side.svg", 180, 210, `
  <path d="M62 151 L61 192 Q88 211 119 191 L117 146" fill="url(#skin)" ${stroke}/>
  <path d="M29 99 Q19 37 65 17 Q113 -3 148 30 Q168 52 157 107 L145 153 Q128 172 92 159 L44 153 Q29 137 29 99Z" fill="url(#hair)" ${stroke}/>
  <path d="M54 64 Q91 28 132 48 L145 87 L163 109 L148 120 Q141 158 103 169 Q66 172 51 135 L43 96Z" fill="url(#skin)" ${stroke}/>
  <path d="M48 84 Q61 47 105 41 Q138 39 151 61 Q113 56 83 76 L51 105Z" fill="url(#hair)"/>
  <path d="M52 106 Q40 99 43 116 Q46 133 60 132" fill="url(#skinSoft)" ${stroke}/>
  <path d="M125 91 Q134 85 141 92" fill="none" ${stroke}/>
  <circle cx="136" cy="93" r="4" fill="${ink}"/>
  <path d="M143 136 Q151 141 156 134" fill="none" stroke="#a65f56" stroke-width="3" stroke-linecap="round"/>
  <path d="M163 109 L148 120" fill="none" ${stroke}/>
  <path d="M70 56 Q101 33 128 48" fill="none" stroke="#7a5c4d" stroke-width="5" opacity=".45"/>
`);

function frontFace(mode = "normal") {
  const happy = mode === "happy";
  const blink = mode === "blink";
  return `
    <path d="M25 288 Q32 250 83 238 L157 238 Q208 250 215 288Z" fill="url(#sage)" ${stroke}/>
    <path d="M94 207 L92 244 Q120 264 148 244 L146 205" fill="url(#skin)" ${stroke}/>
    <path d="M27 133 Q17 54 67 24 Q120 -11 174 22 Q222 52 213 137 L200 200 Q184 237 120 240 Q55 237 39 199Z" fill="url(#hair)" ${stroke}/>
    <ellipse cx="120" cy="132" rx="83" ry="102" fill="url(#skinSoft)" ${stroke}/>
    <path d="M40 109 Q49 48 111 39 Q172 31 201 86 Q159 67 122 79 Q84 91 46 130Z" fill="url(#hair)"/>
    <path d="M39 135 Q25 124 34 154 Q41 174 53 164 M201 135 Q215 124 206 154 Q199 174 187 164" fill="url(#skinSoft)" ${stroke}/>
    ${happy
      ? `<path d="M70 133 Q82 143 94 133 M146 133 Q158 143 170 133" fill="none" ${stroke}/>
         <path d="M87 181 Q120 210 153 181 Q145 220 120 220 Q95 220 87 181Z" fill="#a85f58" ${stroke}/>
         <path d="M105 207 Q120 214 135 207" fill="none" stroke="#ef9c91" stroke-width="5" stroke-linecap="round"/>`
      : blink
        ? `<path d="M69 137 Q82 145 95 137 M145 137 Q158 145 171 137" fill="none" ${stroke}/>
           <path d="M99 185 Q120 194 141 185" fill="none" stroke="#a65f56" stroke-width="4" stroke-linecap="round"/>`
        : `<path d="M68 128 Q81 120 94 128 M146 128 Q159 120 172 128" fill="none" ${stroke}/>
           <ellipse cx="82" cy="137" rx="6" ry="8" fill="${ink}"/>
           <ellipse cx="158" cy="137" rx="6" ry="8" fill="${ink}"/>
           <circle cx="84" cy="134" r="2" fill="white"/>
           <circle cx="160" cy="134" r="2" fill="white"/>
           <path d="M99 185 Q120 194 141 185" fill="none" stroke="#a65f56" stroke-width="4" stroke-linecap="round"/>`}
    <path d="M120 142 L113 169 Q120 175 129 169" fill="none" stroke="#c18068" stroke-width="3"/>
    <ellipse cx="66" cy="171" rx="17" ry="9" fill="#e89385" opacity=".25"/>
    <ellipse cx="174" cy="171" rx="17" ry="9" fill="#e89385" opacity=".25"/>
    <path d="M57 90 Q76 75 95 83 M145 83 Q164 75 183 90" fill="none" stroke="#6b4a3d" stroke-width="5" stroke-linecap="round"/>
    <path d="M78 58 Q112 38 152 53" fill="none" stroke="#806052" stroke-width="6" opacity=".38" stroke-linecap="round"/>
  `;
}

write("customer-face-front.svg", 240, 300, frontFace("normal"));
write("customer-face-happy.svg", 240, 300, frontFace("happy"));
write("customer-face-blink.svg", 240, 300, frontFace("blink"));

write("customer-upper-arm.svg", 60, 130, `
  <path d="M11 8 Q30 -2 49 9 L45 113 Q31 128 15 115Z" fill="url(#skin)" ${stroke}/>
  <path d="M10 8 Q30 -5 50 9 L48 35 Q30 27 11 36Z" fill="url(#sage)" ${stroke}/>
`);

write("customer-forearm.svg", 50, 120, `
  <path d="M9 4 Q25 -3 41 5 L38 103 Q26 119 12 105Z" fill="url(#skinSoft)" ${stroke}/>
  <path d="M14 28 Q25 34 38 27" fill="none" stroke="#d39272" stroke-width="3" opacity=".55"/>
`);

write("customer-hand.svg", 50, 60, `
  <path d="M11 2 Q24 -2 37 4 L41 28 Q46 46 31 55 Q13 61 7 43 L4 19Z" fill="url(#skinSoft)" ${stroke}/>
  <path d="M13 16 Q23 22 36 15 M11 27 Q22 33 37 26" fill="none" stroke="#d39272" stroke-width="2" opacity=".65"/>
`);

write("customer-thigh.svg", 70, 140, `
  <path d="M10 4 Q35 -4 60 5 L55 125 Q35 141 14 126Z" fill="#b7a78f" ${stroke}/>
  <path d="M17 30 Q35 37 57 29 M15 88 Q35 96 56 87" fill="none" stroke="#968773" stroke-width="3" opacity=".6"/>
`);

write("customer-shin.svg", 60, 130, `
  <path d="M9 3 Q30 -3 51 4 L48 114 Q30 128 12 114Z" fill="#c7b9a4" ${stroke}/>
  <path d="M14 92 Q30 99 48 91" fill="none" stroke="#a39581" stroke-width="3"/>
`);

write("customer-foot.svg", 100, 45, `
  <path d="M8 5 Q34 -2 56 5 Q77 9 91 26 Q96 39 76 40 L13 40 Q2 38 5 25Z" fill="#5f5147" ${stroke}/>
  <path d="M13 32 Q46 39 85 31" fill="none" stroke="#a89a89" stroke-width="4"/>
`);

write("cat-body.svg", 200, 240, `
  <path d="M41 220 Q22 132 38 73 Q49 26 99 20 Q153 18 169 67 Q185 128 161 220Z" fill="url(#cream)" ${stroke}/>
  <path d="M53 117 Q99 91 150 117 L157 207 Q102 227 45 207Z" fill="url(#sage)" ${stroke}/>
  <path d="M66 111 L58 76 M136 111 L145 76" fill="none" stroke="#526e58" stroke-width="10" stroke-linecap="round"/>
  <path d="M71 159 Q100 174 132 158 L128 203 Q99 214 73 202Z" fill="#87a18a" ${stroke}/>
  <path d="M83 179 Q100 186 118 178" fill="none" stroke="#d7e1d3" stroke-width="4"/>
  <ellipse cx="65" cy="222" rx="31" ry="14" fill="url(#cream)" ${stroke}/>
  <ellipse cx="137" cy="222" rx="31" ry="14" fill="url(#cream)" ${stroke}/>
`);

function catHead(mode = "normal") {
  const happy = mode === "happy";
  const blink = mode === "blink";
  return `
    <path d="M31 73 L23 16 Q22 7 32 12 L79 38 M189 73 L197 16 Q198 7 188 12 L141 38" fill="url(#cream)" ${stroke}/>
    <path d="M35 57 L32 27 L58 45 M185 57 L188 27 L162 45" fill="#dfa58c" stroke="${ink}" stroke-width="2"/>
    <path d="M22 111 Q20 51 70 34 Q110 16 150 32 Q201 48 199 111 L190 157 Q169 194 110 195 Q51 194 30 157Z" fill="url(#cream)" ${stroke}/>
    ${happy
      ? `<path d="M58 105 Q71 116 84 105 M136 105 Q149 116 162 105" fill="none" ${stroke}/>
         <path d="M88 148 Q110 173 132 148 Q126 181 110 181 Q94 181 88 148Z" fill="#9e5c54" ${stroke}/>`
      : blink
        ? `<path d="M57 105 Q70 113 84 105 M136 105 Q149 113 162 105" fill="none" ${stroke}/>
           <path d="M94 151 Q110 160 126 151" fill="none" stroke="#9a6655" stroke-width="3"/>`
        : `<path d="M57 103 Q70 94 84 103 M136 103 Q149 94 162 103" fill="none" ${stroke}/>
           <ellipse cx="72" cy="106" rx="6" ry="8" fill="${ink}"/>
           <ellipse cx="148" cy="106" rx="6" ry="8" fill="${ink}"/>
           <path d="M94 151 Q110 160 126 151" fill="none" stroke="#9a6655" stroke-width="3"/>`}
    <path d="M99 133 Q110 126 121 133 Q118 143 110 143 Q102 143 99 133Z" fill="#b77b6b" ${stroke}/>
    <path d="M110 143 L110 150 M44 135 L10 128 M45 149 L12 151 M176 135 L210 128 M175 149 L208 151" fill="none" stroke="${ink}" stroke-width="2.5"/>
    <path d="M66 59 Q99 36 140 55" fill="none" stroke="#fff7e4" stroke-width="8" opacity=".5" stroke-linecap="round"/>
  `;
}

write("cat-head.svg", 220, 200, catHead("normal"));
write("cat-head-happy.svg", 220, 200, catHead("happy"));
write("cat-head-blink.svg", 220, 200, catHead("blink"));

write("cat-upper-arm.svg", 60, 130, `
  <path d="M10 5 Q30 -4 50 7 L46 113 Q31 128 14 114Z" fill="url(#cream)" ${stroke}/>
  <path d="M13 30 Q30 38 48 29" fill="none" stroke="#d3b184" stroke-width="3" opacity=".6"/>
`);

write("cat-forearm.svg", 50, 110, `
  <path d="M9 4 Q25 -3 41 5 L38 96 Q25 109 12 96Z" fill="url(#cream)" ${stroke}/>
`);

write("cat-paw.svg", 70, 70, `
  <ellipse cx="35" cy="37" rx="29" ry="27" fill="url(#cream)" ${stroke}/>
  <ellipse cx="35" cy="44" rx="11" ry="9" fill="#d7a18c"/>
  <circle cx="20" cy="27" r="5" fill="#d7a18c"/>
  <circle cx="35" cy="21" r="5" fill="#d7a18c"/>
  <circle cx="50" cy="27" r="5" fill="#d7a18c"/>
`);

write("cat-tail.svg", 90, 250, `
  <path d="M48 8 Q14 73 40 127 Q74 192 38 237" fill="none" stroke="${ink}" stroke-width="36" stroke-linecap="round"/>
  <path d="M48 8 Q14 73 40 127 Q74 192 38 237" fill="none" stroke="#e8c99f" stroke-width="29" stroke-linecap="round"/>
  <path d="M40 205 Q53 219 38 237" fill="none" stroke="#c3956d" stroke-width="8" stroke-linecap="round"/>
`);

write("chair.svg", 260, 280, `
  <path d="M54 183 L45 270 M207 183 L216 270" stroke="${ink}" stroke-width="13" stroke-linecap="round"/>
  <path d="M48 104 Q43 48 83 31 Q128 12 170 31 Q208 48 211 105 L202 169 Q198 190 176 193 L78 193 Q55 189 55 166Z" fill="url(#sage)" ${stroke}/>
  <path d="M64 102 Q126 76 195 102 M63 145 Q126 124 197 145" fill="none" stroke="#aec0aa" stroke-width="5" opacity=".65"/>
  <path d="M43 169 Q124 149 215 169 L222 200 Q130 225 36 200Z" fill="#7f9b83" ${stroke}/>
  <path d="M55 200 Q130 218 207 200 L202 219 Q130 238 59 219Z" fill="#6f8c75" ${stroke}/>
  <path d="M65 58 Q96 38 125 46" fill="none" stroke="#d7e1d3" stroke-width="7" opacity=".55" stroke-linecap="round"/>
`);

write("vanity.svg", 380, 220, `
  <path d="M32 97 L347 97 L329 206 L52 206Z" fill="url(#wood)" ${stroke}/>
  <path d="M22 82 Q189 65 358 82 L358 108 Q190 122 22 108Z" fill="#d7b189" ${stroke}/>
  <path d="M68 124 L312 124 M62 164 L318 164" stroke="#8f684c" stroke-width="3" opacity=".55"/>
  <circle cx="190" cy="144" r="7" fill="#6e503e"/>
  <path d="M79 94 L72 51 M304 94 L312 48" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>
  <path d="M53 46 Q72 20 91 46 M283 43 Q304 15 326 44" fill="#e4b85f" ${stroke}/>
  <path d="M107 84 L112 42 Q139 28 165 42 L170 84Z" fill="#f3d9b5" ${stroke}/>
  <path d="M224 84 L230 48 Q250 34 272 48 L278 84Z" fill="#b97868" ${stroke}/>
`);

write("cleanser.svg", 80, 150, `
  <path d="M19 42 Q17 25 29 20 L52 20 Q64 25 62 43 L67 130 Q65 144 40 145 Q15 144 13 130Z" fill="#f5e7ce" ${stroke}/>
  <path d="M26 20 L27 8 Q40 1 54 8 L55 20" fill="#7f9b83" ${stroke}/>
  <path d="M48 8 L66 3 Q72 10 64 15 L53 17" fill="#526e58" ${stroke}/>
  <path d="M23 71 Q40 59 59 71 L60 111 Q40 122 19 110Z" fill="#d8e3d4" ${stroke}/>
  <path d="M40 78 Q28 94 40 104 Q52 94 40 78Z" fill="#7f9b83"/>
`);

write("puff.svg", 110, 85, `
  <ellipse cx="55" cy="45" rx="48" ry="32" fill="#fffaf0" stroke="${ink}" stroke-width="3"/>
  <circle cx="28" cy="34" r="19" fill="#fffdf7"/>
  <circle cx="55" cy="24" r="23" fill="#fffdf7"/>
  <circle cx="81" cy="35" r="18" fill="#fffdf7"/>
  <circle cx="45" cy="52" r="22" fill="#fffdf7"/>
  <circle cx="72" cy="53" r="17" fill="#fffdf7"/>
  <path d="M24 56 Q51 71 84 56" fill="none" stroke="#e8d8bd" stroke-width="3"/>
`);

console.log(`Created ${fs.readdirSync(outDir).length} vector assets in ${outDir}`);
