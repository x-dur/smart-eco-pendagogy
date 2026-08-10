import React from 'react';

// Sebagai placeholder SVG animasi maskot, kita gunakan emoji/text styling besar
// Di production nyata, ini diisi tag <svg> ilustrasi vektor.
type MascotType = 'tupai' | 'rubah' | 'burung-hantu';

export default function Mascot({ type, className = "" }: { type: MascotType; className?: string }) {
  const mascotMap = {
    'tupai': '🐿️',
    'rubah': '🦊',
    'burung-hantu': '🦉'
  };

  return (
    <div className={`text-6xl drop-shadow-md hover:scale-110 transition-transform ${className}`} role="img" aria-label={`Maskot ${type}`}>
      {mascotMap[type]}
    </div>
  );
}
