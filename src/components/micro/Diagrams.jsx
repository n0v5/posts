// Static, annotated cross sections. Coordinates are schematic (not mask data).
const sea = '#0e7490';
const copper = '#ad4a0f';
const dark = '#26344b';
const ice = '#d9f1f3';
const sand = '#ffecd2';
const gray = '#e7ebf2';
const rose = '#ffe1e5';

function Block({x,y,w,h=36,c=gray,children}) {
  return <g>
    <rect x={x} y={y} width={w} height={h} rx="3" fill={c}/>
    {children && <text x={x+w/2} y={y+h/2+6}>{children}</text>}
  </g>;
}
function Wire({d,c=dark,width=2.5,dash}) {
  return <path d={d} fill="none" stroke={c} strokeWidth={width} strokeLinejoin="round" strokeDasharray={dash}/>;
}
function Arrow({x,y,u,v,c=sea}) {
  const angle=Math.atan2(v-y,u-x)*180/Math.PI;
  return <g><Wire d={'M'+x+' '+y+'L'+u+' '+v} c={c}/>
    <path d="M0 0L-10 -5V5Z" transform={'translate('+u+' '+v+')rotate('+angle+')'} fill={c}/>
  </g>;
}
function Dot({x,y}) {return <circle cx={x} cy={y} r="4" fill={dark}/>;}

function Scope({title,desc,height,children}) {
  return <figure className="my-6 rounded-xl border border-slate-300 bg-white p-3 text-slate-900 sm:p-5">
    <figcaption className="mb-2 font-semibold">{title}</figcaption>
    <svg role="img" aria-label={desc} viewBox={'0 0 452 '+height} className="mx-auto w-full max-w-xl"
      textAnchor="middle" fill={dark} fontSize="17">
      {children}
    </svg>
    <div className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</div>
  </figure>;
}

export function GateStack(){
  return <Scope title="沿电流方向看沟道截面" height={221}
      desc="浅青色为半导体，橙色为绝缘介质，深青色为栅。平面管从上方控制，鳍式管控制顶面和两侧，环绕栅包围每一片沟道。沿纸面法向通向源漏。">
    <Block x={6} y={146} w={130} h={46} c={ice}>硅体</Block>
    <Block x={12} y={133} w={118} h={13} c="#efaa5c"/>
    <Block x={12} y={85} w={118} h={48} c={sea}/>
    <text x="71" y="115" fill="white">栅</text>
    <Block x={160} y={146} w={130} h={46} c={gray}>隔离层</Block>
    <Wire d="M188 146V51H262V146" c={sea} width={30}/>
    <Wire d="M208 146V70H242V146" c="#efaa5c" width={10}/>
    <Block x={213} y={75} w={24} h={71} c={ice}/>
    <Block x={314} y={22} w={132} h={159} c={sea}/>
    {[38,85,132].map(y=><g key={y}>
      <Block x={327} y={y} w={106} h={33} c="#efaa5c"/>
      <Block x={334} y={y+7} w={92} h={19} c={ice}/>
    </g>)}
    <text x="71" y="215">平面 MOS</text><text x="225" y="215">FinFET</text><text x="380" y="215">纳米片 GAA</text>
  </Scope>;
}

export function Bipolar(){
  return <Scope title="NPN 放大时的电子去向" height={225}
      desc="发射结正偏，电子进入薄基区。少数电子在基区复合，大部分被反偏集电结收集。图中箭头表示电子运动，集电极的常规电流方向相反。">
    <text x="80" y="24">发射极 E</text><text x="216" y="24">基极 B</text><text x="364" y="24">集电极 C</text>
    <Block x={10} y={43} w={156} h={123} c={ice}/>
    <Block x={166} y={43} w={100} h={123} c={rose}/>
    <Block x={266} y={43} w={176} h={123} c={ice}/>
    <text x="84" y="69">n⁺</text><text x="216" y="69">p</text><text x="360" y="69">n</text>
    <Arrow x={53} y={94} u={405} v={94}/><Arrow x={53} y={116} u={405} v={116}/>
    <Arrow x={53} y={141} u={207} v={141} c={copper}/>
    <circle cx="216" cy="141" r="5" fill={copper}/>
    <text x="216" y="191" fill={copper}>基区复合</text>
    <text x="80" y="217">较低电位</text><text x="216" y="217">中间电位</text><text x="366" y="217">较高电位</text>
  </Scope>;
}

export function Pixel(){
  return <Scope title="四管像素的读出次序" height={303}
    desc="复位和转移开关先后作用于同一个浮动扩散节点。先采复位值，再转移光生电子并采信号值。图中两次采样均在行选通的时段内。">
    <Block x={4} y={74} w={96} c={ice}>光电结</Block>
    <Block x={123} y={74} w={72} c={sand}>转移</Block>
    <Block x={273} y={74} w={78} c={ice}>跟随器</Block>
    <Block x={378} y={74} w={70} c={sand}>行选</Block>
    <Block x={193} y={8} w={82} c={sand}>复位</Block>
    <Wire d="M100 92H123 M195 92H273 M234 44V92 M351 92H378 M413 110V135"/>
    <Dot x={234} y={92}/><text x="234" y="130">浮动节点</text>
    <text x="376" y="148">列线</text>
    {['复位','转移','行选'].map((t,i)=><text key={t} x="36" y={182+i*41}>{t}</text>)}
    <Wire d="M75 186H96V161H145V186H434 M75 227H232V202H284V227H434 M75 268H90V243H396V268H434" c={sea}/>
    <Wire d="M185 151V273 M340 151V273" dash="5 4" c={copper}/>
    <text x="185" y="296" fill={copper}>采复位</text><text x="340" y="296" fill={copper}>采信号</text>
  </Scope>;
}

export function CommonSource(){
  return <Scope title="共源级的直流工作点" height={315}
    desc="输入、输出耦合电容在直流下开路。分压器将栅极定在 1 V，漏电阻把 2.7 mA 变成约 1.25 V 压降，静态漏压只剩约 0.55 V。">
    <text x="221" y="21">电源 1.8 V</text>
    <Wire d="M112 36H307 M112 36V64 M307 36V64 M112 114V204 M112 254V287 M112 158H211 M211 130V191 M223 125V196 M223 137H307V114 M223 185H307V287 M89 287H330 M210 287V296 M195 296H225 M203 304H217"/>
    <Block x={61} y={64} w={102} h={50} c={gray}>90 kΩ</Block>
    <Block x={61} y={204} w={102} h={50} c={gray}>112.5 kΩ</Block>
    <Block x={262} y={64} w={90} h={50} c={sand}>463 Ω</Block>
    <Dot x={112} y={158}/><Dot x={307} y={137}/>
    <text x="68" y="148" fill={sea}>栅 1 V</text><text x="374" y="144" fill={sea}>漏 0.55 V</text>
    <text x="255" y="167">NMOS</text>
    <Arrow x={353} y={173} u={353} v={238} c={copper}/>
    <text x="398" y="210" fill={copper}>2.7 mA</text>
    <text x="256" y="259">源 0 V</text>
  </Scope>;
}

export function Sram(){
  return <Scope title="六管 SRAM · 一次读 0 的开始" height={255}
    desc="中间两个反相器交叉耦合，每个含两只管子。另两只是访问管。字线打开后，左位线经低节点放电，右位线近似保持高电位。">
    <Wire d="M27 52V226 M425 52V226 M27 136H72 M132 136H172V82H202 M250 82H280V136H320 M380 136H425 M172 136V189H202 M250 189H280V136"/>
    <Wire d="M102 111V44H350V111" c={copper}/>
    <text x="226" y="26" fill={copper}>字线 WL</text>
    <text x="27" y="34">BL</text><text x="423" y="34">BLB</text>
    <Block x={72} y={111} w={60} h={50} c={sand}>访问</Block>
    <Block x={320} y={111} w={60} h={50} c={sand}>访问</Block>
    <path d="M202 60V104L241 82Z M250 167V211L211 189Z" fill={sea}/>
    <circle cx="246" cy="82" r="5" fill="white" stroke={sea} strokeWidth="2"/>
    <circle cx="206" cy="189" r="5" fill="white" stroke={sea} strokeWidth="2"/>
    <Dot x={172} y={136}/><Dot x={280} y={136}/>
    <text x="156" y="118" fill={sea}>0</text><text x="296" y="118" fill={sea}>1</text>
    <text x="61" y="248">略降</text><text x="392" y="248">保持</text>
  </Scope>;
}

export function Systolic(){
  return <Scope title="先看一拍，两个输入如何在阵列中相遇" height={330}
    desc="青色的 A 从左向右，橙色的 B 从上向下。每格把乘积加到本地的 C。第 i 行和第 j 列分别延迟 i、j 拍，同一个 k 就会同时抵达。">
    {[0,1,2].map(i=><g key={i}>
      <text x="51" y={108+i*87} fill={sea}>A({i}, k)</text>
      <text x={152+i*116} y="21" fill={copper}>B(k, {i})</text>
      <Arrow x={86} y={102+i*87} u={111} v={102+i*87}/>
      <Arrow x={152+i*116} y={32} u={152+i*116} v={72} c={copper}/>
      {[0,1,2].map(j=><g key={j} transform={'translate('+(112+j*116)+' '+(73+i*87)+')'}>
        <Block x={0} y={0} w={80} h={58} c={ice}>C({i}, {j})</Block>
        {i<2 && <Arrow x={40} y={59} u={40} v={85} c={copper}/>}
        {j<2 && <Arrow x={81} y={29} u={114} v={29}/>}
      </g>)}
    </g>)}
  </Scope>;
}

export function Pattern(){
  return <Scope title="正胶开窗后，底下的膜何时才消失" height={345}
    desc="在同一处截面比较四步。显影只移除曝光区的正胶，刻蚀才将窗口转到薄膜里。实际边缘会有斜率，掩膜也会被消耗。">
    {['曝光','显影','刻蚀','去胶'].map((t,i)=><g key={t} transform={'translate(0 '+(27+80*i)+')'}>
      <text x="52" y="40">{i+1} · {t}</text>
      <rect x="109" y="40" width="323" height="24" fill={gray}/>
      <text x="274" y="58">衬底</text>
      <path d={i<2?'M109 31H432':'M109 31H230 M310 31H432'} stroke={sea} strokeWidth="18"/>
      {i<3 && <path d="M109 11H230 M310 11H432" stroke="#fbbf78" strokeWidth="22"/>}
      {i===0 && <g>
        <rect x="230" width="80" height="22" fill={sand}/>
        {[246,270,294].map(x=><Arrow key={x} x={x} y={-24} u={x} v={17} c={copper}/>)}
        <text x="154" y="17">正胶</text><text x="384" y="37" fill="white">薄膜</text>
      </g>}
    </g>)}
  </Scope>;
}

export function Inverter(){
  return <Scope title="一只平面 CMOS 反相器的截面" height={294}
    desc="左侧 NMOS 在 P 阱，右侧 PMOS 在 N 阱。两漏由金属相连作输出，两栅接同一输入，栅之间的连线位于截面以外。略去阱接触和侧墙。">
    <Block x={6} y={158} w={220} h={120} c={rose}/>
    <Block x={226} y={158} w={220} h={120} c={ice}/>
    <text x="116" y="250">P 阱</text><text x="336" y="250">N 阱</text>
    <rect x="207" y="158" width="38" height="65" fill="#ccd5df"/>
    <text x="226" y="206" fontSize="14">隔离</text>
    {['地','漏','漏','电源'].map((t,i)=>{
      const x=[46,170,282,406][i];
      return <g key={i}>
        <path stroke="#64748b" strokeWidth="14" d={'M'+x+' 52V158'}/>
        <rect x={x-30} y="158" width="60" height="43" fill={i<2?sea:copper}/>
        <text x={x} y="186" fill="white">{i<2?'n⁺':'p⁺'}</text>
        <text x={x} y="32">{t}</text>
      </g>;
    })}
    {[76,312].map(x=><g key={x}>
      <rect x={x} y="148" width="64" height="10" fill="#f3b64f"/>
      <Block x={x} y={100} w={64} h={48} c={gray}>栅</Block>
      <text x={x+32} y="88">输入</text>
    </g>)}
    <Wire d="M12 52H75 M151 52H301 M377 52H440" width={14} c="#64748b"/>
    <text x="226" y="32" fill={sea}>输出</text>
  </Scope>;
}

export function Scan(){
  return <Scope title="扫描测试的两种接法" height={268}
    desc="功能拍让组合逻辑决定下一状态。扫描拍把触发器接成一条移位链。实际每个扫描触发器前有选择器，两种接法共用同一批存储节点。">
    <text x="75" y="24">功能模式</text>
    <text x="75" y="163">扫描模式</text>
    {[0,1].map(i=><g key={i} transform={'translate(0 '+(40+139*i)+')'}>
      {[0,1,2].map(j=><Block key={j} x={46+146*j} y={0} w={66} h={51} c={ice}>DFF {j}</Block>)}
      {[0,1].map(j=>i===0?<g key={j}>
        <Block x={119+146*j} y={7} w={66} h={37} c={sand}>逻辑</Block>
        <Wire d={'M'+(112+146*j)+' 26h7m66 0h7'}/>
      </g>:<Arrow key={j} x={112+146*j} y={26} u={192+146*j} v={26}/>)}
      <Arrow x={5} y={26} u={46} v={26}/><Arrow x={404} y={26} u={447} v={26}/>
    </g>)}
    <text x="226" y="121">时钟捕获计算结果</text>
    <text x="226" y="258">逐拍移入与移出测试位</text>
  </Scope>;
}

export function CurrentBudget(){
  const parts=[['模拟链与转换',32],['处理器',20],['常开资源',8],['无线收发',5.6],['稳压与漏电',5],['事件存储',.23]];
  return <Scope title="电池侧的平均电流分配" height={315}
    desc="按每年 8760 小时、700 mAh 可用电量，预算约 79.9 μA。条形长度按电流线性排列，第二项成立的前提是每秒只唤醒处理器 5 ms。">
    {parts.map(([t,v],i)=><g key={t} transform={'translate(0 '+(i*41+6)+')'}>
      <text x="117" y="21" textAnchor="end">{t}</text>
      <rect x="129" y="2" width={v*7} height="25" fill={i===1?copper:sea} rx="2"/>
      <text x="447" y="21" textAnchor="end">{v} μA</text>
    </g>)}
    <rect x="13" y="257" width="426" height="16" fill={gray}/>
    <rect x="13" y="257" width={426*70.83/79.9} height="16" fill={sea}/>
    <text x="13" y="301" textAnchor="start">已用约 70.83 μA</text>
    <text x="439" y="301" textAnchor="end" fill={copper}>余量约 9.1 μA</text>
  </Scope>;
}
