import { useEffect } from 'react';

const AuroraBackground = () => {
  useEffect(() => {
    const handleMouseMove = (e) => {
      const layers = document.querySelectorAll('.aurora-layer');
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;

      layers.forEach((layer, index) => {
        const speed = (index + 1) * 20;
        const xOffset = x * speed * -1;
        const yOffset = y * speed * -1;
        layer.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
      });
    };

    document.addEventListener('mousemove', handleMouseMove);

    // Limpeza: remove o evento quando o componente sai do ecrã (boa prática)
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="aurora-container">
      <div className="aurora-layer layer-1"></div>
      <div className="aurora-layer layer-2"></div>
      <div className="aurora-layer layer-3"></div>
    </div>
  );
};

export default AuroraBackground;