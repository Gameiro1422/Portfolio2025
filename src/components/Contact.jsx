const Contact = () => {
  return (
    <section id="contact" className="container">
      <div className="contact-wrapper">
        
        {/* Lado Esquerdo: Informações */}
        <div className="contact-info">
          <h3>Contactos</h3>
          <div className="contact-cards">
            {/* Email */}
            <a href="mailto:teuemail@gmail.com" className="contact-item">
              <div className="contact-icon">
                {/* Ícone SVG de Carta */}
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              </div>
              <div className="contact-text">
                <h4>Email</h4>
                <p>tomas.gameiro3@hotmail.com</p>
              </div>
            </a>
            <a href="tel:+351912345678" className="contact-item">
  <div className="contact-icon">
    {/* Ícone SVG de Telefone */}
    <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  </div>
  <div className="contact-text">
    <h4>Telefone</h4>
    <p>+351 924 700 576</p>
  </div>
</a>

            {/* LinkedIn */}
            <a href="https://www.linkedin.com/in/tom%C3%A1s-gameiro-756173395/" target="_blank" rel="noopener noreferrer" className="contact-item">
              <div className="contact-icon">
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/></svg>
              </div>
              <div className="contact-text">
                <h4>LinkedIn</h4>
                <p>linkedin.com/in/tomas</p>
              </div>
            </a>
            
            {/* GitHub */}
             <a href="https://github.com/Gameiro1422" target="_blank" rel="noopener noreferrer" className="contact-item">
              <div className="contact-icon">
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.66-.22.66-.48 0-.24-.01-1.05-.01-1.93-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 015 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85 0 1.34-.01 2.42-.01 2.75 0 .27.16.59.67.48C21.13 20.17 24 16.42 24 12c0-5.52-4.48-10-10-10z"/></svg>
              </div>
              <div className="contact-text">
                <h4>GitHub</h4>
                <p>Ver Repositórios</p>
              </div>
            </a>
          </div>
        </div>
{/* Lado Direito: Formulário */}
<div className="form-wrapper"> {/* Envolvi num div para organizar */}
  {/* Lado Direito: Formulário com Título Igual */}
<div className="form-container">
    
    {/* Este título agora vai herdar o estilo do CSS que mudámos acima */}
    <h3>Gostaste? Contacta-me</h3>

    <form 
      action="https://formspree.io/f/xkowngen" 
      method="POST" 
      className="contact-form"
    >
      <div className="form-group">
        <label htmlFor="name">Nome</label>
        <input type="text" id="name" name="name" className="form-input" placeholder="O teu nome" required />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" className="form-input" placeholder="exemplo@gmail.com" required />
      </div>

      <div className="form-group">
        <label htmlFor="message">Mensagem</label>
        <textarea id="message" name="message" className="form-textarea" placeholder="Como posso ajudar?" required></textarea>
      </div>

      <button type="submit" className="btn" style={{width: '100%', border:'none', cursor:'pointer'}}>
        Enviar Mensagem
      </button>
    </form>
</div>
</div>
      </div>
    </section>
  );
};

export default Contact;