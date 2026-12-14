import {SiteHeader,SiteFooter,InnerHero} from '../components/chrome';
import '../industry.css';
export default function Page(){return <main className="centerPage">
 <SiteHeader active="About Us"/>
 <InnerHero title="Center of Excellence" eyebrow="ABOUT US"/>
 <section className="sec"><div className="wrap"><div className="centerIntro">
  <img src="https://admin.fmi-industries.com/wp-content/uploads/2026/06/9c11be1b16b3a0d2e6db5c64cba1fe204dd14598-768x425.png" alt=""/>
  <p className="centerCaption">{"Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo."}</p>
  <p className="indP">{"Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur. Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur."}</p>
 </div></div></section>
 <section className="sec"><div className="wrap"><div className="statsRow">
     <div className="statCell"><div className="statNum">55+</div><div className="statLabel">YEARS IN OPERATION</div></div>
     <div className="statCell"><div className="statNum">XX</div><div className="statLabel">TEAM MEMBERS</div></div>
     <div className="statCell"><div className="statNum">12</div><div className="statLabel">CAREER DISCIPLLINES</div></div>
     <div className="statCell"><div className="statNum">XX Yrs</div><div className="statLabel">AVG. TENURE</div></div>
 </div></div></section>
 <section className="diffPanel">
  <video src="https://admin.fmi-industries.com/wp-content/uploads/2026/06/SMALL_Cosmic-Perspective-rocket-launch-and-space-collection-740531-filmsupply.mp4" poster="https://admin.fmi-industries.com/wp-content/uploads/2026/06/Footer.png" autoPlay muted loop playsInline/>
  <div className="diffShade"/>
  <div className="diffInner">
   <p className="eyebrow2">THE FMI DIFFERENCE</p>
   <p>{"We stand out by offering a wide range of textile processing solutions under one roof. We specialize in manufacturing custom products from difficult-to-process raw materials and work closely with customers to create high-performance solutions optimized for material properties, weight, durability, and cost."}</p>
  </div>
 </section>
 <SiteFooter/>
</main>;}
