"use client";

import { useEffect, useRef, useState } from "react";

const scenes = [
  { image: "/book-boulettes.webp", title: "Le plat du soir", description: "Des idées généreuses, à adapter à votre appareil.", alt: "Boulettes à la sauce tomate" },
  { image: "/book-poisson.webp", title: "La touche légère", description: "Des cuissons à observer et des repères à vérifier.", alt: "Poisson à la tapenade" },
  { image: "/book-chaussons.webp", title: "La note sucrée", description: "Et le plaisir de changer de menu, tout simplement.", alt: "Chaussons aux pommes" },
];

const clamp = (number: number) => Math.min(1, Math.max(0, number));

export function ScrollStory() {
  const section = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const bounds = section.current?.getBoundingClientRect();
      if (!bounds) return;
      const distance = bounds.height - window.innerHeight;
      setProgress(clamp(-bounds.top / Math.max(distance, 1)));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => { window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); cancelAnimationFrame(frame); };
  }, []);

  const second = clamp((progress - .24) / .16);
  const third = clamp((progress - .61) / .16);
  const opacity = [1 - second, second * (1 - third), third];
  const active = progress < .32 ? 0 : progress < .69 ? 1 : 2;

  return <section className="scroll-story" id="animation" ref={section} aria-label="Animation de recettes au défilement">
    <div className="story-sticky">
      <div className="story-stage" aria-hidden="true">
        {scenes.map((scene, index) => <img key={scene.image} src={scene.image} alt="" className="story-image" style={{ opacity: opacity[index], transform: `scale(${1.07 + (progress * .16) + index * .02}) translateY(${(progress * 5) - 2}%)` }} />)}
        <div className="story-shade" />
      </div>
      <div className="shell story-content">
        <div className="story-top"><span className="eyebrow">L’ANIMATION · PHOTOS DU LIVRE</span><span className="story-time">{Math.round(progress * 100)} %</span></div>
        <div className="story-bottom"><div className="story-caption" aria-live="off"><span className="story-kicker">{active + 1} / 3 · AIR FRYER PASSION</span><h2>{scenes[active].title}</h2><p>{scenes[active].description}</p><small>Photographie extraite de votre livre · {scenes[active].alt}</small></div><a className="story-skip" href="#recettes">Voir les recettes</a></div>
        <div className="story-progress" aria-hidden="true"><span style={{ width: `${Math.max(3, progress * 100)}%` }} /></div>
        <p className="story-instruction">Défilez vers le bas pour avancer, vers le haut pour revenir.</p>
      </div>
    </div>
  </section>;
}
