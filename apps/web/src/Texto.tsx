import { Formula } from './Formula.tsx';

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
            parte
          ),
        )}
    </span>
  );
}
