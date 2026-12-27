/* eslint-disable @next/next/no-img-element */
import Link from "next/link";import {notFound} from "next/navigation";
import {projects} from "@/lib/data";import {has} from "@/lib/files";
type P={params:Promise<{slug:string}>};
const find=async({params}:P)=>{const {slug}=await params;return projects.find(p=>p.slug===slug)};
export const generateStaticParams=()=>projects.map(({slug})=>({slug}));
export async function generateMetadata(x:P){const p=await find(x);return {title:p?.title,description:p?.summary}}
export default async function Case(x:P){const p=await find(x);if(!p)notFound();const img=`images/projects/${p.slug}.png`;
const rows:[string,string][]=[["Project overview",p.summary],["Problem statement",p.problem],["Technologies used",p.tech.join(", ")],...Object.entries(p.details),["Project screenshots",""],...(p.github?[["GitHub repository",p.github] as [string,string]]:[]),...(p.demo?[["Live demo",p.demo] as [string,string]]:[])];
return <div className="case"><div className="casehead"><div className="wrap"><Link href="/#projects">Back to projects</Link><h1>{p.title}</h1><p>{p.summary}</p><img src={`/images/projects/${p.slug}.svg`} alt="" width={1200} height={900}/></div></div><div className="wrap">{rows.map(([h,v])=><section key={h}><h2>{h}</h2><div>{h==="Project screenshots"&&has(img)?<img src={`/${img}`} alt={`${p.title} screenshot`}/>:v.startsWith("http")?<a href={v}>{v}</a>:v?<p>{v}</p>:<p className="todo">To be added</p>}</div></section>)}</div></div>}
