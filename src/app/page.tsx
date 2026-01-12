import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProjectSection from '@/components/ProjectSection';
import Footer from '@/components/Footer';
import ScrollReactiveBackground from '@/components/ScrollReactiveBackground';
import styles from './page.module.css';

export default function Home() {
  const projects = [
    {
      id: "ai-receptionist",
      title: "3D AI Reception Bot",
      description: "An immersive 3D receptionist that interacts via real-time voice and synchronized gestures. Powered by OpenAI & RAG for context-aware responses, and ElevenLabs for lifelike speech synthesis.",
      tags: ["React", "Three.js", "Python", "RAG", "OpenAI", "ElevenLabs"],
      imageSrc: "/images/ai_dashboard.png"
    },
    {
      id: "cobol-python-converter",
      title: "COBOL to Python Converter",
      description: "An intelligent automated engine that revitalizes legacy systems by converting complex COBOL logic into clean, maintainable Python code. Leveraging GenAI to bridge the gap between decades.",
      tags: ["Legacy Migration", "COBOL", "Python", "GenAI", "Automated Refactoring"],
      imageSrc: "/images/ai_chat.png"
    },
    {
      id: "chatbot-management-system",
      title: "Chatbot Management System",
      description: "A comprehensive platform for orchestrating AI automated conversations, managing knowledge bases, and analyzing interaction performance in real-time.",
      tags: ["AI Orchestration", "NLP", "React", "Analytics", "Automation"],
      imageSrc: "/images/chatbot_management.png",
      link: "https://chatbot-dev.aiotsol.net/"
    }
  ];

  return (
    <main className={styles.main}>
      <ScrollReactiveBackground />
      <Navbar />
      <div id="hero">
        <Hero />
      </div>

      <div id="projects">
        {projects.map((project, index) => (
          <ProjectSection
            key={project.id}
            {...project}
            index={index}
          />
        ))}
      </div>

      <Footer />
    </main>
  );
}
