import { Formula } from './Formula.tsx';

/** Un monto como «S/ 1 000» no se corta entre dos renglones. */
const juntarMontos = (t: string) => t.replace(/S\/ \d{1,3}(?: \d{3})*(?!\d)/g, (m) => m.replaceAll(' ', '\u00a0'));

/** Texto con fórmulas entre signos $. Respeta los saltos de línea. */
export function Texto({ children }: { children: string }) {
  return (
    <span className="texto">
      {children
        .split(/(\$[^$]+\$)/)
        .map((parte, i) =>
          parte.length > 2 && parte.startsWith('$') && parte.endsWith('$') ? (
            <Formula key={i} tex={parte.slice(1, -1)} />
          ) : (
            juntarMontos(parte)
          ),
        )}
    </span>
  );
}
