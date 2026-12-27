import "@fontsource-variable/archivo/wdth.css";import "./globals.css";import type {Metadata} from "next";import Link from "next/link";
import {Theme,Menu} from "@/components/Client";import {profile} from "@/lib/data";
const title=`${profile.name}, ${profile.title}`;
export const metadata:Metadata={metadataBase:new URL(process.env.SITE_URL??"http://localhost:3000"),title,description:profile.intro,openGraph:{title,description:profile.intro,type:"website"}};
export default function Layout({children}:{children:React.ReactNode}){
const ld={"@context":"https://schema.org","@type":"Person",name:profile.name,jobTitle:"Python Developer",email:profile.email,sameAs:[profile.linkedin,profile.github]};
return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:`try{document.documentElement.dataset.theme=localStorage.getItem("theme")||"light"}catch(e){}`}}/></head><body>
<a className="skip" href="#main">Skip to content</a>
<header><Link href="/">{profile.name}</Link><Menu/><nav>{["About","Education","Skills","Projects","Experience","Training","Resume","Contact"].map(s=><Link key={s} href={`/#${s.toLowerCase()}`}>{s}</Link>)}<Theme/></nav></header>
<main id="main">{children}</main>
<footer><p className="big">{profile.name}</p><p>{profile.title}</p><nav aria-label="Footer">{["About","Education","Skills","Projects","Experience","Training","Resume","Contact"].map(s=><Link key={s} href={`/#${s.toLowerCase()}`}>{s}</Link>)}</nav><p><a href={profile.linkedin}>LinkedIn</a> <a href={profile.github}>GitHub</a> <a href={`mailto:${profile.email}`}>Email</a></p><small>© {new Date().getFullYear()} {profile.name}</small></footer>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld)}}/><script dangerouslySetInnerHTML={{__html:`addEventListener("click",function(e){if(e.target.closest("header a")&&document.documentElement.hasAttribute("data-menu"))document.querySelector(".menu").click()})`}}/></body></html>}
