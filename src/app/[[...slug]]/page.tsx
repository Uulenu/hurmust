import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import App from '@/components/app';
import {LearningHome,CategoryPage,CoursePage,AccountPage} from '@/components/learning';
import {courses,categories} from '@/data/courses';
import {provisions,topicNames} from '@/data/catalog';

type Props = {
 params:Promise<{slug?:string[]}>;
 searchParams:Promise<Record<string,string|string[]|undefined>>;
};
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug}=await params;
 const entry=slug?.length===2?(slug[0]==='courses'?courses.find(c=>c.slug===slug[1]):slug[0]==='categories'?categories.find(c=>c.slug===slug[1]):undefined):undefined;
 return entry?{title:`${entry.title} | Humanities360°`,description:entry.description}:{};
}
export default async function Page({params,searchParams}:Props){
 const [{slug},query]=await Promise.all([params,searchParams]);
 const path='/'+(slug?.join('/')??'');
 if(path==='/')return <LearningHome/>;
 if(path==='/saved')return <AccountPage/>;
 if(slug?.length===2&&slug[0]==='categories'&&categories.some(c=>c.slug===slug[1]))return <CategoryPage slug={slug[1]}/>;
 if(slug?.length===2&&slug[0]==='courses'&&courses.some(c=>c.slug===slug[1]))return <CoursePage slug={slug[1]}/>;
 const valid=['/laws','/rights','/help','/help/result','/advisor','/organizations','/guides/nhrc-complaint','/saved/archive','/demo','/safety','/search','/privacy'].includes(path)||
  (slug?.length===2&&((slug[0]==='laws'&&provisions.some(p=>p.id===slug[1]))||(slug[0]==='rights'&&Object.hasOwn(topicNames,slug[1]))));
 if(!valid)notFound();
 return <App key={JSON.stringify([slug,query])} path={path} query={query}/>;
}
