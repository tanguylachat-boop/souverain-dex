import { IaPage } from "../Shell";
import { Hero } from "./Hero";
import { Clients } from "./Clients";
import { Faits } from "./Faits";
import { Constat } from "./Constat";
import { Services } from "./Services";
import { Image } from "./Image";
import { Cas } from "./Cas";
import { Chiffres } from "./Chiffres";
import { Methode } from "./Methode";
import { Engagement } from "./Engagement";
import { Securite } from "./Securite";
import { Fondateur } from "./Fondateur";
import { Faq } from "./Faq";
import { Diagnostic } from "./Diagnostic";

/** La page d'accueil en français, bloc par bloc (brief de refonte 2027, section 6). */
export function HomePage() {
  return (
    <IaPage>
      <Hero />
      <Clients />
      <Faits />
      <Constat />
      <Services />
      <Image />
      <Cas />
      <Chiffres />
      <Methode />
      <Engagement />
      <Securite />
      <Fondateur />
      <Faq />
      <Diagnostic />
    </IaPage>
  );
}
