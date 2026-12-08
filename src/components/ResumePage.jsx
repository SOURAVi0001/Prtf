import '../styles/resume.css'

export default function ResumePage({ onBack }) {
  return (
    <div className="resume-shell">
      <div className="resume-toolbar">
        <button className="btn btn-line" onClick={onBack}>← Back to Portfolio</button>
        <button className="btn btn-coral" onClick={() => window.print()}>Print / Save PDF ↓</button>
      </div>

      <article className="resume-sheet" aria-label="Sourav Pander Resume">
        <header className="rs-header">
          <h1 className="rs-name">Sourav Pander</h1>
          <div className="rs-address">
            <span>India</span>
            <span className="rs-sep">|</span>
            <span>+91 9050095959</span>
            <span className="rs-sep">|</span>
            <a href="mailto:souravpandr@gmail.com">souravpandr@gmail.com</a>
            <span className="rs-sep">|</span>
            <a href="https://github.com/SOURAVi0001" target="_blank" rel="noreferrer">GitHub</a>
            <span className="rs-sep">|</span>
            <a href="https://www.linkedin.com/in/sourav-chdry" target="_blank" rel="noreferrer">LinkedIn</a>
            <span className="rs-sep">|</span>
            <a href="https://leetcode.com/u/sourav_choudhary/" target="_blank" rel="noreferrer">LeetCode</a>
            <span className="rs-sep">|</span>
            <a href="https://www.codechef.com/users/souravchoudhar" target="_blank" rel="noreferrer">CodeChef</a>
            <span className="rs-sep">|</span>
            <a href="https://codeforces.com/profile/one_unknown/" target="_blank" rel="noreferrer">Codeforces</a>
          </div>
        </header>

        <section className="rs-section">
          <h2 className="rs-section-title">Professional Summary</h2>
          <p className="rs-summary">
            Full-Stack and AI Systems Engineer with <strong>1.3+ years of experience</strong> building web applications,
            backend services, and RAG-based AI systems. B.Tech in Computer Science Engineering from{' '}
            <strong>IIIT Bhopal (2026)</strong>. Built applications serving <strong>10,000+ users</strong> and improved API
            performance through Redis caching and asynchronous job processing. Developed <strong>Quick AI</strong>, an
            AI-powered career platform featuring resume evaluation, content generation, and a RAG-based career assistant.
            Experienced in <strong>Python, Node.js, React, PostgreSQL, Docker, AWS, and LLM systems</strong>. LeetCode
            Knight with a <strong>peak rating of 1947</strong>, <strong>1,000+ problems solved</strong>, and a top-5%
            global ranking.
          </p>
        </section>

        <section className="rs-section">
          <h2 className="rs-section-title">Education</h2>
          <div className="rs-row">
            <strong>Indian Institute of Information Technology, Bhopal</strong>
            <span className="rs-date">Aug 2022 – Jun 2026</span>
          </div>
          <div>B.Tech in Computer Science Engineering</div>
        </section>

        <section className="rs-section">
          <h2 className="rs-section-title">Technical Skills</h2>
          <div className="rs-skills-table">
            <span className="rs-skill-key">Languages</span>
            <span>Python, C++, JavaScript, TypeScript, Go</span>
            <span className="rs-skill-key">Frontend</span>
            <span>React, Next.js, Tailwind CSS, TanStack Query, Zustand, HTML5, CSS3</span>
            <span className="rs-skill-key">Backend</span>
            <span>Node.js, Express.js, FastAPI, REST APIs, WebSocket, Socket.IO, BullMQ</span>
            <span className="rs-skill-key">AI and LLM Systems</span>
            <span>RAG, LangChain, LangGraph, AI Agents, Hybrid Search, Vector Databases, LLM Evaluation, LLM-as-a-Judge, Prompt Engineering</span>
            <span className="rs-skill-key">Databases</span>
            <span>PostgreSQL, MongoDB, MySQL, Redis, FAISS</span>
            <span className="rs-skill-key">Cloud and DevOps</span>
            <span>AWS (EC2, S3, CloudFront), Docker, Kubernetes, GitHub Actions, CI/CD</span>
          </div>
        </section>

        <section className="rs-section">
          <h2 className="rs-section-title">Professional Experience</h2>

          <div className="rs-entry">
            <div className="rs-row">
              <strong>Full Stack Engineer</strong>
              <span className="rs-date">Aug 2026 – Oct 2026</span>
            </div>
            <div className="rs-muted">Streebo</div>
            <ul className="rs-list">
              <li>
                Collaborated with the project lead on a multi-stage <strong>RAG pipeline</strong> with intent-based query
                classification, achieving <strong>99% accuracy</strong>. Added input validation and prompt-injection checks
                to handle potentially malicious user queries.
              </li>
              <li>
                Built <strong>LLM-based evaluation pipelines</strong> using an <strong>LLM-as-a-Judge</strong> approach to
                measure retrieval, context, and answer relevance, improving evaluation scores by{' '}
                <strong>15%, 16%, and 20%</strong>, respectively.
              </li>
            </ul>
          </div>

          <div className="rs-entry">
            <div className="rs-row">
              <strong>Software Development Intern</strong>
              <span className="rs-date">Jan 2026 – May 2026</span>
            </div>
            <div className="rs-muted">Acowale, Bangalore</div>
            <ul className="rs-list">
              <li>
                Implemented <strong>Redis caching</strong> and asynchronous job queues, improving backend response times by{' '}
                <strong>20%</strong>, reducing repeated database operations, and moving background tasks out of API requests.
              </li>
              <li>
                Optimised performance across <strong>15+ user workflows</strong> using{' '}
                <strong>TanStack Query, TanStack Router, and Zustand</strong>, reducing perceived loading time by{' '}
                <strong>45%</strong>; contributed to <strong>17 PR reviews</strong>.
              </li>
            </ul>
          </div>

          <div className="rs-entry">
            <div className="rs-row">
              <strong>Full-Stack Development Intern</strong>
              <span className="rs-date">Jan 2025 – Jul 2025</span>
            </div>
            <div className="rs-muted">KT-20, Canada (Remote)</div>
            <ul className="rs-list">
              <li>
                Improved API response times by <strong>30%</strong> through database-query restructuring and implemented
                authentication using <strong>JWT and OAuth 2.0</strong> under the guidance of the project manager.
              </li>
            </ul>
          </div>
        </section>

        <section className="rs-section">
          <h2 className="rs-section-title">Projects</h2>

          <div className="rs-entry">
            <div className="rs-row">
              <strong>Quick AI | React, Express, Redis, PostgreSQL, Docker, Oracle Cloud, CI/CD, Socket.IO</strong>
              <span className="rs-proj-links">
                <a href="https://github.com/SOURAVi0001/Quick_AI" target="_blank" rel="noreferrer">GitHub</a>
                {' | '}
                <a href="https://quickai.store" target="_blank" rel="noreferrer">Live</a>
              </span>
            </div>
            <ul className="rs-list">
              <li>
                Built an AI-powered career platform using <strong>React 19</strong> and <strong>Express</strong>.
                Implemented CV parsing with <strong>pdf-parse</strong> and LLM-based resume generation, achieving{' '}
                <strong>1.15s average response time</strong> and improving keyword matching by <strong>38%</strong>.
              </li>
              <li>
                Implemented a <strong>BullMQ/Redis</strong> task queue with <strong>5 concurrent workers</strong> to process
                LLM requests asynchronously. Added <strong>Socket.IO</strong> streaming and fallback handling across Gemini,
                OpenRouter, and a mock provider to handle rate limits and provider failures.
              </li>
            </ul>
          </div>

          <div className="rs-entry">
            <div className="rs-row">
              <strong>Fizzi AI – RAG-Based Career Assistant | Python, FastAPI, FAISS, BGE, PostgreSQL, Docker</strong>
              <span className="rs-proj-links">
                <a href="https://github.com/SOURAVi0001/Quick_AI/tree/chatbot/chatbot-service" target="_blank" rel="noreferrer">GitHub</a>
              </span>
            </div>
            <ul className="rs-list">
              <li>
                Developed a <strong>FastAPI-based RAG service</strong> combining <strong>FAISS vector search</strong> with
                PostgreSQL queries across <strong>10+ tables</strong>. Used <strong>BGE-small-en embeddings</strong> and
                asyncpg connection pooling to achieve <strong>450ms P50 latency</strong> while reducing context tokens by{' '}
                <strong>58%</strong>.
              </li>
              <li>
                Added conversational query rewriting and an <strong>LLM-as-a-Judge</strong> evaluation step with grounding
                checks, a <strong>0.60 relevance threshold</strong>, and <strong>2 retries</strong>. Evaluated the pipeline
                against a <strong>67-test CI suite</strong> and reduced hallucinations by <strong>84%</strong>.
              </li>
            </ul>
          </div>
        </section>

        <section className="rs-section">
          <h2 className="rs-section-title">Achievements and Competitive Programming</h2>
          <ul className="rs-list">
            <li>
              Achieved <strong>LeetCode Knight status (peak rating: 1947)</strong>, solving{' '}
              <strong>1,000+ DSA problems</strong> and ranking among the <strong>top 5% globally</strong>. Secured{' '}
              <strong>Global Rank 222</strong> in <strong>CodeChef Starters 166 (Division 3)</strong>.
            </li>
          </ul>
        </section>
      </article>
    </div>
  )
}
