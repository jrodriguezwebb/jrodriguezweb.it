"use client";
import { useEffect, useRef, type ReactNode } from "react";
let modalCount = 0;
let previousOverflow = "";
export default function Modal({ open, onClose, labelledBy, className, children, id }: {open:boolean;onClose:()=>void;labelledBy:string;className:string;children:ReactNode;id?:string}) {
 const ref=useRef<HTMLDialogElement>(null);
 const closeRef=useRef(onClose);closeRef.current=onClose;
 useEffect(()=>{
  const dialog=ref.current;
  if(!open || !dialog)return;
  const previous=document.activeElement instanceof HTMLElement?document.activeElement:null;
  if(modalCount++===0){previousOverflow=document.body.style.overflow;document.body.style.overflow="hidden";}
  if(!dialog.open)dialog.showModal();
  return ()=>{if(dialog.open)dialog.close();modalCount=Math.max(0,modalCount-1);if(modalCount===0){document.body.style.overflow=previousOverflow;if(previous?.isConnected)previous.focus();}};
 },[open]);
 return <dialog ref={ref} id={id} className={className} aria-labelledby={labelledBy} onCancel={e=>{e.preventDefault();closeRef.current();}} onClose={()=>closeRef.current()} onClick={e=>{if(e.target!==e.currentTarget)return;const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeRef.current();}}>{children}</dialog>;
}
