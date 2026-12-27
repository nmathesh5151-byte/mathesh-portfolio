/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import {profile,about,focus,education,skills,projects,experience,credentials} from "@/lib/data";
import {has} from "@/lib/files";import {Contact} from "@/components/Client";
const S=({id,t,children}:{id:string;t:string;children:React.ReactNode})=><section id={id} className={`band ${id}`}><div className="wrap"><h2>{t}</h2><div className="body">{children}</div></div></section>;
export default function Home(){const cv=has("documents/resume.pdf");return <>
<div className="heroband"><div className="hero wrap"><div><h1><span>N.</span> Madeshwaran</h1><p className="role">{profile.title}</p><p>{profile.intro}</p>
<p className="actions"><a className="btn" href="#projects">View projects</a>{cv?<a className="btn alt" href="/documents/resume.pdf" download>Download resume</a>:<a className="btn alt" href="#resume">Resume coming soon</a>}<a className="btn alt" href="#contact">Contact me</a></p>
<p className="actions"><a href={profile.linkedin}>LinkedIn</a><a href={profile.github}>GitHub</a></p></div>
<div className="photo">{has("images/profile.png")?<img src="/images/profile.png" alt={profile.name}/>:<span>Profile photo placeholder<br/>public/images/profile.png</span>}</div></div></div>
<S id="about" t="About me">{about.map((a,i)=><p key={a} className={i?"":"lead"}>{a}</p>)}<ul className="cols">{focus.map(f=><li key={f}>{f}</li>)}</ul></S>
<S id="education" t="Education">{education.map(([a,b,c])=><article key={a}><h3>{a}</h3><p>{b}</p><small>{c}</small></article>)}</S>
<S id="skills" t="Technical skills">{Object.entries(skills).map(([k,v])=><article key={k}><h3>{k}</h3><p>{v}</p></article>)}</S>
<S id="projects" t="Selected projects">{projects.map(p=><article className="project" key={p.slug}>
<div className={`shot art-${p.slug}`}><img src={`/images/projects/${p.slug}.${has(`images/projects/${p.slug}.png`)?"png":"svg"}`} alt={`${p.title} preview`} width={1200} height={900} loading="lazy"/></div>
<div className="info"><h3>{p.title}</h3><p><b>Problem:</b> {p.problem}</p><p>{p.summary}</p><ul className="tags">{p.tech.map(t=><li key={t}>{t}</li>)}</ul>
<p className="actions"><Link className="btn" href={`/projects/${p.slug}`}>View case study</Link>{p.github?<a href={p.github}>GitHub</a>:null}{p.demo?<a href={p.demo}>Live demo</a>:null}</p></div></article>)}</S>
<S id="experience" t="Practical experience">{experience.map(([r,c,d])=><article key={c}><h3>{r}, {c}</h3><small>Dates to be confirmed</small><p>{d}</p></article>)}</S>
<S id="training" t="Training and certifications"><ul>{credentials.map(([n,by,type,file])=><li key={n+by}><b>{n}</b>{by&&<span>{by}</span>} <small>({type})</small> {file&&<a href={file}>View certificate</a>}</li>)}</ul></S>
<S id="resume" t="Resume">{cv?<><p className="actions"><a className="btn" href="#preview">Preview resume</a><a className="btn alt" href="/documents/resume.pdf" download>Download resume</a></p><details id="preview"><summary>Open preview</summary><iframe src="/documents/resume.pdf" title="Resume preview"/></details></>:<p>The resume is not available yet. Please request it by email at <a href={`mailto:${profile.email}`}>{profile.email}</a>.</p>}</S>
<S id="contact" t="Contact"><p><a href={`mailto:${profile.email}`}>{profile.email}</a><br/><a href={`tel:${profile.phone.replace(/ /g,"")}`}>{profile.phone}</a><br/>{profile.location}</p><Contact/></S></>}
