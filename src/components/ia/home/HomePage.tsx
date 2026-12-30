import { SHELL } from "@/content/ia/shell";
import { IaPage } from "../Shell";
import { Hero } from "./Hero";
import { Journee } from "./Journee";
import { Devenir } from "./Devenir";
import { Garantie } from "./Garantie";
import { Preuve } from "./Preuve";
import { Methode } from "./Methode";
import { Constantes } from "./Constantes";
import { Fondateur } from "./Fondateur";
import { Faq } from "./Faq";
import { Final } from "./Final";
import { Barre } from "./Barre";

/**
 * La page d'accueil en français. L'ordre suit l'envie du visiteur : ce qu'il
 * devient (premier écran, journée, cartes), le risque levé (garantie), la
 * preuve, puis seulement comment on fait.
 */
export function HomePage() {
  return (
    <IaPage shell={SHELL}>
      <Hero />
      <Journee />
      <Devenir />
      <Garantie />
      <Preuve />
      <Methode />
      <Constantes />
      <Fondateur />
      <Faq />
      <Final />
      <Barre />
    </IaPage>
  );
}
