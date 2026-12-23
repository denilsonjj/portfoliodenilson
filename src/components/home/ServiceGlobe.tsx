import { BarChart3, Bot, FileSpreadsheet, Globe2, LayoutGrid, ShoppingBag, Workflow, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { EarthGlobe } from "@/components/ui/earth-globe";
import type { ReachServiceId } from "@/data/homeContent";
import { useInView } from "@/hooks/useInView";

// Cada etiqueta fica presa a uma longitude e uma latitude do mapa e gira junto com ele.
const tags: { id: ReachServiceId; label: string; icon: LucideIcon; longitude: number; latitude: number }[] = [
  { id: "sistemas", label: "Sistemas", icon: LayoutGrid, longitude: -84, latitude: 36 },
  { id: "dashboards", label: "Dashboards", icon: BarChart3, longitude: 8, latitude: 40 },
  { id: "planilhas", label: "Planilhas", icon: FileSpreadsheet, longitude: 34, latitude: -26 },
  { id: "automacoes", label: "Automações", icon: Workflow, longitude: 86, latitude: 32 },
  { id: "sites", label: "Sites", icon: Globe2, longitude: 128, latitude: -24 },
  { id: "lojas", label: "Lojas virtuais", icon: ShoppingBag, longitude: 176, latitude: 24 },
  { id: "agentes-ia", label: "Agentes de IA", icon: Bot, longitude: -132, latitude: -22 },
];

const noNodes: [] = [];

/** Fração da volta em que o ponto está quando o mapa começa a girar: 0 na borda direita, 0,5 na esquerda. */
const orbitStart = (longitude: number) => {
  const mapFraction = (longitude + 180) / 360;
  return (0.66 - mapFraction + 2) % 1;
};

const orbitStyle = (longitude: number, latitude: number) => {
  const start = orbitStart(longitude);
  return {
    "--orbit-start": start.toFixed(4),
    "--orbit-rest": `${(50 - start * 200).toFixed(1)}%`,
    "--orbit-rest-opacity": start > 0.06 && start < 0.44 ? 1 : 0,
    top: `${((90 - latitude) / 180) * 100}%`,
  } as CSSProperties;
};

export const ServiceGlobe = ({ active }: { active?: ReachServiceId }) => {
  const root = useRef<HTMLDivElement>(null);
  const near = useInView(root, "500px 0px");
  const inView = useInView(root);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (near) setLoaded(true);
  }, [near]);

  return (
    <div ref={root} className="home-globe" data-running={inView || undefined} aria-hidden="true">
      <div className="home-globe-halo" />
      {loaded ? (
        <>
          <EarthGlobe className="home-globe-earth" nodes={noNodes} />
          <div className="home-globe-orbit" style={orbitStyle(-35, -8)}>
            <div className="home-globe-point home-globe-home"><i /><span>Recife</span></div>
          </div>
          {tags.map(({ id, label, icon: Icon, longitude, latitude }) => (
            <div key={id} className="home-globe-orbit" style={orbitStyle(longitude, latitude)}>
              <div className="home-globe-point" data-active={active === id || undefined}>
                <i />
                <span><Icon size={16} /> {label}</span>
              </div>
            </div>
          ))}
        </>
      ) : null}
    </div>
  );
};
