import { useState } from 'react';
import Projectimg from '../assets/runapp.png';
import Projectdaw from '../assets/Daw1.png';
import Projectjogo from '../assets/jogo.jpg';
import ProjectAutoBrilho from '../assets/AutobRILHOFOTO.png';
const projectsData = [
  {
    id: 1,
    title: "Run Club Vila Real",
    image: Projectimg, 
    tech: ["Flutter", "Firebase", "Google Maps API", "Dart"],
    shortDesc: "Aplicação móvel social para tracking de corrida e gamificação.",
    description: "Uma plataforma completa para a comunidade de corredores de Vila Real. A aplicação resolve o problema da falta de motivação e desconhecimento de rotas locais. O maior desafio técnico foi implementar o algoritmo de 'Route Following', onde a linha do mapa desaparece progressivamente à medida que o utilizador completa o percurso via GPS, além da sincronização em tempo real dos chats e conquistas.",
    features: [
      "Tracking GPS de Alta Precisão",
      "Sistema de Gamificação (Medalhas)",
      "Rede Social (Chats de Grupo e Privados)",
      "Navegação de Rotas Pré-definidas",
      "Histórico de Atividades com Snapshots"
    ],
    demoLink: "#", 
    codeLink: "https://github.com/Gameiro1422/Projeto-2025"
  },
  {
  id: 2,
  title: "The Unknown Ruins",
  image: Projectjogo,
  tech: ["Unity", "C#", "URP", "Input System"],
  shortDesc: "FPS de exploração e puzzles focado em mecânicas de física e interação.",
  description: "Projeto desenvolvido em Unity focado na integração de sistemas complexos de exploração. O jogo apresenta um sistema de progressão por objetivos onde o jogador deve explorar o cenário para coletar itens (Gemas e Chaves) e interagir com elementos do mundo (Válvulas) para desbloquear o portal final. Inclui uma Inteligência Artificial para inimigos que utilizam NavMesh e Blend Trees para movimentação fluida, além de um sistema de combate básico com coleta de armas.",
  features: [
    "Sistema de locomoção avançado com Salto Duplo, Sprint e Crouch",
    "Puzzles ambientais baseados em colisão e interação (Chaves e Válvulas)",
    "IA de Inimigo com estados de Patrulha e Perseguição via NavMesh",
    "Animações fluidas utilizando Blend Trees 2D para transições de movimento",
    "Sistema de Gestão de Jogo (GameManager) híbrido para múltiplos níveis",
    "Renderização otimizada com Universal Render Pipeline (URP)",
    "Interface de utilizador para Game Over e transição de cenas"
  ],
  demoLink: "#",
  codeLink: "https://github.com/Gameiro1422/THEUNKNOWRUINS"  
},
{
  id: 3,
  title: "Agência de Viagens",
  image: Projectdaw,
  tech: ["PHP", "HTML", "CSS", "JavaScript", "MySQL"],
  shortDesc: "Aplicação web de e-commerce para gestão e venda de viagens.",
  description: "Plataforma web desenvolvida em PHP nativo para reserva e compra de pacotes de viagens. O sistema utiliza uma arquitetura modular para gerir utilizadores, produtos e o carrinho de compras, com foco na segurança dos dados e na experiência do utilizador.",
  features: [
    "Autenticação segura de utilizadores (Login/Registo) com gestão de Sessões",
    "Carrinho de Compras persistente (adicionar/remover itens via sessão)",
    "Conexão robusta a MySQL utilizando Prepared Statements (segurança contra SQL Injection)",
    "Listagem dinâmica de destinos turísticos carregados da base de dados",
    "Sistema avançado de validação de formulários (Server-side) com Regex",
    "Controlo de permissões diferenciado entre Administradores e Utilizadores",
    "Arquitetura de código modular (Configuração, Base de Dados e Lógica separadas)"
  ],
  demoLink: "#", 
  codeLink: "https://github.com/Gameiro1422/Globetrek-Travel-Agency/tree/main/TPDAW1" 
},
{
  id: 4,
  title: "AutoBrilho",
  image: ProjectAutoBrilho, 
  tech: ["HTML", "CSS", "JavaScript", "API de Reservas"], 
  shortDesc: "Website profissional de car detailing com sistema de marcações e calendário integrado.",
  description: "Plataforma web desenvolvida para um serviço profissional de estética automóvel. O projeto englobou todo o processo, desde a idealização do UI/UX e configuração de domínio, até à integração de um sistema funcional de reservas, permitindo aos clientes agendar serviços de forma direta e eficiente.",
  features: [
    "Design de interface (UI) atrativo e responsivo, otimizado para o setor automóvel",
    "Sistema integrado de reservas para agendamento autónomo de serviços",
    "Sincronização e gestão de calendário em tempo real para controlo de disponibilidade",
    "Configuração de domínio próprio e estruturação da presença online do negócio",
    "Foco na Experiência do Utilizador (UX) para uma navegação intuitiva e maximização de conversões",
    "Apresentação dinâmica e estruturada do catálogo de serviços de detalhe"
  ],
  demoLink: "https://auto-brilho-yl5q.vercel.app/", 
  codeLink: "https://github.com/Gameiro1422/AutoBrilho"  
}
];

const Projects = () => {
  // Estado para controlar qual projeto está aberto (null = nenhum)
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="container">
      <h2>Projetos Recentes</h2>
      
      {/* Grelha de Projetos */}
      <div className="project-grid">
        {projectsData.map((project) => (
          <article key={project.id} className="project-card">
            <img src={project.image} alt={project.title} />
            <h3>{project.title}</h3>
            <p>{project.shortDesc}</p>
            <div className="links">
              {/* Botão que abre o Modal */}
              <button 
                onClick={() => setSelectedProject(project)}
                style={{cursor: 'pointer', border: 'none', background: 'var(--glass)', color: 'white', padding: '10px', borderRadius: '8px', width: '100%'}}
              >
                Mais Detalhes 
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* O MODAL (Só aparece se selectedProject não for null) */}
      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedProject(null)}>×</button>
            
          <img 
  src={selectedProject.image} 
  alt={selectedProject.title} 
  style={{
    width: '100%', 
    borderRadius: '8px', 
    maxHeight: '50vh',     
    objectFit: 'contain', 
    backgroundColor: 'rgba(0,0,0,0.2)', 
    display: 'block',
    margin: '0 auto'      
  }}
/>
            
            <h2 style={{marginTop: '1.5rem', marginBottom: '0.5rem'}}>{selectedProject.title}</h2>
            
            <div className="modal-tags">
              {selectedProject.tech.map((t, i) => <span key={i} className="tag">{t}</span>)}
            </div>

            <p style={{color: '#ccc', lineHeight: '1.8', marginBottom: '1.5rem'}}>
              {selectedProject.description}
            </p>

            <h4 style={{color: 'white', marginBottom: '0.5rem'}}>Funcionalidades Principais:</h4>
            <ul style={{listStyle: 'disc', paddingLeft: '20px', color: '#94a3b8', marginBottom: '2rem'}}>
                {selectedProject.features.map((feat, i) => (
                    <li key={i}>{feat}</li>
                ))}
            </ul>

            <div className="links" style={{display: 'flex', gap: '1rem'}}>
              <a href={selectedProject.demoLink} target="_blank" className="btn">Ver Online</a>
              <a href={selectedProject.codeLink} target="_blank" style={{color: 'white', textDecoration: 'underline', padding: '10px'}}>Ver Código</a>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};

export default Projects;