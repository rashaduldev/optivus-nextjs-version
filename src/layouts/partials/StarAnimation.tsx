"use client";
import { useEffect } from "react";
type ActiveStar = {
  el: HTMLElement;
  x: number;
  y: number;
};

export default function StarAnimation() {
  useEffect(() => {
    const maxStars = 3;
    const starDuration = 400;
    const minDistance = 50;
    let activeStars: ActiveStar[] = [];
    const colors = ["#BBF10A", "#ffffff"];

    function getRandomPosition(existing: { x: number; y: number }[]) {
      let x = 0, y = 0, tries = 0;
      do {
        x = Math.random() * (window.innerWidth - 50);
        y = Math.random() * (window.innerHeight - 50);
        tries++;
        const tooClose = existing.some((pos) => {
          const dx = pos.x - x;
          const dy = pos.y - y;
          return Math.sqrt(dx * dx + dy * dy) < minDistance;
        });
        if (!tooClose) break;
      } while (tries < 50);
      return { x, y };
    }

    function injectStarTemplate() {
      if (document.getElementById("star-template")) return;

      const svgNS = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("id", "star-template");
      svg.setAttribute("width", "20");
      svg.setAttribute("height", "20");
      svg.setAttribute("viewBox", "0 0 20 20");
      svg.setAttribute("fill", "none");
      svg.style.display = "none";

      const path = document.createElementNS(svgNS, "path");
      path.setAttribute(
        "d",
        "M10.9609 8.95117L10.9707 9.0293L11.0488 9.03906L19.1484 10L11.0488 10.9609L10.9707 10.9707L10.9609 11.0488L10 19.1484L9.03906 11.0488L9.0293 10.9707L8.95117 10.9609L0.850586 10L8.95117 9.03906L9.0293 9.0293L9.03906 8.95117L10 0.850586L10.9609 8.95117Z"
      );
      path.setAttribute("stroke", "black");
      path.setAttribute("stroke-width", "0.2");

      svg.appendChild(path);
      document.body.appendChild(svg);
    }

    function spawnClonedStar(existing: { x: number; y: number }[]) {
      if (activeStars.length >= maxStars) return;

      const pos = getRandomPosition(existing);
      const template = document.getElementById("star-template") as SVGSVGElement | null;
      if (!template) return;

      const clone = template.cloneNode(true) as HTMLElement;
      clone.removeAttribute("id");
      clone.style.display = "block";
      clone.style.position = "absolute";
      clone.style.left = `${pos.x}px`;
      clone.style.top = `${pos.y + window.scrollY}px`;
      clone.style.zIndex = "999";
      clone.style.pointerEvents = "none";
      clone.style.transition = "transform 0.3s ease-out, opacity 0.3s ease-out";

      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      const path = clone.querySelector("path");
      if (path) {
        path.setAttribute("stroke", randomColor);
        path.setAttribute("fill", randomColor);
      }

      document.body.appendChild(clone);
      activeStars.push({ el: clone, x: pos.x, y: pos.y });

      setTimeout(() => {
        clone.style.transform = "scale(1.4)";
        clone.style.opacity = "0";
      }, 20);

      setTimeout(() => {
        clone.remove();
        activeStars = activeStars.filter((s) => s.el !== clone);
      }, starDuration);
    }

    function spawnStars() {
      const existingPositions = activeStars.map((s) => ({ x: s.x, y: s.y }));
      const count = Math.floor(Math.random() * maxStars) + 1;
      for (let i = 0; i < count; i++) {
        spawnClonedStar(existingPositions);
      }
    }
    function startSpawning() {
      spawnStars();
      setTimeout(startSpawning, 600 + Math.random() * 900);
    }
    injectStarTemplate();
    startSpawning();
    return () => {
      activeStars.forEach((s) => s.el.remove());
      activeStars = [];
    };
  }, []);

  return null; 
}
