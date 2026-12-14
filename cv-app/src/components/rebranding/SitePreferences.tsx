"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Locale } from "@/app/i18n-config";
import { getMessages } from "./messages";
import Modal from "./Modal";
import Icon from "./Icon";
import GoogleAnalytics from "./GoogleAnalytics";
const CONSENT_KEY="jrw:site:consent:v1";
const VISUAL_KEY="jrw:site:visuals:v1";
type Consent={version:1;visual:boolean;external:boolean;analytics:boolean;updatedAt:string};
type Preferences={externalMedia:boolean;openPreferences:()=>void;allowExternalMedia:()=>void;paused:boolean;reduced:boolean;toggleEffects:()=>void};
const PreferencesContext=createContext<Preferences|null>(null);
export function useSitePreferences(){const value=useContext(PreferencesContext);if(!value)throw new Error("SitePreferences is required");return value;}
function readConsent():Consent|null{try{const value=JSON.parse(localStorage.getItem(CONSENT_KEY)||"null");return value&&value.version===1&&typeof value.visual==="boolean"&&typeof value.external==="boolean"&&typeof value.updatedAt==="string"?{...value,analytics:value.analytics===true}:null;}catch{return null;}}
function rememberVisual(paused:boolean){try{localStorage.setItem(VISUAL_KEY,JSON.stringify({version:1,paused}));}catch{/* Preferences still apply for this visit. */}}
export default function SitePreferences({locale,children}:{locale:Locale;children:ReactNode}){
 const m=getMessages(locale).cookies;
 const [consent,setConsent]=useState<Consent|null>(null),[ready,setReady]=useState(false),[paused,setPaused]=useState(false),[reduced,setReduced]=useState(true),[hidden,setHidden]=useState(false),[open,setOpen]=useState(false),[draftVisual,setDraftVisual]=useState(false),[draftExternal,setDraftExternal]=useState(false),[draftAnalytics,setDraftAnalytics]=useState(false),[status,setStatus]=useState("");
 const consentRef=useRef<Consent|null>(null);
 useEffect(()=>{
  const saved=readConsent();consentRef.current=saved;setConsent(saved);
  if(saved?.visual){try{const value=JSON.parse(localStorage.getItem(VISUAL_KEY)||"null");if(value?.version===1&&typeof value.paused==="boolean")setPaused(value.paused);}catch{/* Ignore malformed optional preferences. */}}
  const media=matchMedia("(prefers-reduced-motion: reduce)");
  const motion=()=>setReduced(media.matches);const visibility=()=>setHidden(document.hidden);
  motion();visibility();setReady(true);media.addEventListener("change",motion);document.addEventListener("visibilitychange",visibility);
  return()=>{media.removeEventListener("change",motion);document.removeEventListener("visibilitychange",visibility);};
 },[]);
 const applyConsent=useCallback((visual:boolean,external:boolean,analytics:boolean)=>{
  const next:Consent={version:1,visual,external,analytics,updatedAt:new Date().toISOString()};let persisted=true;
  try{localStorage.setItem(CONSENT_KEY,JSON.stringify(next));if(visual)rememberVisual(paused);else localStorage.removeItem(VISUAL_KEY);}catch{persisted=false;}
  consentRef.current=next;setConsent(next);setStatus(persisted?m.saved:m.sessionOnly);setOpen(false);
 },[paused,m.saved,m.sessionOnly]);
 const openPreferences=useCallback(()=>{setDraftVisual(consentRef.current?.visual??false);setDraftExternal(consentRef.current?.external??false);setDraftAnalytics(consentRef.current?.analytics??false);setOpen(true);},[]);
 const toggleEffects=()=>{if(reduced)return;const next=!paused;setPaused(next);if(consentRef.current?.visual)rememberVisual(next);};
 const streams=[{x:5,d:4.7,delay:-1.6},{x:16,d:5.6,delay:-4},{x:27,d:3.9,delay:-2.3},{x:39,d:5.9,delay:-.8},{x:51,d:4.2,delay:-3},{x:63,d:5.1,delay:-1.2},{x:74,d:3.7,delay:-2.5},{x:84,d:5.8,delay:-4.7},{x:95,d:4.5,delay:-.4}];
 return <PreferencesContext.Provider value={{externalMedia:consent?.external??false,openPreferences,allowExternalMedia:()=>applyConsent(consentRef.current?.visual??false,true,consentRef.current?.analytics??false),paused,reduced,toggleEffects}}>
  <div className="site-frame" data-effects={paused||reduced?"paused":"running"} data-page-hidden={hidden?"true":"false"} data-reduced-motion={reduced?"true":"false"}>
   <div className="atmosphere" aria-hidden="true"><div className="scanbeam"/>{streams.map((s,i)=><div className="data-stream" key={s.x} style={{"--x":`${s.x}%`,"--duration":`${s.d}s`,"--delay":`${s.delay}s`} as CSSProperties}>{i%3===0&&<span className="stream-code">01<br/>10</span>}</div>)}</div>
   {children}
   <GoogleAnalytics enabled={consent?.analytics===true}/>
   <p className="sr-only" role="status">{status}</p>
   {ready&&!consent&&<section className="cookie-notice" id="cookie-notice" aria-labelledby="cookie-notice-title"><h2 id="cookie-notice-title">{m.title}</h2><p>{m.notice}</p><div className="cookie-actions"><button className="cookie-choice" onClick={()=>applyConsent(true,true,true)}>{m.accept}</button><button className="cookie-choice" onClick={()=>applyConsent(false,false,false)}>{m.reject}</button></div><button className="cookie-configure" id="cookie-configure" aria-haspopup="dialog" onClick={openPreferences}>{m.configure}</button></section>}
   <Modal id="cookie-dialog" open={open} onClose={()=>setOpen(false)} labelledBy="cookie-dialog-title" className="cookie-dialog"><button className="dialog-close" id="cookie-close" onClick={()=>setOpen(false)} aria-label={m.close}><Icon name="close"/></button><h2 id="cookie-dialog-title">{m.title}</h2><p>{m.intro}</p><div className="storage-choice"><div><h3>{m.essential}<span>{m.always}</span></h3><p>{m.essentialCopy}</p></div><input type="checkbox" checked disabled aria-label={`${m.essential}, ${m.always}`}/></div><div className="storage-choice"><label htmlFor="visual-consent"><h3>{m.visual}</h3><p>{m.visualCopy}</p></label><input id="visual-consent" type="checkbox" checked={draftVisual} onChange={e=>setDraftVisual(e.target.checked)}/></div><div className="storage-choice"><label htmlFor="analytics-consent"><h3>{m.analytics}</h3><p>{m.analyticsCopy}</p></label><input id="analytics-consent" type="checkbox" checked={draftAnalytics} onChange={e=>setDraftAnalytics(e.target.checked)}/></div><div className="storage-choice"><label htmlFor="external-consent"><h3>{m.external}</h3><p>{m.externalCopy}</p></label><input id="external-consent" type="checkbox" checked={draftExternal} onChange={e=>setDraftExternal(e.target.checked)}/></div><div className="cookie-actions"><button className="cookie-choice" onClick={()=>applyConsent(true,true,true)}>{m.accept}</button><button className="cookie-choice" onClick={()=>applyConsent(false,false,false)}>{m.reject}</button></div><button id="cookie-save" className="button button-primary cookie-save" onClick={()=>applyConsent(draftVisual,draftExternal,draftAnalytics)}>{m.save}</button><p className="storage-note">{m.note}</p></Modal>
  </div>
 </PreferencesContext.Provider>;
}
export function PreferenceControls({locale}:{locale:Locale}){const p=useSitePreferences(),m=getMessages(locale).cookies;return <div className="wrap footer-options" role="group" aria-label={m.pagePreferences}><button id="effects-toggle" className="footer-control" disabled={p.reduced} aria-pressed={p.paused} onClick={p.toggleEffects}>{p.reduced?m.reduced:p.paused?m.activate:m.pause}</button><button id="cookie-settings" className="footer-control" aria-haspopup="dialog" onClick={p.openPreferences}>{m.settings}</button></div>;}
