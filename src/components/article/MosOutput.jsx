import { useState } from 'react';

const threshold = 0.5;
const beta = 2; // mA/V²
function current(gate, drain) {
  const overdrive = Math.max(0, gate - threshold);
  const v = Math.min(drain, overdrive);
  return beta * (overdrive - v / 2) * v;
}

const x = v => 49 + 198 * v;
const y = i => 238 - 88 * i;

export default function MosOutput() {
  const [gate, setGate] = useState(1.5);
  const [drain, setDrain] = useState(0.6);
  const knee = gate - threshold;
  const id = current(gate, drain);
  const region = knee <= 0 ? '截止' : drain < knee ? '线性区' : '饱和区';
  const controls = [
    ['栅源电压 VGS', gate, setGate],
    ['漏源电压 VDS', drain, setDrain],
  ];

  return (
    <figure className="rounded-xl border border-zinc-300 p-4 dark:border-zinc-700">
      <figcaption className="font-semibold">长沟道 NMOS 的输出特性</figcaption>
      <div className="mt-1 text-sm">Vth = 0.50 V，β = 2 mA/V²，源极接地。浅色曲线为不同栅压下的参照。</div>
      <svg className="mx-auto my-3 w-full max-w-lg" viewBox="0 0 480 282" role="img" aria-label="横轴为漏源电压，纵轴为漏电流。圆点跟随偏压移动，虚线标出导通时的夹断边界。">
        <g fill="currentColor" fontSize="16">
          <text x="10" y="18">I<tspan dy="4" fontSize="13">D</tspan><tspan dy="-4"> (mA)</tspan></text>
          <text x="448" y="280" textAnchor="end">VDS (V)</text>
          {[0, 0.5, 1, 1.5, 2].map(v => (
            <g key={v}>
              <path d={'M49 ' + y(v) + 'H445 M' + x(v) + ' 30V238'} stroke="currentColor" opacity=".14" />
              <text x="40" y={y(v)+5} textAnchor="end">{v}</text>
              <text x={x(v)} y="258" textAnchor="middle">{v}</text>
            </g>
          ))}
        </g>
        <path d="M49 30V238H445" stroke="currentColor" fill="none"/>
        {[1, 1.5, 2, gate].map((g, index) => (
          <path key={index} d={Array.from({length: 81}, (_, j) =>
            (j ? 'L' : 'M') + x(j/40) + ' ' + y(current(g, j/40))
          ).join(' ')} fill="none" stroke={index === 3 ? '#0d9488' : 'currentColor'}
          strokeWidth={index === 3 ? 3.5 : 1.6} opacity={index === 3 ? 1 : 0.32}/>
        ))}
        {knee > 0 && <path d={'M' + x(knee) + ' 30V238'} stroke="currentColor" strokeDasharray="5 5"/>}
        <circle cx={x(drain)} cy={y(id)} r="6" fill="#ea580c" stroke="white" strokeWidth="1.5"/>
      </svg>
      {controls.map(([name, value, setValue]) => (
        <label key={name} className="mb-2 grid grid-cols-[1fr_auto] gap-x-2 text-sm">
          {name}<span className="tabular-nums">{value.toFixed(2)} V</span>
          <input className="col-span-2 h-6 w-full accent-teal-600" type="range"
            min="0" max="2" step="0.05" value={value} onChange={e => setValue(e.target.valueAsNumber)} />
        </label>
      ))}
      <output className="block text-sm font-semibold tabular-nums" aria-live="polite">
        {region} · ID = {id.toFixed(3)} mA · {knee > 0 ? '夹断边界 ' + knee.toFixed(2) + ' V' : '未形成强反型沟道'}
      </output>
    </figure>
  );
}
