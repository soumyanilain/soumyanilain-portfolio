/**
 * chat/api.js — Response strategies for the chat widget
 *
 * Exports a single async getResponse({ messages, mode }) function that dispatches
 * to one of three backends based on CHAT_CONFIG.mode:
 *
 *   • 'proxy'    — POST to the Netlify Function (used on the live site); falls
 *                  back to the local answers if it fails
 *   • 'direct'   — Call Anthropic directly from the browser (dev only)
 *   • 'fallback' — Local rule-based responses (no API calls)
 */

import { CHAT_CONFIG } from './config.js';
import { KNOWLEDGE } from './knowledge.js';
import { localFit } from './fitLocal.js';

// ----- Local rule-based fallback ------------------------------------------
function localFallback(question) {
  const q = question.toLowerCase();
  if (/intern|co-?op|new grad|2027|looking for|opportunit|seeking|open to|available/.test(q)) {
    return "He's seeking **2027 New Grad** full-time roles (starting after his May 2027 graduation) and **Spring 2027 Co-op** roles in software engineering, embedded systems, data, cloud, and analytics. He's based in Charlotte, NC and open to relocating anywhere in the US. Reach out at soumyanilain@gmail.com to discuss opportunities.";
  }
  if (/pwc|experience|work|job/.test(q)) {
    return "Soumyanil worked at **PwC Acceleration Centers** for three years (Aug 2022 – Aug 2025) as a Software Development Engineer. He built enterprise full-stack features in Java, Spring Boot, and React, integrated with AWS and Azure, and contributed to data pipelines processing millions of records. He started as an intern in summer 2022 and converted to a return offer. Since September 2026 he's also been a Graduate Teaching Assistant at UNC Charlotte for ITIS 3300: Software Requirements, Analysis & Testing.";
  }
  if (/\b(ai|genai|llms?|langchain|graphrag|generative)\b|rag skills?|ai skills?|knowledge graph/.test(q)) {
    return "On the **generative AI** side he builds RAG apps end to end: hybrid BM25 + vector search over ChromaDB with embeddings, cross-encoder reranking, Groq and OpenAI LLMs, prompt engineering, and evaluation with Hit@k, MRR and LLM-judged correctness. He also works with LangChain and built the knowledge-graph part of a GraphRAG project sponsored by Honeywell. You can try his RAG app **Sourcebook** at https://notebooklm-clone-wbot2pofva-uc.a.run.app, and **Resume Matcher** uses an LLM to turn a resume PDF into a job profile.";
  }
  if (/embedded|rtos|ember|cortex|firmware|simulator|\barm\b/.test(q)) {
    return "He has two embedded projects. **Ember RTOS** is a preemptive real-time kernel for ARM Cortex-M3 in C and assembly, and its demo recreates the Mars Pathfinder priority inversion bug: https://soumyanilain.github.io/ember-rtos/. **Cortex-M3 Simulator** is a C++17 processor simulator that runs real ARM firmware in the browser with a debugger: https://soumyanilain.github.io/cortex-m3-sim/. Both are tested in emulation against QEMU.";
  }
  if (/resume matcher|matcher|spark|linkedin|job match/.test(q)) {
    return "**Resume Matcher** is a team project from his ITCS 6190 cloud computing course. You upload a resume as a PDF and it ranks the best-fitting LinkedIn jobs out of 111,199 real postings with Apache Spark. Spark MLlib models predict the job category and experience level and fill in missing salaries, and Spark Structured Streaming replays new postings and raises an alert when one fits. It runs on Azure Container Apps: https://resume-matcher.graydune-a427ccde.eastus.azurecontainerapps.io (it sleeps when idle, so the first visit can take a minute or two).";
  }
  if (/notebooklm|notebook|sourcebook|\brag\b|retrieval|cloud run/.test(q)) {
    return "**Sourcebook** is his NotebookLM-style RAG app. You add PDFs, slide decks, text files or web pages to a notebook, ask questions and get answers cited down to the page or slide, and generate reports, quizzes and flashcards. It uses hybrid BM25 + vector retrieval (picked after benchmarking four retrieval strategies) and deploys to Google Cloud Run through a GitHub Actions CI/CD pipeline. Try it at https://notebooklm-clone-wbot2pofva-uc.a.run.app (the first load can take ~20 seconds while it wakes up).";
  }
  if (/motionlcm|motion/.test(q)) {
    return "**MotionLCM** is a real-time text-to-motion generation app he built based on the ECCV 2024 paper on latent consistency distillation. It's deployed publicly on Hugging Face Spaces with a Gradio interface, custom example prompts, an architecture diagram, and benchmarking against the base diffusion model. Try it at huggingface.co/spaces/soumyanilain/MotionLCM";
  }
  if (/matchtara|hiring|ta\/ra|platform/.test(q)) {
    return "**MatchTARA** is a full-stack TA/RA hiring platform for university departments. It has a job board, position creation for faculty, student application submission, and authentication. Stack: React + Node.js/Express + PostgreSQL + Prisma in a monorepo. Repo at github.com/soumyanilain/MatchTARA";
  }
  if (/teach|\bta\b|assistant|itis|3300/.test(q)) {
    return "Since September 2026 he's been a **Graduate Teaching Assistant** in UNC Charlotte's Department of Computer Science, supporting ITIS 3300: Software Requirements, Analysis & Testing under Dr. Frazier Smith.";
  }
  if (/tech|stack|skill|language|framework/.test(q)) {
    return "His core stack:\n\n**Languages:** Java, JavaScript/TypeScript, Python, C, C++, SQL\n**Frameworks:** Spring Boot, React, Angular, Node.js/Express, FastAPI, Streamlit, Gradio\n**Generative AI & RAG:** RAG, GraphRAG, LangChain, ChromaDB, embeddings, hybrid search and reranking, Groq, OpenAI API, prompt engineering, RAG evaluation\n**Machine Learning:** PyTorch, scikit-learn, Spark MLlib, Hugging Face, NLP\n**Cloud & DevOps:** AWS, Azure, Google Cloud, Docker, Kubernetes, GitHub Actions\n**Data & Visualization:** PostgreSQL, MongoDB, Apache Spark, Kafka, D3.js, Tableau\n**Embedded:** ARM Cortex-M3, ARM assembly, RTOS design, MPU, UART drivers, GDB, QEMU";
  }
  if (/education|study|university|college|gpa|degree|school/.test(q)) {
    return "He's pursuing an **MS in Computer Science at UNC Charlotte**, graduating May 2027. His undergrad was a B.Tech in Electronics and Communication Engineering from SRM Institute of Science and Technology (2018–2022). He also holds AWS Cloud Practitioner and Azure Fundamentals certifications.";
  }
  if (/contact|email|phone|reach/.test(q)) {
    return "Reach Soumyanil at **soumyanilain@gmail.com** or +1 (980) 406-2716. He's also on LinkedIn (linkedin.com/in/soumyanilain) and GitHub (github.com/soumyanilain).";
  }
  if (/project|portfolio|build/.test(q)) {
    return "His featured projects are:\n\n1. **Resume Matcher** — resume-to-job matching over 111k LinkedIn postings (PySpark, MLlib, Streaming, Azure)\n2. **Sourcebook** — NotebookLM-style RAG app with cited answers (Python, ChromaDB, Cloud Run)\n3. **MotionLCM** — real-time text-to-motion (PyTorch, Gradio, deployed on HF Spaces)\n4. **MatchTARA** — TA/RA hiring platform (React, Node, Postgres, Prisma)\n5. **Netflix Viewing Behavior** — Observable Framework EDA dashboard\n6. **Tableau Portfolio** — public dashboards for business analytics\n7. **Ember RTOS** — real-time kernel for ARM Cortex-M3 (C, ARM assembly)\n8. **Cortex-M3 Simulator** — ARM processor simulator in the browser (C++17, WebAssembly)\n\nScroll up to the Selected Work section for details and links.";
  }
  if (/^(hi|hello|hey)/.test(q)) {
    return "Hi there! Ask me anything about Soumyanil's experience, projects, tech stack, or what he's looking for next.";
  }
  return "I have info on Soumyanil's experience at PwC, his projects (Resume Matcher, Sourcebook, MotionLCM, MatchTARA, Netflix Viewing Behavior, Tableau Portfolio, Ember RTOS, Cortex-M3 Simulator), tech stack, education at UNC Charlotte, his Graduate Teaching Assistant role, and his 2027 New Grad and Spring 2027 Co-op search. What would you like to know? You can also email him directly at soumyanilain@gmail.com.";
}

// ----- Direct call to Anthropic API (browser → API) -----------------------
async function callDirect(messages) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': CHAT_CONFIG.claudeApiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true'
    },
    body: JSON.stringify({
      model: CHAT_CONFIG.model,
      max_tokens: CHAT_CONFIG.maxTokens,
      system: KNOWLEDGE,
      messages: messages
    })
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Anthropic API error ${res.status}: ${err.slice(0, 200)}`);
  }

  const data = await res.json();
  return data.content
    .filter(b => b.type === 'text')
    .map(b => b.text)
    .join('\n');
}

// ----- Backend proxy call (browser → Netlify Function → Groq) -------------
async function callProxy(messages, mode) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), CHAT_CONFIG.proxyTimeoutMs || 20000);
  try {
    const res = await fetch(CHAT_CONFIG.proxyEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(mode ? { messages, mode } : { messages }),
      signal: controller.signal
    });
    if (!res.ok) {
      const err = await res.text();
      throw new Error(`Proxy error ${res.status}: ${err.slice(0, 200)}`);
    }
    const data = await res.json();
    if (!data.reply) throw new Error('Proxy returned an empty reply');
    return data.reply;
  } finally {
    clearTimeout(timer);
  }
}

// ----- Public dispatcher --------------------------------------------------
// mode 'fit' means the last user message is a job description to compare him with
export async function getResponse({ messages, mode }) {
  const lastUser = [...messages].reverse().find(m => m.role === 'user');
  const userText = lastUser ? lastUser.content : '';
  const answerLocally = mode === 'fit' ? localFit : localFallback;

  switch (CHAT_CONFIG.mode) {
    case 'direct':
      if (!CHAT_CONFIG.claudeApiKey) {
        console.warn('[chat] direct mode but no API key — using fallback');
        await new Promise(r => setTimeout(r, 600));
        return answerLocally(userText);
      }
      return callDirect(messages);

    case 'proxy':
      try {
        return await callProxy(messages, mode);
      } catch (err) {
        // No key yet, Groq down, or the site opened without Netlify: keep answering
        console.warn('[chat] AI proxy unavailable, using keyword answers:', err.message);
        return answerLocally(userText);
      }

    case 'fallback':
    default:
      // Add a small artificial delay so the typing indicator feels real
      await new Promise(r => setTimeout(r, 600 + Math.random() * 600));
      return answerLocally(userText);
  }
}
