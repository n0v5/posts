// Each model returns physical axis limits, samples and independently computed readouts.
// Logarithmic axes use base-10 coordinates, marked in the label.
const { PI, sqrt, log10, exp, cos, abs, min, max } = Math;
const db = x => 20 * log10(x);
const fixed = (x, digits = 2) => x.toFixed(digits);
const line = (label, fn) => ({ label, fn });

export const models = {
  band: {
    title: '两条能带怎样分开', controls: [['胞间跃迁 t₂', 0, 2, 0.05, 0.6, 'eV']],
    hint: '胞内跃迁固定为 1 eV。把两种键调到等强，观察区边界的两支能量。横轴按新布里渊区边界归一化。',
    plot(t) {
      const energy = k => sqrt(max(0, 1 + t * t + 2 * t * cos(PI * k)));
      return { x: [-1, 1, '2ka / π'], y: [-3, 3, '能量 (eV)'],
        series: [line('上带', energy), line('下带', k => -energy(k))],
        result: '区边界带隙 ' + fixed(2 * abs(1 - t)) + ' eV' };
    }
  },
  doping: {
    title: '在受主与施主之间连续过渡',
    controls: [['净掺杂 / nᵢ', -50, 50, 0.5, 10, '']],
    hint: '横轴为净施主浓度与本征浓度之比，纵轴用常用对数。假定完全电离、非简并、热平衡。把竖线移到零点观察交叉。',
    plot(v) {
      const n = x => (x + sqrt(x*x + 4)) / 2;
      return { x: [-50, 50, 'ΔN / nᵢ'], y: [-2, 2, 'log₁₀ (浓度 / nᵢ)'], marker: v,
        series: [line('电子', x => log10(n(x))), line('空穴', x => -log10(n(x)))],
        result: 'n / nᵢ = ' + fixed(n(v), 3) + '　p / nᵢ = ' + fixed(1 / n(v), 3) };
    }
  },
  diffusion: {
    title: '光斑的展宽、平移和衰减',
    controls: [['关光后的时间', 0, 3, 0.05, 1, 'μs'], ['漂移速度', -50, 50, 5, 0, 'm/s']],
    hint: '初始标准差 20 μm，扩散系数 30 cm²/s，寿命 2 μs。纵轴相对于初始峰值归一化，面积按全空间积分。',
    plot(t,v) {
      const s = sqrt(400 + 6000*t), fraction = exp(-t/2);
      return { x: [-400, 400, '位置 (μm)'], y: [0, 1, '相对过剩浓度'],
        series: [line('初始', x => exp(-x*x/800)), line('当前', x => fraction*20/s*exp(-0.5*((x-v*t)/s)**2))],
        result: '标准差 ' + fixed(s,1) + ' μm · 总面积剩 ' + fixed(100*fraction,1) + '% · 峰高剩 ' + fixed(2000*fraction/s,1) + '%' };
    }
  },
  scale: {
    title: '缩小尺寸以后，电源电压要降多少',
    controls: [['尺寸缩小因子 κ', 1.2, 3, 0.1, 2, ''], ['从恒场到恒压的位置', 0, 100, 1, 50, '%']],
    hint: '横轴是电压相对原值。工作频率随理想门延迟的倒数变化。竖线从恒场电压移到原电压时，注意单位面积发热。',
    plot(k,p) {
      const v = 1/k + (1-1/k)*p/100;
      return { x: [min(0.9,1/k), 1, '电压比'], y: [0, max(1.2,k**3), '相对原值的倍率'], marker: v,
        series: [line('功耗密度', x => (k*x)**3),line('门延迟', x => 1/(k*k*x))],
        result: '电压 ' + fixed(v,3) + ' 倍 · 延迟 ' + fixed(1/(k*k*v),3) + ' 倍 · 动态功耗密度 ' + fixed((k*v)**3) + ' 倍' };
    }
  },
  buck: {
    title: '大管和小管的损耗交点',
    controls: [['开关频率',100,1500,50,500,'kHz'],['负载电流',0,8,0.1,5,'A']],
    hint: '忽略纹波。小管等效电阻 12.5 mΩ，每周期开关能量 400 nJ。大管为 7.5 mΩ 与 500 nJ。只比较这两类损耗。',
    plot(f,i) {
      const a = x => .0125*x*x+.0004*f, b = x => .0075*x*x+.0005*f;
      return { x:[0,8,'电流 (A)'], y:[0,1.5,'功耗 (W)'], marker:i,
        series:[line('小管',a),line('大管',b)],
        result:'交点 '+fixed(sqrt(.02*f))+' A · 小管 '+fixed(a(i),3)+' W · 大管 '+fixed(b(i),3)+' W' };
    }
  },
  photon: {
    title: '把同一秒曝光分成多次',
    controls:[['一秒收集的电子数',10,1000,10,100,''],['单次读出噪声',0,15,0.5,5,'e⁻'],['分段次数',1,20,1,10,'次']],
    hint:'保持总曝光不变，各次读出噪声独立。忽略暗电流、背景和饱和，横轴只有整数次具有物理意义。',
    plot(n,s,k) {
      const snr = x => n/sqrt(n+x*s*s);
      return { x:[1,20,'曝光次数'], y:[0, sqrt(n)*1.1,'信噪比（线性）'], marker:k,
        series:[line('分段叠加',snr),line('光子极限',()=>sqrt(n))],
        result:'一次曝光 '+fixed(snr(1))+' · 分段叠加 '+fixed(snr(k))+' · 理想光子极限 '+fixed(sqrt(n)) };
    }
  },
  mems: {
    title: '质量块的谐振峰和可用带宽',
    controls:[['谐振频率',1,8,0.25,4,'kHz'],['品质因数 Q',0.3,5,0.01,0.71,'']],
    hint:'虚线代表 800 Hz。纵轴是位移增益相对静态值的分贝数，静态灵敏度另列在图下。留意低频灵敏度和频带平坦度怎样同时变化。',
    plot(f,q) {
      const gain = x => 1/Math.hypot(1-(x/f)**2,x/f/q);
      return { x:[0,10,'频率 (kHz)'], y:[-45,15,'相对增益 (dB)'], marker:.8,
        series:[line('机械响应',x=>db(gain(x)))],
        result:'静态 '+fixed(9.80665e9/(2000*PI*f)**2,1)+' nm/g · 800 Hz 处 '+fixed(gain(.8),4)+' 倍' };
    }
  },
  feedback: {
    title:'第二个极点怎样改变稳定性',
    controls:[['第二极点频率',10,500,5,100,'kHz'],['反馈系数 β',0.05,1,0.05,0.1,'']],
    hint:'开环直流增益 10 万倍，第一极点 10 Hz。横轴每增加 1，频率乘 10。竖线标出环路增益等于 0 dB 的位置。',
    plot(p,b) {
      const a=10, c=p*1000, t=1e5*b;
      const w=sqrt(2*(t*t-1)/((1/a**2+1/c**2)+sqrt((1/a**2+1/c**2)**2+4*(t*t-1)/(a*c)**2)));
      const pm=180-(Math.atan(w/a)+Math.atan(w/c))*180/PI;
      return { x:[1,7,'log₁₀ (频率 / Hz)'], y:[-120,100,'环路增益 (dB)'], marker:log10(w),
        series:[line('双极点',x=>db(t/Math.hypot(1,10**x/a)/Math.hypot(1,10**x/c))),line('只有主极点',x=>db(t/Math.hypot(1,10**x/a)))],
        result:'穿越频率 '+fixed(w/1000,1)+' kHz · 相位裕量 '+fixed(pm,1)+'°' };
    }
  },
  alias: {
    title:'两个频率，同一列样本',
    controls:[['模拟输入频率',100,7900,100,3400,'Hz']],
    hint:'采样率固定 4000 Hz。圆点代表真实采样时刻，改变输入频率会看到橙色低频波形在奈奎斯特频率处折返。',
    plot(f) {
      const g=abs(f-4000*Math.round(f/4000)), wave=hz=>x=>cos(PI*hz*x/500);
      return { x:[0,2,'时间 (ms)'],y:[-1.2,1.2,'采样前幅度'],
        series:[line('输入',wave(f)),line('折回基带',wave(g))],
        points:Array.from({length:9},(_,j)=>[j/4,wave(f)(j/4)]),
        result:'输入 '+f+' Hz · 数字域等效频率 '+g+' Hz' };
    }
  },
  radio: {
    title:'带宽、路径损耗与接收余量',
    controls:[['噪声带宽',0.1,5,0.1,1,'MHz'],['距离',1,100,1,10,'m'],['额外损耗',0,50,1,0,'dB']],
    hint:'自由空间、2.4 GHz、发射 0 dBm、两端天线增益 0 dBi。噪声系数取 5.72 dB，要求信噪比 10 dB。额外损耗包括遮挡等因素。',
    plot(b,d,l) {
      const limit=-174+10*log10(b*1e6)+15.72, rx=x=>-db(4*PI*x/.125)-l;
      return { x:[1,100,'距离 (m)'],y:[-140,-30,'接收功率 (dBm)'],marker:d,
        series:[line('接收电平',rx),line('解调门限',()=>limit)],
        result:'接收 '+fixed(rx(d),1)+' dBm · 余量 '+fixed(rx(d)-limit,1)+' dB' };
    }
  },
  logic: {
    title:'反相器的翻转点',
    controls:[['上拉与下拉强度比',0.25,4,0.05,1,''],['输入电压',0,1.8,0.01,0.9,'V']],
    hint:'电源 1.8 V，两个阈值绝对值均为 0.4 V。用平方律加弱沟道长度调制，逐点求两管电流相等的输出。虚线跟随输入。',
    plot(r,v) {
      const i=(u,d)=>{const z=max(0,min(u,d));return z*(u-z/2)*(1+.05*d)};
      function fn(x){
        let lo=0,hi=1.8;
        for(let j=0;j<32;j++){
          const y=(lo+hi)/2;
          if(i(x-.4,y)>r*i(1.4-x,1.8-y))hi=y;else lo=y;
        }
        return (lo+hi)/2;
      }
      return { x:[0,1.8,'输入 (V)'],y:[0,1.8,'输出 (V)'],marker:v,
        series:[line('反相器',fn),line('输入等于输出',x=>x)],
        result:'输入 '+fixed(v)+' V · 输出 '+fixed(fn(v),3)+' V' };
    }
  },
  dram: {
    title:'DRAM 读出窗口',controls:[['存储电容',5,50,1,20,'fF'],['位线电容',50,400,5,180,'fF']],
    hint:'电源 1 V，位线先预充到 0.5 V。所画为共享电荷后、放大之前的位线电压偏移。',
    plot(c,b){
      const a=x=>500*c/(x+c);
      return { x:[50,400,'位线电容 (fF)'],y:[-260,260,'差值 (mV)'],marker:b,
        series:[line('存 1',a),line('存 0',x=>-a(x))],result:'单侧信号 '+fixed(a(b),1)+' mV · 两种状态相距 '+fixed(2*a(b),1)+' mV' };
    }
  },
  roof: {
    title:'算力上限与外存带宽',
    controls:[['峰值算力',10,500,10,100,'TOPS'],['外存带宽',0.1,5,0.1,1,'TB/s'],['复用次数',1,256,1,32,'次']],
    hint:'每字节权重每次复用计两次运算，忽略激活和输出流量。横轴是以 2 为底的运算强度对数。',
    plot(p,b,n){
      const a=x=>min(p,b*2**x);
      return { x:[0,9,'log₂ (op/B)'],y:[0,p*1.1,'吞吐 (TOPS)'],marker:Math.log2(n*2),
        series:[line('可达上界',a)],result:'分界 '+fixed(p/b,1)+' op/B · 当前上界 '+fixed(min(p,2*n*b),1)+' TOPS · '+(2*n*b<p?'受带宽限制':'触及算力上界') };
    }
  },
  implant: {
    title:'退火时杂质守恒与剖面展宽',
    controls:[['扩散长度 √(2Dt)',0,60,1,20,'nm']],
    hint:'教学模型使用无限介质中的高斯初态，射程 200 nm，初始标准差 20 nm，总剂量每平方厘米 10¹³。忽略表面与电激活变化。',
    plot(l){
      const s=Math.hypot(20,l), n=w=>x=>100/(sqrt(2*PI)*w)*exp(-.5*((x-200)/w)**2);
      return { x:[0,400,'深度 (nm)'],y:[0,2.1,'浓度 (10¹⁸ cm⁻³)'],series:[line('注入后',n(20)),line('退火后',n(s))],
        result:'标准差 '+fixed(s,1)+' nm · 中心浓度 '+fixed(n(s)(200),3)+' × 10¹⁸ cm⁻³' };
    }
  },
  optics: {
    title:'光刻分辨率与焦深',
    controls:[['曝光波长',13.5,193,0.5,193,'nm'],['数值孔径',0.25,1.35,0.01,1.35,'']],
    hint:'固定 k₁ = 0.35、k₂ = 0.5，纵轴取常用对数。滑块用来分离变量，并非每种波长和孔径组合都有相应设备。可比较 193 nm、1.35 与 13.5 nm、0.33。',
    plot(l,n){
      const cd=x=>.35*l/x, dof=x=>.5*l/(x*x);
      return { x:[.25,1.35,'NA'],y:[0,3.3,'log₁₀ (长度 / nm)'],marker:n,series:[line('分辨尺寸',x=>log10(cd(x))),line('焦深',x=>log10(dof(x)))],
        result:'分辨尺寸 '+fixed(cd(n),1)+' nm · 焦深 '+fixed(dof(n),1)+' nm' };
    }
  },
  heat: {
    title:'脉冲负载的升温与冷却',
    controls:[['热阻',2,40,1,15,'K/W'],['功率',0.5,8,0.5,4,'W'],['通电时间',1,50,1,20,'s']],
    hint:'环境 25 °C，单热容 1 J/K。功率在通电结束时归零。按恒定热阻计算，超过器件额定温度的部分只是数学外推。',
    plot(r,p,t){
      const temp=x=>25+r*p*(1-exp(-min(x,t)/r))*exp(-max(0,x-t)/r);
      return { x:[0,100,'时间 (s)'],y:[20,max(45,Math.ceil(temp(t)/10)*10+5),'结温 (°C)'],marker:t,series:[line('结温',temp)],
        result:'脉冲峰值 '+fixed(temp(t),1)+' °C · 若一直通电，稳态 '+fixed(25+r*p,1)+' °C' };
    }
  },
  'yield': {
    title:'面积、缺陷与好裸片成本',
    controls:[['缺陷密度',0,0.8,0.01,0.2,'/cm²'],['系统总面积',0.2,6,0.1,4,'cm²']],
    hint:'每平方厘米加工费为 1，缺陷独立均匀，分拆后先筛选再配对。暂不计晶圆圆边、冗余、额外接口和封装费用。',
    plot(d,a){
      const cost=x=>x*exp(d*x),pair=x=>x*exp(d*x/2);
      return { x:[0,6,'总面积 (cm²)'],y:[0,Math.ceil(cost(6)),'每套成本'],marker:a,series:[line('单片',cost),line('两片配对',pair)],
        result:'单片 '+fixed(cost(a))+' · 两小片 '+fixed(pair(a))+' · 差额 '+fixed(cost(a)-pair(a)) };
    }
  }
};
