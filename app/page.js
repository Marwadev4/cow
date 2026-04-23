"use client";

import React, { useEffect, useState } from 'react';

const MiniCowSVG = ({ bodyColor, spotColor }) => (
  <svg className="mini-cow" viewBox="0 0 100 70" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="55" cy="40" rx="35" ry="20" fill={bodyColor} stroke="#6b3a1f" strokeWidth="1.5"/>
    <ellipse cx="40" cy="35" rx="12" ry="9" fill={spotColor} opacity="0.6"/>
    <path d="M25 32 Q18 25 15 20" stroke={bodyColor} strokeWidth="10" fill="none" strokeLinecap="round"/>
    <ellipse cx="14" cy="18" rx="12" ry="10" fill={bodyColor} stroke="#6b3a1f" strokeWidth="1.5"/>
    <circle cx="9" cy="15" r="2.5" fill="#1a0f05"/>
    <ellipse cx="11" cy="23" rx="5" ry="3" fill="#e8c4b8"/>
    <path d="M10 8 Q6 2 3 0" stroke="#c9960a" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <path d="M20 6 Q24 0 27 -1" stroke="#c9960a" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <rect x="32" y="56" width="8" height="14" rx="3" fill={bodyColor} stroke="#6b3a1f" strokeWidth="1.5"/>
    <rect x="48" y="57" width="8" height="13" rx="3" fill={bodyColor} stroke="#6b3a1f" strokeWidth="1.5"/>
    <rect x="68" y="56" width="8" height="14" rx="3" fill={bodyColor} stroke="#6b3a1f" strokeWidth="1.5"/>
    <rect x="82" y="57" width="8" height="13" rx="3" fill={bodyColor} stroke="#6b3a1f" strokeWidth="1.5"/>
    <path d="M88 42 Q96 35 94 28" stroke="#6b3a1f" strokeWidth="2" fill="none" strokeLinecap="round"/>
  </svg>
);

export default function Home() {
  const [stars, setStars] = useState([]);
  const [bgSpots, setBgSpots] = useState([]);
  const [miniCows, setMiniCows] = useState([]);

  useEffect(() => {
    // Generate Stars
    const newStars = [];
    for (let i = 0; i < 120; i++) {
      newStars.push({
        id: i,
        size: Math.random() * 2.5 + 0.5,
        top: Math.random() * 100,
        left: Math.random() * 100,
        d: 2 + Math.random() * 4,
        delay: -(Math.random() * 5)
      });
    }
    setStars(newStars);

    // Generate Background Spots
    const spotColors = [
      'rgba(107,58,31,VAR)',   // dark brown
      'rgba(74,40,16,VAR)',    // deep brown
      'rgba(90,46,16,VAR)',    // mid brown
      'rgba(201,150,10,VAR)',  // gold
      'rgba(62,32,10,VAR)',    // near-black brown
    ];
    const newSpots = [];
    const count = 28;
    for (let i = 0; i < count; i++) {
      const w = 60 + Math.random() * 220;
      const h = w * (0.45 + Math.random() * 0.55);
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const rot = Math.random() * 360;
      const op = 0.04 + Math.random() * 0.09;
      const col = spotColors[Math.floor(Math.random() * spotColors.length)].replace('VAR', op);
      const dur = 14 + Math.random() * 20;
      const delay = -(Math.random() * 20);
      const dx1 = (Math.random() - 0.5) * 20;
      const dy1 = (Math.random() - 0.5) * 20;
      const dx2 = (Math.random() - 0.5) * 16;
      const dy2 = (Math.random() - 0.5) * 16;
      const r = () => 30 + Math.random() * 40;
      
      newSpots.push({
        id: i,
        w, h, x, y, rot, op, col, dur, delay, dx1, dy1, dx2, dy2,
        borderRadius: `${r()}% ${r()}% ${r()}% ${r()}% / ${r()}% ${r()}% ${r()}% ${r()}%`
      });
    }
    setBgSpots(newSpots);

    // Generate Mini Cows for Parade
    const cowColors = ['#f5ead6','#d4c4aa','#e8d8b8','#f0e4cc'];
    const sColors = ['#6b3a1f','#4a2810','#8a4a2a'];
    const newCows = [];
    for (let i = 0; i < 12; i++) {
      newCows.push({
        id: i,
        bodyColor: cowColors[i % cowColors.length],
        spotColor: sColors[i % sColors.length]
      });
    }
    setMiniCows(newCows);

    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.15 });

    const animatedElements = document.querySelectorAll('.fact-card, .tl-item');
    animatedElements.forEach((el, i) => {
      el.style.transitionDelay = (i * 0.1) + 's';
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);


  return (
    <>
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
        {bgSpots.map(spot => (
          <div
            key={spot.id}
            className="bg-spot"
            style={{
              width: `${spot.w}px`,
              height: `${spot.h}px`,
              left: `${spot.x}%`,
              top: `${spot.y}%`,
              background: spot.col,
              borderRadius: spot.borderRadius,
              '--rot': `${spot.rot}deg`,
              '--sop': spot.op,
              '--sd': `${spot.dur}s`,
              '--sdelay': `${spot.delay}s`,
              '--dx1': `${spot.dx1}px`,
              '--dy1': `${spot.dy1}px`,
              '--dx2': `${spot.dx2}px`,
              '--dy2': `${spot.dy2}px`,
            }}
          />
        ))}
      </div>

      <div id="hero">
        <div className="stars">
          {stars.map(star => (
            <div
              key={star.id}
              className="star"
              style={{
                width: `${star.size}px`,
                height: `${star.size}px`,
                top: `${star.top}%`,
                left: `${star.left}%`,
                '--d': `${star.d}s`,
                '--delay': `${star.delay}s`
              }}
            />
          ))}
        </div>

        <svg id="hero-cow" viewBox="0 0 600 420" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="bodyGrad" cx="45%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#fdf6e9"/>
              <stop offset="60%" stopColor="#f5ead6"/>
              <stop offset="100%" stopColor="#d4b896"/>
            </radialGradient>
            <radialGradient id="spotGrad1" cx="50%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#5a2d10"/>
              <stop offset="100%" stopColor="#3d1e08"/>
            </radialGradient>
            <radialGradient id="spotGrad2" cx="50%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#4a2210"/>
              <stop offset="100%" stopColor="#2e1505"/>
            </radialGradient>
            <radialGradient id="headGrad" cx="40%" cy="38%" r="58%">
              <stop offset="0%" stopColor="#fdf6e9"/>
              <stop offset="70%" stopColor="#f0e2cc"/>
              <stop offset="100%" stopColor="#d4b896"/>
            </radialGradient>
            <radialGradient id="noseGrad" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#f2cfc2"/>
              <stop offset="100%" stopColor="#d4a090"/>
            </radialGradient>
            <radialGradient id="udderGrad" cx="50%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#f8ddd5"/>
              <stop offset="100%" stopColor="#e0b0a0"/>
            </radialGradient>
            <linearGradient id="hornGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8a6010"/>
              <stop offset="50%" stopColor="#c9960a"/>
              <stop offset="100%" stopColor="#e8c060"/>
            </linearGradient>
            <radialGradient id="bellGrad" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#e8c060"/>
              <stop offset="100%" stopColor="#a07808"/>
            </radialGradient>
            <linearGradient id="legGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d4b896"/>
              <stop offset="40%" stopColor="#f5ead6"/>
              <stop offset="100%" stopColor="#c8a87a"/>
            </linearGradient>
            <radialGradient id="eyeGrad" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#3d2010"/>
              <stop offset="100%" stopColor="#0a0500"/>
            </radialGradient>
            <radialGradient id="shadowGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#000" stopOpacity="0.35"/>
              <stop offset="100%" stopColor="#000" stopOpacity="0"/>
            </radialGradient>
            <filter id="softBlur">
              <feGaussianBlur stdDeviation="3"/>
            </filter>
          </defs>

          <ellipse cx="295" cy="408" rx="200" ry="14" fill="url(#shadowGrad)" filter="url(#softBlur)"/>

          <g id="cow-tail">
            <path d="M468 258 Q520 215 515 178 Q510 155 496 160 Q490 162 492 172 Q495 185 492 200 Q488 220 465 248" 
                  stroke="#6b3a1f" strokeWidth="7" fill="none" strokeLinecap="round"/>
            <ellipse cx="494" cy="158" rx="16" ry="22" fill="#4a2810" transform="rotate(-10 494 158)"/>
            <ellipse cx="494" cy="156" rx="10" ry="16" fill="#6b3a1f" transform="rotate(-10 494 156)"/>
          </g>

          <path d="M360 298 Q358 320 355 345 Q353 358 350 370" stroke="url(#legGrad)" strokeWidth="32" fill="none" strokeLinecap="round"/>
          <ellipse cx="350" cy="376" rx="20" ry="10" fill="#3d1e08"/>
          <path d="M405 302 Q403 326 400 352 Q398 364 396 374" stroke="url(#legGrad)" strokeWidth="30" fill="none" strokeLinecap="round"/>
          <ellipse cx="396" cy="380" rx="19" ry="9" fill="#2e1505"/>

          <ellipse cx="300" cy="245" rx="182" ry="112" fill="url(#bodyGrad)" stroke="#c8a87a" strokeWidth="2"/>
          <ellipse cx="300" cy="310" rx="170" ry="30" fill="#d4b896" opacity="0.4"/>
          <ellipse cx="240" cy="195" rx="60" ry="35" fill="#fdf6e9" opacity="0.5"/>

          <path d="M310 168 Q355 155 390 175 Q420 195 415 230 Q408 260 375 265 Q340 268 318 250 Q295 230 300 205 Q305 183 310 168Z" 
                fill="url(#spotGrad1)" opacity="0.85"/>
          <path d="M215 225 Q248 208 278 215 Q300 222 298 248 Q295 268 268 272 Q240 274 222 258 Q208 242 215 225Z"
                fill="url(#spotGrad2)" opacity="0.8"/>
          <ellipse cx="450" cy="255" rx="22" ry="18" fill="#4a2810" opacity="0.6" transform="rotate(15 450 255)"/>

          <path d="M168 298 Q165 325 162 352 Q160 365 158 376" stroke="url(#legGrad)" strokeWidth="30" fill="none" strokeLinecap="round"/>
          <ellipse cx="158" cy="382" rx="19" ry="9" fill="#3d1e08"/>
          <path d="M215 303 Q212 330 210 356 Q209 368 208 378" stroke="url(#legGrad)" strokeWidth="28" fill="none" strokeLinecap="round"/>
          <ellipse cx="208" cy="384" rx="18" ry="9" fill="#2e1505"/>

          <ellipse cx="268" cy="338" rx="48" ry="28" fill="url(#udderGrad)" stroke="#d4a090" strokeWidth="1.5"/>
          <path d="M248 354 Q246 365 244 372" stroke="#e0b0a0" strokeWidth="7" fill="none" strokeLinecap="round"/>
          <path d="M262 358 Q261 369 260 376" stroke="#e0b0a0" strokeWidth="7" fill="none" strokeLinecap="round"/>
          <path d="M278 358 Q278 369 278 376" stroke="#e0b0a0" strokeWidth="7" fill="none" strokeLinecap="round"/>
          <path d="M293 354 Q294 365 295 372" stroke="#e0b0a0" strokeWidth="7" fill="none" strokeLinecap="round"/>

          <path d="M152 202 Q128 178 118 152 Q112 128 122 110" 
                stroke="#f0e2cc" strokeWidth="56" fill="none" strokeLinecap="round"/>
          <path d="M152 202 Q128 178 118 152 Q112 128 122 110" 
                stroke="#c8a87a" strokeWidth="58" fill="none" strokeLinecap="round" opacity="0.15"/>
          <path d="M130 165 Q118 178 115 192 Q112 205 120 210" 
                stroke="#d4b896" strokeWidth="14" fill="none" strokeLinecap="round" opacity="0.7"/>

          <ellipse cx="118" cy="100" rx="68" ry="60" fill="url(#headGrad)" stroke="#c8a87a" strokeWidth="2"/>
          <ellipse cx="105" cy="88" rx="40" ry="30" fill="#fdf6e9" opacity="0.45"/>
          <path d="M88 68 Q108 55 130 62 Q148 70 145 90 Q142 108 122 112 Q102 115 90 100 Q80 85 88 68Z"
                fill="#4a2810" opacity="0.55"/>

          <path d="M88 52 Q72 24 56 14 Q48 10 44 14" stroke="url(#hornGrad)" strokeWidth="9" fill="none" strokeLinecap="round"/>
          <circle cx="44" cy="15" r="5" fill="#c9960a"/>
          <path d="M148 46 Q166 18 182 8 Q190 4 194 8" stroke="url(#hornGrad)" strokeWidth="9" fill="none" strokeLinecap="round"/>
          <circle cx="194" cy="9" r="5" fill="#c9960a"/>

          <g id="cow-ear-l">
            <ellipse cx="66" cy="72" rx="18" ry="28" fill="#e8d8c0" stroke="#b89870" strokeWidth="2" transform="rotate(-25 66 72)"/>
            <ellipse cx="66" cy="72" rx="10" ry="18" fill="#f2cfc2" opacity="0.7" transform="rotate(-25 66 72)"/>
          </g>
          <ellipse cx="172" cy="65" rx="18" ry="28" fill="#e8d8c0" stroke="#b89870" strokeWidth="2" transform="rotate(22 172 65)"/>
          <ellipse cx="172" cy="65" rx="10" ry="18" fill="#f2cfc2" opacity="0.7" transform="rotate(22 172 65)"/>

          <ellipse cx="148" cy="86" rx="12" ry="10" fill="#1a0a02" opacity="0.12"/>
          <circle cx="148" cy="85" r="10" fill="url(#eyeGrad)"/>
          <circle cx="148" cy="85" r="6.5" fill="#2a1208"/>
          <ellipse cx="148" cy="85" rx="3.5" ry="5" fill="#060200"/>
          <circle cx="145" cy="82" r="2.8" fill="white" opacity="0.85"/>
          <circle cx="151" cy="88" r="1.4" fill="white" opacity="0.45"/>
          <ellipse id="cow-eye-lid-r" cx="148" cy="83" rx="10" ry="7" fill="#e8d8c0"/>
          <path d="M138 80 Q148 76 158 80" stroke="#8a5a30" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
          <line x1="139" y1="79" x2="136" y2="74" stroke="#4a2810" strokeWidth="1.2" strokeLinecap="round"/>
          <line x1="144" y1="77" x2="143" y2="71" stroke="#4a2810" strokeWidth="1.2" strokeLinecap="round"/>
          <line x1="149" y1="76" x2="149" y2="70" stroke="#4a2810" strokeWidth="1.2" strokeLinecap="round"/>
          <line x1="154" y1="77" x2="156" y2="72" stroke="#4a2810" strokeWidth="1.2" strokeLinecap="round"/>
          <line x1="158" y1="79" x2="161" y2="75" stroke="#4a2810" strokeWidth="1.2" strokeLinecap="round"/>

          <ellipse cx="108" cy="92" rx="18" ry="16" fill="#1a0a02" opacity="0.15"/>
          <circle cx="108" cy="91" r="14" fill="url(#eyeGrad)"/>
          <circle cx="108" cy="91" r="9" fill="#2a1208"/>
          <ellipse cx="108" cy="91" rx="5" ry="7" fill="#060200"/>
          <circle cx="104" cy="87" r="4" fill="white" opacity="0.9"/>
          <circle cx="112" cy="95" r="2" fill="white" opacity="0.5"/>
          <ellipse id="cow-eye-lid" cx="108" cy="88" rx="14" ry="10" fill="#e8d8c0"/>
          <path d="M95 84 Q108 80 121 84" stroke="#8a5a30" strokeWidth="2" fill="none" strokeLinecap="round"/>
          <line x1="96" y1="83" x2="92" y2="78" stroke="#4a2810" strokeWidth="1.5" strokeLinecap="round"/>
          <line x1="101" y1="81" x2="99" y2="75" stroke="#4a2810" strokeWidth="1.5" strokeLinecap="round"/>
          <line x1="108" y1="80" x2="107" y2="74" stroke="#4a2810" strokeWidth="1.5" strokeLinecap="round"/>
          <line x1="115" y1="81" x2="116" y2="75" stroke="#4a2810" strokeWidth="1.5" strokeLinecap="round"/>
          <line x1="120" y1="83" x2="123" y2="78" stroke="#4a2810" strokeWidth="1.5" strokeLinecap="round"/>

          <ellipse cx="105" cy="124" rx="36" ry="24" fill="url(#noseGrad)" stroke="#c09080" strokeWidth="1.5"/>
          <ellipse cx="98" cy="118" rx="16" ry="10" fill="white" opacity="0.2"/>
          <ellipse cx="96" cy="126" rx="7" ry="5" fill="#8a4030" transform="rotate(-8 96 126)"/>
          <ellipse cx="116" cy="126" rx="7" ry="5" fill="#8a4030" transform="rotate(8 116 126)"/>
          <ellipse cx="94" cy="124" rx="2.5" ry="2" fill="#c09080" opacity="0.6"/>
          <ellipse cx="114" cy="124" rx="2.5" ry="2" fill="#c09080" opacity="0.6"/>
          <path d="M88 138 Q105 148 122 138" stroke="#8a4030" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          <path d="M102 148 Q105 156 106 163" stroke="#d4b896" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.6"/>

          <path d="M95 138 Q118 150 142 145 Q155 142 160 138" stroke="#8a4030" strokeWidth="6" fill="none" strokeLinecap="round"/>
          <path d="M138 142 Q132 142 130 148 L128 168 Q128 174 132 176 L148 178 Q154 178 156 174 L158 154 Q158 146 152 142 Z" fill="url(#bellGrad)" stroke="#8a6010" strokeWidth="1.5"/>
          <ellipse cx="142" cy="177" rx="14" ry="5" fill="#6b4808"/>
          <line x1="143" y1="148" x2="143" y2="168" stroke="#8a6010" strokeWidth="1.5" opacity="0.6"/>
          <circle cx="143" cy="172" r="3" fill="#6b4808"/>
          <ellipse cx="136" cy="150" rx="4" ry="6" fill="white" opacity="0.25" transform="rotate(-10 136 150)"/>
        </svg>

        <h1 className="hero-title">البقرة<br/>أم الحضارات</h1>
        <p className="hero-subtitle">رحلة عبر آلاف السنين مع أكثر الحيوانات تأثيراً في تاريخ البشرية</p>

        <div className="scroll-hint">
          <span>اكتشف</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12l7 7 7-7"/>
          </svg>
        </div>
      </div>

      <section>
        <p className="section-label">المقدمة</p>
        <h2 className="section-title">حيوان غيّر <span>وجه الأرض</span></h2>
        <div className="divider"></div>
        <p className="body-text">
          منذ أكثر من عشرة آلاف سنة، نظر الإنسان إلى البقرة الوحشية الضخمة ورأى فيها شريكاً لا منافساً. كانت تلك اللحظة نقطة تحوّل في مسار الحضارة كلها. البقرة ليست مجرد حيوان، إنها مصنع حيٌّ من اللحم والحليب والجلد والعمل والسماد، زوّدت الإنسان بكل ما يحتاجه ليبني مدناً وحضارات وأمماً.
        </p>
      </section>

      <section id="facts">
        <p className="section-label">حقائق مذهلة</p>
        <h2 className="section-title">ما لا تعرفه عن <span>البقرة</span></h2>
        <div className="divider"></div>
        <div className="facts-grid">
          {[
            { icon: '🌍', title: 'توزيع عالمي', desc: 'يوجد اليوم أكثر من مليار بقرة حول العالم، موزعة على كل قارة ما عدا القطب الجنوبي. وتُعدّ الهند أكبر دولة من حيث عدد الأبقار.' },
            { icon: '🥛', title: 'بحر من الحليب', desc: 'تنتج البقرة الواحدة ما يصل إلى 30 لتراً يومياً من الحليب. الحليب قدّم للإنسانية مصدراً غذائياً لا ينضب، وأسّس صناعات ضخمة للجبن والزبدة والمشتقات.' },
            { icon: '🧠', title: 'ذاكرة استثنائية', desc: 'تتذكر الأبقار الوجوه لسنوات طويلة وتُمييز بين البشر. كما أنها تُظهر مشاعر حقيقية من فرح وحزن وقلق.' },
            { icon: '🌱', title: 'ثورة السماد', desc: 'روثُ البقر كان الأسمدة الأولى في التاريخ، مكّن الإنسان من مضاعفة إنتاج الحقول وإطعام مدن بأكملها لأول مرة في التاريخ.' },
            { icon: '⚡', title: 'محرك قديم', desc: 'قبل اختراع الآلة البخارية بآلاف السنين، كانت الأبقار هي المحرك الأول للحضارة: تحرث الأرض وتطحن القمح وتنقل البضائع.' },
            { icon: '🏺', title: 'رمز مقدس', desc: 'عبدها المصريون القدماء في صورة الإلهة حاتحور، وقدّسها الهندوس حتى اليوم. كانت معيار الثروة في كثير من الحضارات.' }
          ].map((fact, i) => (
            <div key={i} className="fact-card">
              <span className="fact-icon">{fact.icon}</span>
              <div className="fact-title">{fact.title}</div>
              <p className="fact-desc">{fact.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <p className="section-label">بالأرقام</p>
        <h2 className="section-title">حجم <span>الأثر</span></h2>
        <div className="divider"></div>
        <div className="stats-row">
          <div className="stat-item">
            <span className="stat-num">10,000</span>
            <div className="stat-label">سنة منذ بدأ تدجين البقر</div>
          </div>
          <div className="stat-item">
            <span className="stat-num">1B+</span>
            <div className="stat-label">بقرة على وجه الأرض اليوم</div>
          </div>
          <div className="stat-item">
            <span className="stat-num">800M</span>
            <div className="stat-label">شخص يعتمد على الماشية لقوته</div>
          </div>
          <div className="stat-item">
            <span className="stat-num">6,000</span>
            <div className="stat-label">استخدام مختلف لمنتجات البقر</div>
          </div>
        </div>
      </section>

      <div className="cow-parade">
        <div className="cow-track">
          {miniCows.concat(miniCows).map((cow, i) => (
            <MiniCowSVG key={i} bodyColor={cow.bodyColor} spotColor={cow.spotColor} />
          ))}
        </div>
      </div>

      <div id="timeline-section">
        <div>
          <p className="section-label">عبر الزمن</p>
          <h2 className="section-title">البقرة و<span>الحضارات</span></h2>
          <div className="divider"></div>

          <div className="timeline">
            {[
              { era: '8000 ق.م — بلاد الرافدين', title: 'بداية التدجين', text: 'في سهول الأناضول وبلاد الرافدين، تمكّن الإنسان لأول مرة من ترويض الثور الوحشي "أوروكس" الضخم. كانت هذه اللحظة أحد أعظم الإنجازات في تاريخ البشرية، إذ حوّلت مسار الحياة من الصيد إلى الزراعة والاستقرار.', dot: '🐄' },
              { era: '5000 ق.م — مصر الفرعونية', title: 'الإلهة حاتحور والثور أبيس', text: 'قدّس المصريون القدماء البقرة تقديساً بالغاً. مثّلت الإلهة حاتحور بقرونها الأمومة والخصب. أما الثور أبيس فكان يُعدّ تجسيداً للإله بتاح، وكانت مراسم دفنه ملوكية بكل معنى الكلمة.', dot: '🌾', reverse: true },
              { era: '3000 ق.م — الحضارة السومرية', title: 'الأبقار والكتابة المسمارية', text: 'أول سجلات مكتوبة في التاريخ كانت إحصاءات للماشية! استخدم السومريون الكتابة المسمارية لتسجيل أعداد أبقارهم وإنتاج الحليب، ما يعني أن البقرة ساهمت بشكل مباشر في نشأة الكتابة ذاتها.', dot: '📜' },
              { era: '1500 ق.م — الهند القديمة', title: 'القداسة الهندوسية', text: 'في النصوص الفيدية، تُوصف البقرة بأنها "أداشريا" أي الأم الكريمة. أصبحت رمزاً للعطاء والخير والوفرة. لا تزال هذه القداسة حاضرة بقوة في الثقافة الهندية حتى اليوم، مما يجعلها من أكثر الحيوانات احتراماً في التاريخ الإنساني.', dot: '🏛️', reverse: true },
              { era: '800 م — أوروبا القروسطية', title: 'الثروة والإقطاع', text: 'في أوروبا القروسطية، قيست ثروة اللورد الإقطاعي بعدد أبقاره. كلمة "Fee" الإنجليزية تعني رسوماً مالية مشتقة من كلمة "Feoh" الأنجلو-سكسونية التي تعني الماشية! الأبقار كانت العملة الأولى في التاريخ.', dot: '⚔️' },
              { era: '1500 م — الاستكشاف الأوروبي', title: 'الأبقار تفتح العالم الجديد', text: 'حمل كولومبوس الأبقار في رحلته الثانية إلى أمريكا. غيّرت وجودَها الغذاءَ والاقتصادَ والثقافةَ في القارتين الأمريكيتين بالكامل. مهنة "الكاوبوي" الأمريكية الشهيرة ما هي إلا امتداد لتلك الحقبة.', dot: '🌎', reverse: true }
            ].map((item, i) => (
              <div key={i} className="tl-item">
                {!item.reverse ? (
                  <>
                    <div className="tl-content">
                      <div className="tl-era">{item.era}</div>
                      <div className="tl-heading">{item.title}</div>
                      <p className="tl-text">{item.text}</p>
                    </div>
                    <div className="tl-dot">{item.dot}</div>
                    <div className="tl-empty"></div>
                  </>
                ) : (
                  <>
                    <div className="tl-empty"></div>
                    <div className="tl-dot">{item.dot}</div>
                    <div className="tl-content">
                      <div className="tl-era">{item.era}</div>
                      <div className="tl-heading">{item.title}</div>
                      <p className="tl-text">{item.text}</p>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="big-quote">
        <blockquote>
          "أعطِني بقرة واحدة وسأبني لك حضارة"
        </blockquote>
        <cite>— مثل قديم من بلاد الرافدين</cite>
      </div>

      <section>
        <p className="section-label">الخلاصة</p>
        <h2 className="section-title">الرفيق <span>الأبدي</span></h2>
        <div className="divider"></div>
        <p className="body-text">
          لا يمكن المبالغة في وصف دور البقرة في تشكيل الحضارة الإنسانية. من أول بذرة زُرعت بمحراث تجرّه أبقار، إلى أول مدينة تغذّت على حليبها وجبنها، إلى أول سجل كتابي وُثّقت فيه أعدادها — كانت البقرة دائماً في قلب القصة. اليوم، في عالم التكنولوجيا والفضاء، لا تزال تُغذّي مليارات البشر وتحمل في طياتها آلاف سنين من الشراكة الحقيقية مع الإنسان. إنها ليست مجرد حيوان — إنها مرآة حضارتنا كلها.
        </p>
      </section>

      <footer>
        صُنع بشغف · <span>البقرة — أم الحضارات</span> · جميع الحقوق محفوظة
      </footer>
    </>
  );
}
