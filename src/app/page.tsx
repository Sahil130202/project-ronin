import Section from '@/components/ui/Section';
import GlassCard from '@/components/ui/GlassCard';
import Button from '@/components/ui/Button';
import JourneyController from '@/components/ui/JourneyController';
import { FileText, Code, Briefcase, Mail } from 'lucide-react';

export default function Home() {
  return (
    <JourneyController>
      <main className="relative z-10 w-full min-h-screen pb-32">
        
        {/* ACT 1: HERO */}
        <Section id="hero" className="items-start">
          <div className="max-w-3xl">
            <h2 className="text-[var(--color-amber)] tracking-widest uppercase text-sm font-bold mb-4 font-mono">
              Act I: The Beginning
            </h2>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
              Sahil Kumar Nayak
            </h1>
            <h3 className="text-2xl md:text-3xl text-[var(--color-text-secondary)] font-medium mb-8">
              Applied AI & Systems Engineer
            </h3>
            <p className="text-lg md:text-xl text-[var(--color-text-secondary)] mb-12 max-w-2xl leading-relaxed">
              Architecting local-first, privacy-preserving AI platforms from prototype to production.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="/Resume_updated.pdf" target="_blank" rel="noopener noreferrer">
                <Button icon={FileText}>Download Résumé</Button>
              </a>
              <a href="#projects">
                <Button variant="secondary">Explore Projects</Button>
              </a>
            </div>
          </div>
        </Section>

        {/* ACT 2: ENGINEERING PHILOSOPHY */}
        <Section id="philosophy">
          <GlassCard>
            <h2 className="text-2xl font-bold mb-6 text-[var(--color-amber)]">Engineering Philosophy</h2>
            <p className="text-lg leading-relaxed text-[var(--color-text-secondary)]">
              "I build AI systems that don't just demo well, but survive production. True engineering is found in the boundaries between the model and the infrastructure—managing asynchronous task queues, ensuring sub-100ms perceived latencies via Server-Sent Events, and rigorously evaluating memory-efficient data pipelines. I believe in local-first privacy, decoupled architectures, and the uncompromising need for robust, reproducible evaluation."
            </p>
          </GlassCard>
        </Section>

        {/* ACT 3: CASE STUDIES (PROJECTS) */}
        <Section id="projects">
          <div className="flex flex-col gap-12">
            <h2 className="text-4xl font-bold">Case Studies</h2>
            
            {/* Cortex AI OS */}
            <GlassCard>
              <div className="flex flex-col md:flex-row justify-between items-start mb-6 gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-white">Cortex AI OS</h3>
                  <p className="text-[var(--color-amber)] font-mono text-sm mt-1">The Flagship (2026)</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="glass" className="!px-3 !py-2"><Code className="w-4 h-4" /></Button>
                </div>
              </div>
              <p className="mb-6 text-[var(--color-text-secondary)]">
                A 6-service microservices monorepo (Next.js 16, FastAPI, PostgreSQL/pgvector, Redis, Celery, Ollama, Docker) built to solve the privacy compromises of cloud-based LLMs.
              </p>
              <div className="space-y-4">
                <div>
                  <h4 className="font-bold text-white mb-1">Latency Optimization:</h4>
                  <p className="text-[var(--color-text-secondary)] text-sm">Swapped standard polling for Server-Sent Events (SSE) infrastructure, driving real-time LLM response streaming with sub-100ms perceived latency.</p>
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Asynchronous Processing:</h4>
                  <p className="text-[var(--color-text-secondary)] text-sm">Delegated heavy document ingestion to Celery workers backed by Redis, ensuring the main FastAPI event loop remains unblocked.</p>
                </div>
              </div>
            </GlassCard>

            {/* AI Tutor Bot */}
            <GlassCard>
              <h3 className="text-2xl font-bold text-white">AI Tutor Bot</h3>
              <p className="text-[var(--color-amber)] font-mono text-sm mt-1 mb-6">Stateful RAG (2025)</p>
              <p className="text-[var(--color-text-secondary)]">
                Engineered multi-turn stateful memory (ConversationBufferWindowMemory, k=5) to maintain deep conversational context without blowing out the token window. Integrated a live DuckDuckGo Search fallback layer to actively ground responses when internal retrieval yields low-confidence answers.
              </p>
            </GlassCard>
            
            {/* UNIX Shell */}
            <GlassCard>
              <h3 className="text-2xl font-bold text-white">Custom UNIX-Like Shell</h3>
              <p className="text-[var(--color-amber)] font-mono text-sm mt-1 mb-6">Systems Internals (2024)</p>
              <p className="text-[var(--color-text-secondary)]">
                Developed a shell from scratch using raw C/C++ POSIX calls (`fork`, `execvp`, `waitpid`). Engineered robust command parsing and full support for foreground and background process execution. Proves a rigorous understanding of computer science fundamentals that goes far beyond API integration.
              </p>
            </GlassCard>
          </div>
        </Section>

        {/* ACT 4: RESEARCH */}
        <Section id="research">
          <GlassCard>
            <h2 className="text-2xl font-bold mb-2 text-white">Research Translation</h2>
            <h3 className="text-lg text-[var(--color-amber)] mb-6">Real-Time Device-Free Human Activity Recognition Using WiFi CSI (AIMLCPS 2026)</h3>
            <div className="space-y-6 text-[var(--color-text-secondary)]">
              <p>
                <strong className="text-white font-medium">The Pipeline:</strong> PCA dimensionality reduction (384 down to 64 components, &gt;95% variance), 1D Convolutional WGAN-GP for minority class synthesis, and a hybrid CNN-GRU classifier.
              </p>
              <p>
                <strong className="text-white font-medium">Results:</strong> Achieved in-domain Macro-F1 of 77.28% with an end-to-end inference latency of 0.868 milliseconds on standard CPU.
              </p>
              <p>
                <strong className="text-white font-medium">Lessons Learned (The Hard Truth):</strong> Testing in a new environment dropped Macro-F1 to 20.99%. This cross-domain failure exposed a structural limitation of amplitude-based CSI, proving that phase-sanitized Doppler extraction is the necessary next step.
              </p>
            </div>
          </GlassCard>
        </Section>

        {/* ACT 5: SKILLS & CONTACT */}
        <Section id="contact" className="items-center text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Let's Build.</h2>
          <p className="text-xl text-[var(--color-text-secondary)] mb-12 max-w-xl">
            I am actively looking for roles as a Founding AI Engineer or Backend Engineer at early-stage startups and applied AI teams.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="mailto:sahilsony2002@gmail.com">
              <Button icon={Mail}>sahilsony2002@gmail.com</Button>
            </a>
            <a href="https://www.linkedin.com/in/sahil-kumar-nayak-703bb7361/" target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" icon={Briefcase}>LinkedIn</Button>
            </a>
            <a href="https://github.com/Sahil130202" target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" icon={Code}>GitHub</Button>
            </a>
            <a href="https://leetcode.com/u/TheREAlslimshady/" target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" icon={Code}>LeetCode</Button>
            </a>
          </div>
        </Section>

      </main>
    </JourneyController>
  );
}
