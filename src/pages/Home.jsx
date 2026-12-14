import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { eggQuantityOptions } from '../data/eggs.js';
import { stats } from '../data/site.js';
import { Basket } from '../components/Header.jsx';

const egg = index => '/nest/egg-' + index + '.webp';
const motionOff = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Morning() {
  const [phase, setPhase] = useState(() => motionOff() ? 'rest' : 'enter');
  const [run, setRun] = useState(0);
  const stage = useRef(null);

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    function change() { setPhase('rest'); }
    function scroll() {
      if (preference.matches) return;
      const y = window.scrollY;
      // On short phones, let visitors reach the nest before the hen walks off.
      if (y > 65 && stage.current?.getBoundingClientRect().bottom < innerHeight - 12) {
        setPhase(p => p === 'eggs' || p === 'leave' ? p : 'leave');
      }
      if (y < 18) setPhase(p => p === 'eggs' || p === 'leave' ? 'rest' : p);
    }
    preference.addEventListener('change', change);
    window.addEventListener('scroll', scroll, {passive:true});
    return () => {
      preference.removeEventListener('change', change);
      window.removeEventListener('scroll', scroll);
    };
  }, []);

  useEffect(() => {
    if (phase !== 'enter' && phase !== 'leave') return;
    const timer = setTimeout(() => setPhase(phase === 'enter' ? 'rest' : 'eggs'), phase === 'enter' ? 2760 : 1690);
    return () => clearTimeout(timer);
  }, [phase, run]);

  const departed = phase === 'leave' || phase === 'eggs';
  function play() {
    if (motionOff()) { setPhase(departed ? 'rest' : 'eggs'); return; }
    setRun(n => n + 1);
    setPhase(departed ? 'enter' : 'leave');
  }

  return <section className={'morning ' + phase} aria-labelledby="morning-title">
    <img className="farmland" src="/nest/fields.webp" alt=""/>
    <div className="morning-grid">
      <div className="morning-copy">
        <div className="farm-kicker">
          <svg width="34" height="25" viewBox="0 0 36 25" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M1 18h34M6 22h24M10 18a8 8 0 0 1 16 0M18 2v4M7 7l3 3M29 7l-3 3M2 13l3 1m29-1-3 1"/>
          </svg>
          Family farm since 2001
        </div>
        <h1 id="morning-title">Fresh from<br/><em>the <span>nest.<svg viewBox="0 0 250 25" preserveAspectRatio="none" aria-hidden="true"><path d="M2 18Q108 -7 242 10Q251 12 247 16Q126 6 8 23Q0 23 2 18" fill="currentColor"/></svg></span></em></h1>
        <p>Free-range desi eggs, collected every morning and delivered to your door in Lahore.</p>
        <div className="morning-actions">
          <Link to="/#packs" className="farm-button">Choose your pack</Link>
          <Link to="/about" className="farm-button line-button">Our story</Link>
        </div>
      </div>
      <div className="hen-stage" ref={stage}>
        <div className="hen-art" aria-hidden="true" key={run}>
          <div className="straw-shadow"/>
          <img className="straw" src="/nest/straw.webp" alt="" fetchPriority="high"/>
          <div className="clutch">{[0,1,3].map(i=><img key={i} src={egg(i)} alt=""/>)}</div>
          <div className="stride"><div className="steps"/></div>
          <img className="setter" src="/nest/hen.webp" alt="" fetchPriority="high"/>
          <img className="straw straw-front" src="/nest/straw.webp" alt=""/>
          <svg className="hen-spark" viewBox="0 0 85 76" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round">
            <path d="M8 36Q11 17 9 5M30 46Q46 21 57 14M43 64Q62 54 80 54"/>
          </svg>
        </div>
        <button className="scene-control" type="button" onClick={play}>
          <svg width="17" height="17" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
            {departed ? <path d="M3 4v6h6M3 10a9 9 0 1 1 1 7"/> : <path d="M6 4v16l13-8z" fill="currentColor"/>}
          </svg>
          {departed ? 'Meet the hen again' : 'Reveal the eggs'}
        </button>
      </div>
    </div>
    <Link className="farm-scroll" to="/#shells" aria-label="Scroll to discover the eggs">
      <svg width="20" height="28" viewBox="0 0 20 28" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="1" y="1" width="18" height="26" rx="9"/><path d="M10 7v5" strokeWidth="2" strokeLinecap="round"/></svg>
      Scroll to explore
    </Link>
  </section>;
}

function Shells() {
  const section = useRef(null);
  const [together,setTogether] = useState(false);
  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setTogether(true);
      else if (entry.boundingClientRect.top > 0) setTogether(false);
    }, {threshold:0.54});
    watcher.observe(section.current.querySelector('.shell-pair'));
    return () => watcher.disconnect();
  }, []);
  return <section id="shells" ref={section} className={'shells farm-width' + (together?' together':'')}>
    <div className="shell-copy">
      <p className="farm-kicker">Our desi eggs</p>
      <h2>Brown or cream?<br/><em>Both are desi.</em></h2>
      <p>Each hen lays a slightly different shade. Our hens roam on open ground, scratching for seeds and greens between feeds of grain.</p>
      <button type="button" className="farm-text" onClick={()=>setTogether(!together)}>{together ? 'See both shells' : 'Compare the shells'}</button>
    </div>
    <div className="shell-pair" aria-hidden="true"><img src={egg(0)} alt=""/><img src={egg(1)} alt=""/></div>
  </section>;
}

const trayImage = '/nest/empty-tray.webp';
const shellRows = [[3, 1, 2], [2, 3, 1]];

function CartonRow({ row }) {
  return (
    <div className={row === 0 ? 'tray-row tray-back' : 'tray-row tray-front'}>
      {shellRows[row].map((shade, column) => (
        <img key={column} src={egg(shade)} alt="" className="tray-egg"
          style={{ '--slot': row * 3 + column }} />
      ))}
    </div>
  );
}

function Cartons({ count }) {
  const trays = useRef(null);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const group = trays.current;
    let active = true;
    // Start only after the actual trays (below the options on phones) are visible.
    const watch = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= 0.3) {
        setVisible(true);
        watch.disconnect();
      }
    }, { threshold: 0.3 });
    watch.observe(group);
    const images = group.firstElementChild.querySelectorAll('img');
    Promise.allSettled(Array.from(images, image => image.decode()))
      .then(() => { if (active) setReady(true); });
    return () => { active = false; watch.disconnect(); };
  }, []);

  return (
    <div ref={trays} className={'cartons amount-' + count + (visible && ready ? ' packed' : '')} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <div className="carton" key={count + '-' + i} style={{ '--tray': i }}>
          <img className="tray-base" src={trayImage} alt="" />
          <CartonRow row={0} />
          <img className="tray-divider" src={trayImage} alt="" />
          <CartonRow row={1} />
          <img className="tray-rim" src={trayImage} alt="" />
        </div>
      ))}
    </div>
  );
}

function Packs() {
  const [qty,setQty] = useState('12');
  return <section id="packs" className="packs">
    <div className="farm-width pack-layout">
      <div className="pack-copy">
        <p className="farm-kicker">Order desi eggs</p>
        <h2>How many <em>eggs?</em></h2>
        <p>Pick a quantity. We’ll confirm availability and the price by phone or WhatsApp before dispatch.</p>
        <fieldset className="pack-options">
          <legend>Number of eggs</legend>
          {eggQuantityOptions.map(({value})=>
            <label key={value}><input type="radio" name="pack" value={value} checked={qty===value} onChange={()=>setQty(value)}/><span>{value}</span></label>
          )}
        </fieldset>
        <Link to={'/order-eggs?qty=' + qty} className="farm-button"><Basket/>Order {qty} eggs</Link>
      </div>
      <Cartons count={Number(qty) / 6} />
    </div>
  </section>;
}

function Delivery() {
  return <section className="nest-delivery">
    <div className="farm-width delivery-layout">
      <div>
        <p className="farm-kicker">Local delivery</p>
        <h2>From our nest<br/><em>to your door.</em></h2>
        <dl>
          <div><dt>Morning</dt><dd>Our family collects the eggs by hand each morning.</dd></div>
          <div><dt>Packing</dt><dd>We check each egg and pack your order here on the farm.</dd></div>
          <div><dt>Delivery</dt><dd>We deliver within a day in Lahore and nearby areas.</dd></div>
        </dl>
      </div>
      <img src="/desi-eggs.jpg" alt="A basket of brown eggs outside the henhouse" loading="lazy"/>
    </div>
  </section>;
}

export default function Home() {
  return <main className="nest-home">
    <Morning/>
    <Shells/>
    <Packs/>
    <Delivery/>
    <section className="farm-more farm-width">
      <p className="farm-kicker">Life at Green Nest</p>
      <h2>More from <em>the farm.</em></h2>
      <div className="farm-photos">
        {[['Baby chicks','baby-chicks.jpeg','/products#baby-chicks'],['Young goats','baby-goats.png','/products#baby-goats'],['Eid Qurbani','goats-farm.jpeg','/sacrifice']].map(([label,src,href])=>
          <Link key={label} to={href}><div><img loading="lazy" src={'/'+src} alt=""/></div>{label}</Link>
        )}
      </div>
      <div className="farm-counts">{stats.map(s=><p key={s.label}><strong>{s.n.toLocaleString('en-US')}{s.suffix}</strong>{s.label}</p>)}</div>
    </section>
  </main>;
}
