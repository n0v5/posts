import { useState } from 'react';
import { models } from './models.js';

const colors = ['#0e7490', '#c2410c'];
const tick = x => Number(x.toPrecision(3)).toString();

function Curve({ data }) {
  const { x:[x0,x1,xLabel], y:[y0,y1,yLabel], marker, series, points = [] } = data;
  const X = v => 60 + 416*(v-x0)/(x1-x0);
  const Y = v => 226 - 186*(v-y0)/(y1-y0);
  return (
    <svg viewBox="0 0 508 286" className="mx-auto w-full max-w-xl" fontSize="17" fill="#334155"
      role="img" aria-label={yLabel + ' 随 ' + xLabel + ' 的变化。' + data.result}>
      <text x="10" y="21">{yLabel}</text>
      <text x="268" y="280" textAnchor="middle">{xLabel}</text>
      {[0,.25,.5,.75,1].map(t=>{
        const x=x0+t*(x1-x0), y=y0+t*(y1-y0);
        return <g key={t}>
          <path d={'M60 '+Y(y)+'H476M'+X(x)+' 40V226'} stroke="#d6e0e8"/>
          <text x="52" y={Y(y)+6} textAnchor="end">{tick(y)}</text>
          <text x={X(x)} y="250" textAnchor="middle">{tick(x)}</text>
        </g>;
      })}
      {y0<0 && y1>0 && <path d={'M60 '+Y(0)+'H476'} stroke="#94a3b8"/>}
      {marker !== undefined && <path d={'M'+X(marker)+' 40V226'} stroke="#475569" strokeDasharray="4 4"/>}
      {series.map(({label,fn},i)=>(
        <g key={label}>
          <path d={Array.from({length:401},(_,j)=>{
            const v=x0+j*(x1-x0)/400;
            return (j?'L':'M')+X(v).toFixed(2)+' '+Y(fn(v)).toFixed(2);
          }).join(' ')} stroke={colors[i]} strokeWidth="3" strokeDasharray={i?'7 3':undefined} fill="none"/>
          {marker !== undefined && <circle cx={X(marker)} cy={Y(fn(marker))} r="5" fill={colors[i]} stroke="white"/>}
        </g>
      ))}
      {points.map(([x,y])=><circle key={x} cx={X(x)} cy={Y(y)} r="5" fill="#0f172a" stroke="white"/>)}
    </svg>
  );
}

export default function Lab({topic}) {
  const {title, controls, hint, plot} = models[topic];
  const initial = controls.map(c=>c[4]);
  const [values, setValues] = useState(initial);
  const data = plot(...values);
  return (
    <figure className="my-7 rounded-xl border border-slate-300 bg-white p-4 text-slate-900 sm:p-6">
      <figcaption className="flex items-center justify-between gap-2 font-bold">
        {title}
        <button type="button" onClick={()=>setValues(initial)} className="cursor-pointer rounded-md border border-slate-300 px-2 py-1 text-sm font-normal whitespace-nowrap">复位</button>
      </figcaption>
      <div className="mt-2 text-sm leading-relaxed text-slate-600">{hint}</div>
      <div className="my-3 flex flex-wrap gap-x-6 gap-y-1 text-sm font-semibold">
        {data.series.map(({label},i)=><span key={label} style={{color:colors[i]}}>{i?'┄ ': '━ '}{label}</span>)}
      </div>
      <Curve data={data}/>
      {controls.map(([label,lo,hi,step,,unit],i)=>(
        <label key={label} className="mt-3 grid grid-cols-[1fr_auto] gap-x-2 text-sm">
          <span>{label}</span><span className="font-semibold tabular-nums">{values[i]} {unit}</span>
          <input type="range" min={lo} max={hi} step={step} value={values[i]}
            className="col-span-2 h-7 w-full cursor-pointer accent-cyan-700"
            onChange={e=>{const v=e.target.valueAsNumber;setValues(prev=>prev.map((old,j)=>j===i?v:old));}}/>
        </label>
      ))}
      <output className="mt-3 block rounded-lg bg-slate-100 p-3 text-sm font-semibold leading-relaxed tabular-nums" aria-live="polite">{data.result}</output>
    </figure>
  );
}
