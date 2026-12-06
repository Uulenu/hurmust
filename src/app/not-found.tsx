import Link from 'next/link';
import {LearningShell} from '@/components/learning';
export default function NotFound(){return <LearningShell><section className="learn-page-heading"><h1>Хуудас олдсонгүй</h1><p>Хаягаа шалгаад дахин оролдоно уу.</p><Link prefetch={false} className="learn-button" href="/">Нүүр рүү буцах</Link></section></LearningShell>;}
