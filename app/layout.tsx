import './globals.css';
import './live.css';
import {I18nProvider} from './i18n';
import ScrollReveal from './scroll-reveal';
export const metadata={title:'LIVE Idiomas — Inglês online ao vivo e Português para Estrangeiros',description:'Na LIVE Idiomas, você desenvolve inglês para agir, se conectar e conquistar oportunidades, não apenas para estudar. Escola 100% online, desde 2016.'};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="pt-BR"><head>
 <link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin=""/>
 <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet"/>
 </head><body><I18nProvider><ScrollReveal/>{children}</I18nProvider><script src="https://test.onewaynepal.com/chat-api/widget.js?org=0d4e27ec-3446-4b65-939e-ec17dad33287" defer></script></body></html>;
}
