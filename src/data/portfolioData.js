import {
  FaReact, FaNodeJs, FaPython, FaJava, FaHtml5, FaCss3Alt, FaBootstrap,
  FaGithub, FaLinkedinIn, FaEnvelope , FaJs
} from 'react-icons/fa6';
import {
  SiTypescript, SiSpringboot, SiSpringsecurity, SiPostgresql, SiMysql
} from 'react-icons/si';

export const personalInfo = {
  name: 'Artur Chagas',
  title: 'Desenvolvedor Full Stack',
  tagline: 'Transformando ideias em código',
  description:
    'Desenvolvedor full stack, com foco em Java e Spring Boot. Apaixonado por construir soluções robustas e escaláveis.',
  email: 'arturchagax@gmail.com',
  location: 'Salvador, Brasil',
  social: {
    github: 'https://github.com/Artur-chagas-shu/Artur-chagas-shu',
    linkedin: 'https://www.linkedin.com/in/artur-chagas-665663355/',
    twitter: '',
  },
  resumeUrl: '#',
};

export const aboutData = {
  paragraphs: [
    'Olá! Sou Artur Chagas, tenho 25 anos e estou em constante evolução na área de tecnologia e desenvolvimento de software.',
    'Atualmente estudo Desenvolvimento Full Stack pela OneBitCode, com foco na construção de aplicações web modernas utilizando JavaScript, TypeScript, Node.js, React e Banco de Dados.',
    'Também curso Análise e Desenvolvimento de Sistemas pela Descomplica/UniAmérica, fortalecendo minha base em Estruturas de Dados, Algoritmos, Engenharia de Software e Modelagem de Sistemas.',
  ],
  stats: [
    { label: 'Anos de Experiência', value: '1+' },
    { label: 'Projetos Entregues', value: '4+' },
    { label: 'Tecnologias', value: '8+' },
    { label: 'Combustível', value: '☕☕☕' },
  ],
};

export const skillsData = {
  linguagens: [
    { name: 'JavaScript', icon: FaJs, level: 80 }, // FaReact placeholder? We'll use FaJs from fa6 but we need to import FaJs. I'll adjust.
    { name: 'TypeScript', icon: SiTypescript, level: 80 },
    { name: 'Java', icon: FaJava, level: 80 },
    { name: 'Python', icon: FaPython, level: 80 },
  ],
  frontend: [
    { name: 'HTML5', icon: FaHtml5, level: 80 },
    { name: 'CSS3', icon: FaCss3Alt, level: 80 },
    { name: 'Bootstrap', icon: FaBootstrap, level: 80 },
    { name: 'React', icon: FaReact, level: 80 },
  ],
  backend: [
    { name: 'Spring Boot', icon: SiSpringboot, level: 80 },
    { name: 'Spring Security', icon: SiSpringsecurity, level: 80 },
    { name: 'Node.js', icon: FaNodeJs, level: 80 },
  ],
  banco_de_dados: [
    { name: 'PostgreSQL', icon: SiPostgresql, level: 80 },
    { name: 'MySQL', icon: SiMysql, level: 80 },
  ],
};

export const projectsData = [
  {
   id: 1,
    title: 'Finanças Full Stack',
    description:
      'Aplicação de controle financeiro pessoal. Front-end responsivo em HTML, CSS e JavaScript puro, integrado a uma API REST segura desenvolvida com Java, Spring Boot e autenticação JWT.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Java', 'Spring Boot', 'JWT'],
    image: null,
    color: '#10b981',
    liveUrl: 'https://financas-front-end-pi.vercel.app/login.html',
    githubUrl: 'https://github.com/Artur-chagas-shu/financas-api',
    featured: true,
  },
  {
   id: 2,
    title: 'Todo List com JavaFX',
    description:
      'Aplicativo desktop de lista de tarefas desenvolvido com JavaFX. Interface gráfica intuitiva, persistência de dados e funcionalidades de adicionar, editar e remover tarefas.',
    tags: ['Java', 'JavaFX', 'Desktop'],
    image: null,
    color: '#f59e0b', // laranja
    liveUrl: '#',
    githubUrl: 'https://github.com/Artur-chagas-shu/To-do-list-With-Java-javaFx',
    featured: true,
  },
  {
       id: 3,
    title: 'Marketplace de Sacolas',
    description:
      'Plataforma de e-commerce para venda de sacolas. Back-end robusto em Java com Spring Boot, autenticação JWT e banco de dados PostgreSQL. Front-end dinâmico com JavaScript, HTML e CSS.',
    tags: ['Java', 'Spring Boot', 'JWT', 'PostgreSQL', 'HTML5', 'CSS3', 'JavaScript'],
    image: null,
    color: '#8b5cf6', // roxo
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
];

export const experienceData = [];