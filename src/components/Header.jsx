import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { brand } from '../data/site.js';
import '../styles/nest.css';

export function Basket() {
  return <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 10h20M3 10l2.1 9a1 1 0 0 0 1 .8h11.8a1 1 0 0 0 1-.8L21 10M6.5 10 10 4m7.5 6L14 4M9 14l.5 2.5M15 14l-.5 2.5"/>
  </svg>;
}

export default function Header() {
  const { hash, key } = useLocation();
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const nav = useRef(null);
  useEffect(() => {
    if (!open) return;
    const desktop = matchMedia('(min-width: 921px)');
    const close = () => setOpen(false);
    const outside = event => {
      if (!nav.current?.contains(event.target)) close();
    };
    document.addEventListener('pointerdown', outside);
    desktop.addEventListener('change', close);
    return () => {
      document.removeEventListener('pointerdown', outside);
      desktop.removeEventListener('change', close);
    };
  }, [open]);
  useEffect(() => {
    setOpen(false);
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
    else window.scrollTo({top: 0, behavior: 'instant'});
  }, [key, hash]);
  return <nav ref={nav} className="farm-nav" aria-label="Main" onKeyDown={e => {
    if (e.key === 'Escape') { setOpen(false); toggle.current.focus(); }
  }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
    <div className="farm-bar">
      <Link to="/" className="farm-brand" aria-label={brand.name}><img src="/nest/crest.webp" alt=""/><span>{brand.name}</span></Link>
      <button type="button" ref={toggle} className="farm-menu" aria-controls="farm-links" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
        <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d={open?'M5 5L19 19M5 19L19 5':'M3 6H21M3 12H21M3 18H21'} /></svg>
      </button>
      <div className={'farm-links' + (open ? ' is-open' : '')} id="farm-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">Our Farm</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/sacrifice">Eid Qurbani</NavLink>
      </div>
      <Link className="farm-button farm-order" to="/#packs"><Basket/>Order eggs</Link>
    </div>
  </nav>;
}
