const educationData = [
  {
    id: 1,
    year: "2023 - 2026", 
    course: "Licenciatura em Comunicação e Multimédia",
    school: "UTAD - Universidade de Trás-os-Montes e Alto Douro",
    details: "Foco em Desenvolvimento Web, Design, e Produção Audiovisual. Média final de 15 valores"
  },
  {
    id: 2,
    year: "2020 - 2023",
    course: "Curso Profissional Técnico de Gestão e Programação de Sistemas Informáticos/ 12º Ano", 
    school: "Escola Secundária da Batalha",
    details: "Média final de 15 valores. Projeto final focado em Desenvolvimento de Jogos."
  }
];

const Education = () => {
  return (
    <section id="education" className="container">
      <h2 style={{textAlign: 'center', marginBottom: '3rem'}}>O Meu Percurso</h2>
      
      <div className="timeline">
        {educationData.map((item) => (
          <div key={item.id} className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <span className="timeline-year">{item.year}</span>
              <h3>{item.course}</h3>
              <h4>{item.school}</h4>
              <p>{item.details}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;