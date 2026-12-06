import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:'Humanities360° — Мэдлэгийг бүх талаас нь.',description:'Нийгэм, хүмүүнлэг болон хэлний хичээлүүд. Сургалтын материалыг уншиж, татаж аваад өөрийн хэмнэлээр суралцаарай.',robots:{index:false,follow:false}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="mn"><body>{children}</body></html>;}
