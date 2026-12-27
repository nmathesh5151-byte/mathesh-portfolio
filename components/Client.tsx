"use client";
import {useState,FormEvent} from "react";
import {profile} from "@/lib/data";
export function Theme(){return <button onClick={()=>{const r=document.documentElement;const t=r.dataset.theme==="dark"?"light":"dark";r.dataset.theme=t;try{localStorage.setItem("theme",t)}catch{}}}>Light / dark</button>}
export function Menu(){const [o,set]=useState(false);return <button className="menu" aria-expanded={o} onClick={()=>{set(!o);document.documentElement.toggleAttribute("data-menu",!o)}}>{o?"Close":"Menu"}</button>}
export function Contact(){
const [err,setErr]=useState<Record<string,string>>({});const [note,setNote]=useState("");
function send(e:FormEvent<HTMLFormElement>){e.preventDefault();const d=Object.fromEntries(new FormData(e.currentTarget)) as Record<string,string>;const x:Record<string,string>={};
for(const k of ["name","email","subject","message"])if(!d[k].trim())x[k]=`Enter your ${k}.`;
if(d.email.trim()&&!/^\S+@\S+\.\S+$/.test(d.email.trim()))x.email="Enter a valid email address.";
setErr(x);setNote("");if(Object.keys(x).length)return;
location.href=`mailto:${profile.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(`${d.message}\n\n${d.name} (${d.email})`)}`;
setNote(`Your message is not sent yet. Send it from your email app, or write to ${profile.email} if none opened.`)}
return <form onSubmit={send} noValidate>{["name","email","subject","message"].map(k=><label key={k}>{k[0].toUpperCase()+k.slice(1)}{k==="message"?<textarea name={k} rows={5} aria-invalid={!!err[k]}/>:<input name={k} type={k==="email"?"email":"text"} aria-invalid={!!err[k]}/>}{err[k]&&<span role="alert">{err[k]}</span>}</label>)}<button className="btn">Send message</button><p role="status">{note}</p></form>}
