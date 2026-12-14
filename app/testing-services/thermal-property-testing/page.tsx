import {SiteHeader,SiteFooter} from '../../components/chrome';
import {DetailHero,Prose,P,Wide} from '../../industry-applications/_shared';
export default function Page(){return <main className="indPage darkFooter">
 <SiteHeader active="Testing Services"/>
 <DetailHero eyebrow="TESTING SERVICES" eyebrowHref="/testing-services" title="Thermal Property Testing"/>
 <Prose>
   <P>{"Focused on high temperature testing, EMTL is one of only a few labs in the US that has the capabilities to test materials at temperatures up to 2760°C."}</P>
 </Prose>
 <Wide title="Varied thermal property measurements" items={["Steady-state thermal conductivity","Laser flash diffusivity/conductivity","Specific heat","Thermal expansion (free and restrained)","Total emittance","Electrical resistivity","Gas permeability (room temperature)","Impedance Gain Phase Analyses","Oxidation cycling Broad Temperature Range","Minus 195°C (-320°F) to 2760°C (5000°F)","Air, vacuum and inert atmospheres","Induction, resistive, and radiation heating","Ramp and soak conditioning profiles","Heating rates to 500°C (932°F) per second","Bomb calorimeter (energy/BTU/content)","Infrared thermometer, pyrometer, and thermocouple sensing"]}/>
 <Wide title="Temperature range and capabilities" items={["Minus 195°C (-320°F) to 2760°C (5000°F)","Air, vacuum and inert atmospheres","Induction, resistive, and radiation heating","Ramp and soak conditioning profiles","Heating rates to 500°C (932°F) per second","Bomb calorimeter (energy/BTU/content)","Infrared thermometer, pyrometer, and thermocouple sensing"]}/>
 <SiteFooter/>
</main>;}
