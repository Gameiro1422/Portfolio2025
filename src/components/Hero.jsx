
import profilePic from '../assets/Tomas.jpg'; 
const Hero = () => {
  return (
    <header className="hero">
      <div className="container-custom">
      <div className="hero-split">
        
        {/* Lado Esquerdo: Texto */}
        <div className="hero-text-area">
          <h1>Tomás Gameiro<br />Web Developer.</h1>
          
          <p className="hero-bio">
            Sou um desenvolvedor web apaixonado por o mundo tecnológico, 
            desde a <strong>Programação</strong> ao desenvolvimento de <strong>Videojogos</strong>.  
            O meu foco é criar experiências incríveis a partir de algo que amo fazer.
          </p>

          <div style={{display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center'}}> 
            <a href="#projects" className="btn">Ver Projetos</a>
          <a 
          href="../public/CV_Tomas_v2.pdf" 
          download="CV_Tomas_v2.pdf" 
          target="_blank"             
          rel="noopener noreferrer"   
          className="btn-outline"
          >  
      {/* Ícone SVG de Download */}
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
        <polyline points="7 10 12 15 17 10"></polyline>
        <line x1="12" y1="15" x2="12" y2="3"></line>
      </svg>
      Download CV
    </a>
          </div>
         
         </div> 

        {/* Lado Direito: Imagem com Efeito */}
        <div className="hero-img-area">
          <div className="profile-wrapper">
            <img src={profilePic} alt="Foto de Perfil" className="profile-img" />
          </div>
        </div>

      </div>
      

      {/* Indicador de Scroll (Rato) */}
      <div className="scroll-indicator">
        <div className="mouse">
            <div className="wheel"></div>
        </div>
      </div>
      </div>
    </header>
  );
};

export default Hero;