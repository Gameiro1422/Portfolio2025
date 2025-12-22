const Footer = () => {
  return (
    <footer style={{
      textAlign: 'center', 
      padding: '2rem', 
      borderTop: '1px solid var(--glass)',
      marginTop: '4rem',
      color: 'var(--muted)',
      fontSize: '0.9rem'
    }}>
      <p>
        © 2025 Tomás Gameiro. Desenvolvido com
        <span style={{color: 'var(--accent)', margin: '0 5px'}}>React</span> & 
        <span style={{color: 'var(--accent)', margin: '0 5px'}}>Vite</span>.
      </p>
      
      <div style={{marginTop: '1rem', display: 'flex', justifyContent: 'center', gap: '1.5rem'}}>
        <a href="https://github.com/Gameiro1422" target="_blank" className="hover-link">GitHub</a>
        <a href="https://www.linkedin.com/in/tom%C3%A1s-gameiro-756173395/" target="_blank" className="hover-link">LinkedIn</a>
      </div>
    </footer>
  );
};

export default Footer;