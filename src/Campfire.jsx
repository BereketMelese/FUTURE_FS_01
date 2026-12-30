import { useEffect, useState } from 'react';
import Smoke from './Smoke';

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
      <Smoke />
      <svg viewBox="58 80 304 304" role="img" aria-labelledby="campfire-title campfire-description">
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
          <linearGradient id="smoke-fill" gradientUnits="userSpaceOnUse" x1="0" y1="330" x2="0" y2="115">
            <stop stopColor="#655e58" stopOpacity=".4" />
            <stop offset=".4" stopColor="#8b827a" stopOpacity=".3" />
            <stop offset=".78" stopColor="#aaa198" stopOpacity=".15" />
            <stop offset="1" stopColor="#b9b1a9" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="smoke-thread" gradientUnits="userSpaceOnUse" x1="0" y1="325" x2="0" y2="110">
            <stop stopColor="#716963" stopOpacity=".33" />
            <stop offset=".62" stopColor="#9f958b" stopOpacity=".24" />
            <stop offset="1" stopColor="#b5aca3" stopOpacity="0" />
          </linearGradient>
          <filter id="smoke-flow" x="-65%" y="-30%" width="230%" height="170%">
            <feTurbulence type="fractalNoise" baseFrequency=".016 .028" numOctaves="2" seed="8" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="4.5" result="flow" />
            <feGaussianBlur in="flow" stdDeviation="2.8" />
          </filter>
          <filter id="smoke-thread-soft" x="-65%" y="-30%" width="230%" height="170%">
            <feTurbulence type="fractalNoise" baseFrequency=".02 .035" numOctaves="2" seed="11" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" result="flow" />
            <feGaussianBlur in="flow" stdDeviation="1.7" />
          </filter>
          <filter id="smoke-haze" x="-75%" y="-40%" width="250%" height="190%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
        </defs>
        <g className="smoke-layer" aria-hidden="true">
          <g className="smoke-haze" fill="url(#smoke-fill)" filter="url(#smoke-haze)">
            <path d="M151 326C141 297 140 276 149 257C158 235 146 214 152 191C160 166 177 157 178 137C185 165 174 184 182 207C190 230 181 250 190 270C199 294 206 309 205 329Z" />
            <path d="M187 332C175 307 178 287 187 267C199 242 184 222 191 200C198 175 220 163 217 138C232 163 219 184 228 207C241 231 223 256 237 278C247 300 247 316 241 333Z" />
            <path d="M223 329C215 307 225 286 233 270C243 249 230 229 240 211C254 189 259 171 256 153C273 177 271 195 267 216C263 239 279 258 265 282C253 302 265 316 264 330Z" />
          </g>
          <g className="smoke-wisp smoke-wisp-left" fill="url(#smoke-fill)" filter="url(#smoke-flow)">
            <path d="M179 328C168 308 174 288 165 269C155 246 166 231 161 210C155 190 164 178 163 156C175 178 174 192 177 210C181 233 188 247 184 269C180 291 197 307 198 328Z" />
          </g>
          <g className="smoke-wisp smoke-wisp-center" fill="url(#smoke-fill)" filter="url(#smoke-flow)">
            <path d="M201 331C186 310 197 291 190 269C182 247 192 228 187 207C182 186 196 167 195 144C210 162 211 181 210 203C208 227 221 243 217 266C213 290 231 309 226 331Z" />
          </g>
          <g className="smoke-wisp smoke-wisp-right" fill="url(#smoke-fill)" filter="url(#smoke-flow)">
            <path d="M225 329C217 305 232 291 235 272C241 250 232 232 243 214C256 193 253 176 257 154C268 177 269 196 263 215C256 239 271 257 264 277C258 299 265 313 256 329Z" />
          </g>
          <g className="smoke-thread smoke-thread-left" fill="none" stroke="url(#smoke-thread)" strokeWidth="7" strokeLinecap="round" filter="url(#smoke-thread-soft)">
            <path d="M181 313C174 285 186 269 173 247C161 225 178 211 170 188C165 170 177 154 174 134" />
          </g>
          <g className="smoke-thread smoke-thread-right" fill="none" stroke="url(#smoke-thread)" strokeWidth="6" strokeLinecap="round" filter="url(#smoke-thread-soft)">
            <path d="M242 312C252 289 239 268 253 250C268 227 250 209 263 189C272 174 260 152 266 135" />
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