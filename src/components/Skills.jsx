const skillsData = [
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Angular", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "Flutter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" },
  { name: "Dart", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg" },
  { name: "PHP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
  { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  { name: "Laravel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg" },
];

const Skills = () => {
  return (
    <section id="skills" className="container" style={{overflow: 'hidden'}}>
        <h2>Skills</h2>
        
        <div className="logo-loop-container">
            {/* O "track" contém a lista duplicada para o efeito infinito */}
            <div className="logo-track">
                
                {/* 1ª Lista Original */}
                {skillsData.map((skill, index) => (
                    <div key={`original-${index}`} className="skill-item">
                        <img src={skill.icon} alt={skill.name} />
                        <h3>{skill.name}</h3>
                    </div>
                ))}

                {/* 2ª Lista Duplicada (Obrigatório para o loop funcionar) */}
                {skillsData.map((skill, index) => (
                    <div key={`duplicate-${index}`} className="skill-item">
                        <img src={skill.icon} alt={skill.name} />
                        <h3>{skill.name}</h3>
                    </div>
                ))}

            </div>
        </div>
    </section>
  );
};

export default Skills;