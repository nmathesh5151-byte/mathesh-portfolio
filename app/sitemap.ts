import {projects} from "@/lib/data";
export default function sitemap(){const b=process.env.SITE_URL??"http://localhost:3000";return [{url:b},...projects.map(p=>({url:`${b}/projects/${p.slug}`}))]}
