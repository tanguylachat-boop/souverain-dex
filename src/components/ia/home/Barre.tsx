import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { BARRE } from "@/content/home";
import { SITE, bookingHref } from "@/content/ia/site";
import { followScroll } from "../effects";

/**
 * La barre d'action du téléphone : réserver ou appeler, à portée de pouce.
 * Elle arrive après la journée et s'efface quand l'appel final est à l'écran.
 * Un appel direct plutôt que WhatsApp : la page promet que les données
 * restent en Suisse.
 */
export function Barre() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const from = document.getElementById("devenir");
    const to = document.getElementById("diagnostic");
    if (!from || !to) return;
    return followScroll(() => {
      const h = window.innerHeight;
      setOn(from.getBoundingClientRect().top < h * 0.4 && to.getBoundingClientRect().top > h * 0.9);
    });
  }, []);
  return (
    <div className={`lx-barre${on ? " is-on" : ""}`}>
      <a className="lx-barre-appel" href={SITE.phoneHref} aria-label={BARRE.call}>
        <Phone aria-hidden="true" size={21} strokeWidth={2.25} />
      </a>
      <a className="lx-btn" href={bookingHref()}>
        {BARRE.primary}
      </a>
    </div>
  );
}
