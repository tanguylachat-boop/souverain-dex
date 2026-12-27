/**
 * Le ciel de l'aube derrière un bloc : une à trois lueurs qui dérivent
 * lentement. Chaque lueur est une petite image de 192 px étirée (public/
 * visuels/ciel) : la carte graphique n'en garde que 0,1 Mo, là où un grand
 * dégradé animé en demandait près de 50 sur un iPhone.
 */
export function Ciel({ lueurs, lazy = true }: { lueurs: ReadonlyArray<string>; lazy?: boolean }) {
  return (
    <div className="lx-ciel" aria-hidden="true">
      {lueurs.map((name) => (
        <img
          key={name}
          src={`/visuels/ciel/${name}.webp`}
          alt=""
          width={192}
          height={192}
          loading={lazy ? "lazy" : "eager"}
          fetchPriority="low"
          decoding="async"
        />
      ))}
    </div>
  );
}
