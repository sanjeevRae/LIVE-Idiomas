import './globals.css';
import './live.css';
export const metadata={title:'LIVE Idiomas — Inglês online ao vivo e Português para Estrangeiros',description:'Na LIVE Idiomas, você desenvolve inglês para agir, se conectar e conquistar oportunidades, não apenas para estudar. Escola 100% online, desde 2016.'};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="pt-BR"><head>
 <link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin=""/>
 <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet"/>
 </head><body>{children}</body></html>;
}
