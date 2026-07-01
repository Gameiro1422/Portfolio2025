import { useState } from 'react';
import { motion } from 'framer-motion';
import logoImg from '../assets/logo.png'; 
const navLinks = [
  { id: 'education', label: 'Educação' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Trabalhos' },
  { id: 'contact', label: 'Contacto' },
];

const Navbar = () => {

  const [activeTab, setActiveTab] = useState('');

  return (
    <nav className="navbar">
     <div className="container-custom" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%'}}>
      <div className="logo">
        <img src={logoImg} alt="Logo" />
      </div>

      <ul className="nav-links" style={{ display: 'flex', gap: '0.5rem', listStyle: 'none', position: 'relative' }}>
        {navLinks.map((link) => (
          <li key={link.id} style={{ position: 'relative' }}>
            <a
              href={`#${link.id}`}
              onClick={() => setActiveTab(link.id)}
              style={{
                position: 'relative',
                padding: '0.6rem 1.2rem',
                color: activeTab === link.id ? '#fff' : 'var(--muted)',
                 // Texto branco se ativo, cinza se não
                textDecoration: 'none',
                fontWeight: '500',
                transition: 'color 0.3s',
                zIndex: 1, // Garante que o texto fica ACIMA da pílula
                display: 'block',
              }}
            >
              {/* O Texto do Botão */}
              <span style={{ position: 'relative', zIndex: 2 }}>{link.label}</span>

              {/* A "Pílula" Mágica (Só aparece se este for o separador ativo) */}
              {activeTab === link.id && (
                <motion.div
                  layoutId="pill-nav"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  style={{
                    position: 'absolute',
                    inset: 0, // Ocupa todo o espaço do botão
                    backgroundColor: 'rgba(255, 255, 255, 0.1)', // Cor da pílula (podes mudar para var(--accent) com opacidade)
                    borderRadius: '9999px', // Arredondado
                    zIndex: 0, // Fica atrás do texto
                    border: '1px solid rgba(255, 255, 255, 0.1)'
                  }}
                />
              )}
            </a>
          </li>
        ))}
      </ul>
      </div>
    </nav>
  );
};

export default Navbar;