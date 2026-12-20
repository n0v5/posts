import { useState } from 'react';

const teal = '#0f766e';
const blue = '#1d4ed8';
const red = '#be123c';
const muted = '#475569';

function Panel({ title, children }) {
  return (
    <figure className="rounded-xl border border-zinc-300 bg-white p-3 text-zinc-900">
      <figcaption className="mb-2 font-semibold">{title}</figcaption>
      {children}
    </figure>
  );
}

function Diagram({ height, label, children }) {
  return (
    <svg viewBox={'0 0 440 ' + height} className="mx-auto w-full max-w-lg" role="img"
      aria-label={label} fontSize="16" textAnchor="middle" fill="#172033">
      {children}
    </svg>
  );
}

export function JunctionFigure() {
  return (
    <Panel title="平衡突变结 · 沿同一条 x 轴读图">
      <Diagram height={454} label="P 区掺杂是 N 区的两倍，P 侧的耗尽宽度为 N 侧的一半，电场向左，导带和价带向右降低。">
        <rect x="64" y="6" width="140" height="406" rx="4" fill="#fff1f2"/>
        <rect x="204" y="6" width="224" height="406" rx="4" fill="#eff6ff"/>
        <rect x="140" y="6" width="192" height="406" fill="#fef3c7" opacity=".7"/>
        <text x="100" y="28" fill={red}>P 区</text>
        <text x="236" y="28">耗尽区</text>
        <text x="383" y="28" fill={blue}>N 区</text>
        <path d="M140 34V412 M204 34V412 M332 34V412" stroke="#94a3b8" strokeDasharray="4 4"/>
        <g stroke="#94a3b8" fill="none">
          <path d="M58 80H428 M58 163H428 M58 300H428 M58 412H428"/>
        </g>
        <text x="29" y="86">ρ</text>
        <path d="M140 80v44h64V80Z" fill="#fda4af" stroke={red}/>
        <path d="M204 80V58H332V80Z" fill="#93c5fd" stroke={blue}/>
        <text x="172" y="107">−qN<tspan dy="4" fontSize="13">A</tspan></text><text x="268" y="75">+qN<tspan dy="4" fontSize="13">D</tspan></text>
        <text x="29" y="169">E</text>
        <path d="M64 163H140L204 222 332 163H428" fill="none" stroke={teal} strokeWidth="3"/>
        <text x="372" y="195" fill={teal}>← 电场</text>
        <text x="29" y="280">φ</text>
        <path d="M64 300H140 Q172 300 204 280 Q268 240 332 240H428" fill="none" stroke={teal} strokeWidth="3"/>
        <text x="29" y="339">EC</text><text x="29" y="370">EF</text><text x="29" y="387">EV</text>
        <path d="M64 332H140 Q172 332 204 342 Q268 362 332 362H428" stroke={blue} strokeWidth="3" fill="none"/>
        <path d="M64 397H140 Q172 397 204 407 Q268 427 332 427H428" transform="translate(0 -20)" stroke={red} strokeWidth="3" fill="none"/>
        <path d="M64 369H428" stroke={muted} strokeWidth="2" strokeDasharray="6 4"/>
        <text x="140" y="437">−xₚ</text><text x="204" y="437">0</text><text x="332" y="437">xₙ</text><text x="423" y="437">x</text>
      </Diagram>
      <div className="text-sm text-slate-600">示意取 N<sub>A</sub> = 2N<sub>D</sub>。两块电荷矩形等面积、异号。最下一组从上往下为导带底、平衡费米能级和价带顶，能量未按比例画。</div>
    </Panel>
  );
}

export function MosSection() {
  const [p, setP] = useState(false);
  const color = p ? red : blue;
  return (
    <Panel title="增强型 MOS 管 · 切换沟道类型">
      <div className="flex gap-2">
        {[false, true].map(v => (
          <button key={String(v)} type="button" aria-pressed={p === v} onClick={() => setP(v)}
            className="cursor-pointer rounded-lg border border-slate-300 px-4 py-1.5 font-semibold aria-pressed:bg-slate-800 aria-pressed:text-white">
            {v ? 'PMOS' : 'NMOS'}
          </button>
        ))}
      </div>
      <Diagram height={244} label={p ? 'N 阱内的 P 型源漏与空穴沟道' : 'P 型体区内的 N 型源漏与电子沟道'}>
        <rect x="10" y="108" width="420" height="125" rx="6" fill={p ? '#dbeafe' : '#ffe4e6'}/>
        <rect x="117" y="67" width="166" height="27" rx="3" fill="#475569"/>
        <rect x="117" y="94" width="166" height="14" fill="#fde68a"/>
        <path d="M66 61V119 M330 61V119 M200 61V70 M398 61V119" stroke={muted} strokeWidth="5"/>
        <g fontSize="17">
          <text x="66" y="26">源 S</text><text x="200" y="26">栅 G</text><text x="330" y="26">漏 D</text><text x="398" y="26">体 B</text>
          <text x="66" y="51">{p ? '1.8 V' : '0 V'}</text><text x="200" y="51">{p ? '0 V' : '1.8 V'}</text>
          <text x="330" y="51">{p ? '1.6 V' : '0.2 V'}</text><text x="398" y="51">{p ? '1.8 V' : '0 V'}</text>
        </g>
        <text x="200" y="86" fill="white">栅电极</text>
        <path d="M25 108H117V155H25Z M283 108H367V155H283Z" fill={color}/>
        <rect x="376" y="108" width="44" height="33" fill={p ? blue : red}/>
        <g fill="white" fontSize="19">
          <text x="71" y="138">{p ? 'p⁺' : 'n⁺'}</text><text x="325" y="138">{p ? 'p⁺' : 'n⁺'}</text>
          <text x="398" y="131">{p ? 'n⁺' : 'p⁺'}</text>
        </g>
        <path d="M117 108H283V114L117 119Z" fill={color}/>
        <text x="200" y="145" fill={color}>{p ? '空穴 →' : '电子 →'}</text>
        <text x="200" y="178">{p ? 'N 阱' : 'P 型体区'}</text>
        <text x="200" y="212" fill={muted}>黄色薄层为栅介质</text>
      </Diagram>
      <div className="text-sm text-slate-600" aria-live="polite">
        {p ? '源和体接高电位，栅相对源为负。空穴从左向右，常规电流也向右。'
          : '源和体接地，栅相对源为正。电子从左向右，常规电流向左。'}
        图示取阈值绝对值 0.5 V，两种管子都在线性区。
      </div>
    </Panel>
  );
}
function Switch({ x, y, on, label }) {
  return (
    <g transform={'translate(' + x + ' ' + y + ')'}>
      <g stroke={on ? teal : '#64748b'} strokeWidth="4" fill="none" strokeLinecap="round">
        <path d={on ? 'M0 -20V20' : 'M0 -20V-14 M0 20V14L-20 -9'}/>
        <circle cy="-14" r="3" fill="white"/><circle cy="14" r="3" fill="white"/>
      </g>
      <text x="13" y="6" textAnchor="start" fill={on ? teal : muted}>{label} · {on ? '通' : '断'}</text>
    </g>
  );
}

export function NandFigure() {
  const [a, setA] = useState(true);
  const [b, setB] = useState(false);
  const high = !(a && b);
  return (
    <Panel title="CMOS 与非门 · 点按 A 或 B 翻转输入">
      <div className="flex flex-wrap items-center gap-3 font-semibold">
        {[['A', a, setA], ['B', b, setB]].map(([name, value, change]) => (
          <button type="button" className="cursor-pointer rounded-lg border border-slate-300 px-4 py-2 aria-pressed:bg-slate-800 aria-pressed:text-white"
            aria-pressed={value} onClick={() => change(!value)} key={name}>{name} = {Number(value)}</button>
        ))}
        <output aria-live="polite">Y = {Number(high)}</output>
      </div>
      <Diagram height={334} label="两个并联 PMOS 接电源，两个串联 NMOS 接地。绿色高亮从输出到电源或地的完整通路。">
        <text x="198" y="22">VDD</text>
        <text x="45" y="84">上拉</text><text x="45" y="226">下拉</text>
        <g stroke="#94a3b8" strokeWidth="3" fill="none">
          <path d="M198 30V40H108V60 M198 40H288V60 M108 100V120H288V100 M198 120V164 M198 204V222 M198 262V297 M198 142H360"/>
          <path d="M180 297H216 M186 304H210 M193 311H203"/>
        </g>
        <g stroke={teal} strokeWidth="4" fill="none">
          {!a && <path d="M198 30V40H108V60 M108 100V120H198"/>}
          {!b && <path d="M198 30V40H288V60 M288 100V120H198"/>}
          <path d={high ? 'M198 120V142H360' : 'M360 142H198V164 M198 204V222 M198 262V297'}/>
        </g>
        <Switch x={108} y={80} on={!a} label="P(A)"/><Switch x={288} y={80} on={!b} label="P(B)"/>
        <Switch x={198} y={184} on={a} label="N(A)"/><Switch x={198} y={242} on={b} label="N(B)"/>
        <circle cx="198" cy="142" r="5" fill={teal}/>
        <text x="388" y="148" fill={teal} fontWeight="bold">{high ? '高' : '低'}</text>
        <text x="198" y="332">GND</text>
      </Diagram>
      <div className="text-sm text-slate-600">开关等效图。{high ? '下拉至少有一处断开，上拉通往电源。' : '上拉全断，两个下拉开关同时接通，负载放电。'}</div>
    </Panel>
  );
}

export function PackagingFigure() {
  return (
    <Panel title="封装剖面 · 同一对功能裸片的两种放法">
      <Diagram height={326} label="2.5D 裸片并排，信号沿中介层横向走。3D 叠层，信号可以在相邻层间垂直传递。">
        {[0, 1].map(row => (
          <g key={row} transform={'translate(0 ' + row * 166 + ')'}>
            <text x="16" y="20" textAnchor="start" fontWeight="bold">{row ? '3D · 上下堆叠' : '2.5D · 并排互连'}</text>
            <rect x="18" y="118" width="404" height="29" rx="4" fill="#e2e8f0"/>
            <text x="220" y="138">封装基板</text>
            {[84, 128, 172, 216, 260, 304, 348].map(x => <circle key={x} cx={x} cy="112" r="6" fill={muted}/>)}
          </g>
        ))}
        <rect x="44" y="77" width="352" height="29" fill="#a7f3d0"/>
        <text x="100" y="98">中介层</text>
        <rect x="64" y="32" width="130" height="36" rx="4" fill={blue}/>
        <rect x="246" y="32" width="130" height="36" rx="4" fill={teal}/>
        <rect x="76" y="198" width="280" height="32" rx="4" fill={blue}/>
        <rect x="76" y="240" width="280" height="32" rx="4" fill={teal}/>
        <g fill="white">
          <text x="129" y="56">裸片 A</text><text x="311" y="56">裸片 B</text>
          <text x="160" y="220">裸片 A</text><text x="160" y="262">裸片 B</text>
        </g>
        <path d="M174 60V91H266V60 M260 218V252 M280 218V252 M300 218V252" stroke="#d97706" strokeWidth="6" fill="none"/>
      </Diagram>
      <div className="text-sm text-slate-600">橙线只标出裸片间的一部分信号路径，省略供电、散热盖和基板内走线。</div>
    </Panel>
  );
}
