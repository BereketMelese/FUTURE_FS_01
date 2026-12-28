import { useEffect, useState } from 'react';

// Shift the upper control points while leaving the base attached to the wood.
function flameFrame(path, phase) {
  let point = 0;
  return path.replace(/(-?\d+) (-?\d+)/g, (_, xValue, yValue) => {
    const x = Number(xValue);
    const y = Number(yValue);
    const freedom = Math.max(0, Math.min(1, (315 - y) / 170));
    const nextX = x + Math.round(Math.sin(point * 1.65 + phase) * 7 * freedom);
    const nextY = y + Math.round(Math.cos(point * 1.19 + phase) * 10 * freedom);
    point += 1;
    return `${nextX} ${nextY}`;
  });
}

function FlameShape({ path, fill, duration, phase }) {
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setAnimate(!preference.matches);
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);
  const frames = [path, flameFrame(path, phase), flameFrame(path, phase + 1.6), flameFrame(path, phase + 3.3), path].join(';');
  return <path d={path} fill={fill}>{animate && <animate attributeName="d" values={frames} keyTimes="0;.23;.52;.79;1" dur={`${duration}s`} repeatCount="indefinite" />}</path>;
}

// One log, drawn flat and then rotated into place. `end` is the side showing the cut face.
function Log({ x, y, angle, length, r, end }) {
  const cap = end === 'left' ? 0 : length;
  const bark = (f) => r * f;
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <rect x="0" y={-r} width={length} height={r * 2} rx={r * 0.45} fill="url(#bark)" />
      <path d={`M8 ${bark(-.55)}q18 -3 34 1t31 -1M${length * .55} ${bark(-.4)}q14 3 30 0M14 ${bark(.1)}q22 4 40 0M${length * .62} ${bark(.25)}q17 -3 36 1M6 ${bark(.6)}q25 -2 48 1t44 -1`} fill="none" stroke="#24140d" strokeWidth="1.3" strokeLinecap="round" opacity=".75" />
      <path d={`M12 ${bark(-.75)}h24M${length * .6} ${bark(-.68)}h28M30 ${bark(.38)}h18`} stroke="#b08260" strokeWidth=".8" strokeLinecap="round" opacity=".55" />
      <rect x="0" y={-r} width={length} height={r * 2} rx={r * 0.45} fill="url(#char)" />
      <path className="ember-crack" d={`M${length * .33} ${bark(-.45)}q7 1 11 4t10 1M${length * .47} ${bark(.28)}q6 -3 12 0l7 3M${length * .6} ${bark(-.2)}l5 2q5 0 9 -2M${length * .42} ${bark(-.05)}l3 4`} fill="none" stroke="#ff8a2a" strokeWidth="1.2" strokeLinecap="round" />
      <ellipse cx={cap} cy="0" rx={r * .62} ry={r} fill="url(#wood-end)" stroke="#3b2316" strokeWidth="2.6" />
      <g fill="none" stroke="#8a5a35" strokeWidth=".8" opacity=".8">
        <ellipse cx={cap + 1} cy="0" rx={r * .4} ry={r * .68} />
        <ellipse cx={cap + 1.5} cy=".5" rx={r * .22} ry={r * .38} />
        <path d={`M${cap + 1} 0l${r * .3} ${-r * .6}M${cap + 1} 0l${-r * .35} ${r * .45}`} />
      </g>
    </g>
  );
}

export default function Campfire() {
  return (
    <div className="campfire-art">
      <svg viewBox="0 0 420 430" role="img" aria-labelledby="campfire-title campfire-description">
        <title id="campfire-title">Animated editorial campfire</title>
        <desc id="campfire-description">Three charred logs release soft smoke in light mode and burn with animated flames in dark mode.</desc>
        <defs>
          <radialGradient id="campfire-glow"><stop stopColor="#f6bd60" stopOpacity=".42" /><stop offset=".58" stopColor="#f6bd60" stopOpacity=".12" /><stop offset="1" stopColor="#f6bd60" stopOpacity="0" /></radialGradient>
          <linearGradient id="flame-outer" x1="0" y1="1" x2=".45" y2="0"><stop stopColor="#7f2028" /><stop offset=".57" stopColor="#b8322d" /><stop offset="1" stopColor="#dd5b32" /></linearGradient>
          <linearGradient id="flame-middle" x1="0" y1="1" x2=".45" y2="0"><stop stopColor="#c33b2b" /><stop offset=".6" stopColor="#ed792f" /><stop offset="1" stopColor="#f6a93f" /></linearGradient>
          <linearGradient id="flame-inner" x1="0" y1="1" x2=".5" y2="0"><stop stopColor="#f08b32" /><stop offset=".55" stopColor="#fac45a" /><stop offset="1" stopColor="#ffe49a" /></linearGradient>
          <linearGradient id="bark" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#a06b45" /><stop offset=".3" stopColor="#74482d" /><stop offset=".72" stopColor="#4a2b1b" /><stop offset="1" stopColor="#2a1810" /></linearGradient>
          <linearGradient id="char"><stop offset=".12" stopColor="#140d0a" stopOpacity="0" /><stop offset=".4" stopColor="#140d0a" stopOpacity=".85" /><stop offset=".62" stopColor="#140d0a" stopOpacity=".85" /><stop offset=".9" stopColor="#140d0a" stopOpacity="0" /></linearGradient>
          <radialGradient id="wood-end"><stop stopColor="#e8bd83" /><stop offset=".65" stopColor="#c9925a" /><stop offset="1" stopColor="#8c5a34" /></radialGradient>
          <radialGradient id="coal-glow"><stop stopColor="#ffb347" /><stop offset=".45" stopColor="#e4571f" stopOpacity=".8" /><stop offset="1" stopColor="#b8322d" stopOpacity="0" /></radialGradient>
          <linearGradient id="smoke-fill" gradientUnits="userSpaceOnUse" x1="0" y1="330" x2="0" y2="125"><stop stopColor="#77716d" stopOpacity=".65" /><stop offset=".48" stopColor="#938c86" stopOpacity=".52" /><stop offset="1" stopColor="#b5ada6" stopOpacity=".08" /></linearGradient>
          <filter id="smoke-soften" x="-40%" y="-20%" width="180%" height="150%"><feGaussianBlur stdDeviation="2.6" /></filter>
        </defs>
        <g className="smoke-layer">
        <g className="smoke-wisp smoke-wisp-left" fill="url(#smoke-fill)" filter="url(#smoke-soften)">
          <path d="M184 328C170 311 177 294 169 275C158 250 178 233 168 210C159 188 168 170 174 151C171 178 190 187 187 210C184 230 196 247 189 270C183 291 197 310 200 328Z" />
        </g>
        <g className="smoke-wisp smoke-wisp-center" fill="url(#smoke-fill)" filter="url(#smoke-soften)">
          <path d="M204 329C189 307 206 288 195 267C182 241 206 224 197 199C189 176 207 155 204 131C225 151 216 177 228 199C240 222 217 241 230 263C244 288 219 310 229 329Z" />
        </g>
        <g className="smoke-wisp smoke-wisp-right" fill="url(#smoke-fill)" filter="url(#smoke-soften)">
          <path d="M228 329C242 311 232 293 243 274C257 252 239 233 251 213C263 193 252 174 260 155C259 179 278 190 268 211C259 232 276 248 264 271C254 293 262 310 252 329Z" />
        </g>
        </g>
        <g className="fire-back">
        <circle className="fire-glow" cx="210" cy="215" r="190" fill="url(#campfire-glow)" />
        <g className="flame flame-back-left"><FlameShape path="M177 309C130 286 125 235 150 203C151 229 168 229 165 193C164 173 179 155 188 145C182 183 213 203 209 239C204 277 191 294 177 309Z" fill="url(#flame-outer)" duration={2.9} phase={0.4} /></g>
        <g className="flame flame-back-right"><FlameShape path="M236 310C280 290 297 250 272 215C270 235 258 241 258 217C259 196 251 176 238 161C244 204 215 215 216 249C217 273 224 296 236 310Z" fill="url(#flame-outer)" duration={3.3} phase={1.7} /></g>
        <g className="flame flame-main"><FlameShape path="M211 317C166 299 153 264 170 228C176 250 189 252 188 230C184 201 196 173 208 151C210 125 222 103 236 85C225 125 253 146 249 176C245 201 238 219 250 237C256 246 265 242 269 229C281 267 258 301 211 317Z" fill="url(#flame-middle)" duration={2.6} phase={2.5} /></g>
        <g className="flame flame-core"><FlameShape path="M212 318C187 304 182 280 197 258C198 271 207 273 208 260C210 238 227 226 228 205C243 230 238 248 231 263C226 276 237 276 243 265C251 288 237 309 212 318Z" fill="url(#flame-inner)" duration={2.1} phase={3.4} /></g>
        </g>
        <ellipse cx="211" cy="357" rx="108" ry="10" fill="#4a2b1b" opacity=".2" />
        <g className="coal-layer"><ellipse className="coal-bed" cx="211" cy="338" rx="90" ry="24" fill="url(#coal-glow)" /></g>
        <g className="log-work">
          <Log x={136} y={316} angle={10} length={152} r={13} end="left" />
          <Log x={136} y={345} angle={-12} length={149} r={14} end="right" />
          <Log x={143} y={348} angle={1} length={135} r={11} end="left" />
          <g fill="#2a1810">
            <path d="M118 355l9-7 11 3 3 6zM281 357l7-8 10 2 6 7zM186 362l8-6 12 2 4 5z" />
            <path className="ember-crack" d="M124 353l6-2M289 354l7 1M192 360l8-1" stroke="#ff7a1f" strokeWidth="2" />
          </g>
        </g>
        <g className="fire-front">
        {/* Small flames in front of the wood, so the fire wraps around it. */}
        <path className="flame-detail flame-detail-left" d="M168 334C175 329 176 320 172 311C183 315 186 322 185 327C190 323 191 317 190 312C199 323 199 333 210 337C196 340 180 339 168 334Z" fill="url(#flame-inner)" opacity=".88" />
        <path className="flame-detail flame-detail-right" d="M222 342C234 337 236 328 233 318C243 323 245 330 244 334C251 329 253 320 251 312C262 323 258 336 270 336C257 345 236 346 222 342Z" fill="url(#flame-middle)" opacity=".85" />
        <g fill="#cd4b2e"><circle className="ember ember-one" cx="169" cy="174" r="3" /><circle className="ember ember-two" cx="276" cy="185" r="2.5" /><circle className="ember ember-three" cx="207" cy="116" r="2" /><circle className="ember ember-four" cx="254" cy="130" r="2" /></g>
        </g>
      </svg>
    </div>
  );
}