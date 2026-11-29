import { IconType } from 'react-icons';
import {
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiNodedotjs,
  SiMongodb,
  SiPostgresql,
  SiGit,
  SiFigma,
  SiJira,
  SiVite,
  SiDjango,
  SiFirebase,
  SiMysql,
  SiFastify,
  SiFastapi,
  SiPython,
  SiGooglecloud,
  SiGooglegemini,
  SiPwa,
  SiSupabase,
  SiGoogle,
  SiAstro,
  SiNetlify,
  SiVercel,
  SiMetro,
  SiSqlite,
} from 'react-icons/si';
import { FaJava, FaHtml5, FaCss3Alt, FaJsSquare } from 'react-icons/fa';
import { Braces, Kanban, Sparkles, TrendingUp } from 'lucide-react';
import { ClaudeCodeIcon, DockerIcon, LiferayIcon, claudeCodeColor, dockerColor } from './brandIcons';

export interface TechIconMap {
  [key: string]: {
    icon: IconType;
    color: string;
  };
}

export const techIcons: TechIconMap = {
  // Frontend
  'React': { icon: SiReact, color: '#61DAFB' },
  'Next.js': { icon: SiNextdotjs, color: 'currentColor' },
  'Next': { icon: SiNextdotjs, color: 'currentColor' },
  'Tailwind CSS': { icon: SiTailwindcss, color: '#06B6D4' },
  'TypeScript': { icon: SiTypescript, color: '#3178C6' },
  'HTML': { icon: FaHtml5, color: '#E34F26' },
  'HTML5': { icon: FaHtml5, color: '#E34F26' },
  'CSS': { icon: FaCss3Alt, color: '#1572B6' },
  'CSS3': { icon: FaCss3Alt, color: '#1572B6' },
  'JavaScript': { icon: FaJsSquare, color: '#F7DF1E' },
  'Liferay': { icon: LiferayIcon, color: '#0B63CE' },
  'FreeMarker': { icon: Braces, color: '#326CAC' },

  // Backend
  'Node.js': { icon: SiNodedotjs, color: '#339933' },
  'Java': { icon: FaJava, color: '#007396' },
  'Django': { icon: SiDjango, color: '#092E20' },
  'Fastify': { icon: SiFastify, color: 'currentColor' },
  'FastAPI': { icon: SiFastapi, color: '#009688' },
  'Python': { icon: SiPython, color: '#3776AB' },

  // Database
  'MongoDB': { icon: SiMongodb, color: '#47A248' },
  'PostgreSQL': { icon: SiPostgresql, color: '#4169E1' },
  'Postgres': { icon: SiPostgresql, color: '#4169E1' },
  'Firebase': { icon: SiFirebase, color: '#ff3e28ff' },
  'MySQL': { icon: SiMysql, color: '#4479A1' },
  'SQLite': { icon: SiSqlite, color: '#0F80CC' },

  // Cloud / AI / ML
  'Google Cloud Run': { icon: SiGooglecloud, color: '#4285F4' },
  'Gemini API': { icon: SiGooglegemini, color: '#8E75B2' },
  'LightGBM': { icon: TrendingUp, color: '#00A99D' },
  'PWA': { icon: SiPwa, color: '#5A0FC8' },
  'Supabase': { icon: SiSupabase, color: '#3ECF8E' },
  'Google OAuth': { icon: SiGoogle, color: '#4285F4' },
  'Astro': { icon: SiAstro, color: '#BC52EE' },
  'Vercel': { icon: SiVercel, color: 'currentColor' },
  'Open API Metro Bilbao': { icon: SiMetro, color: '#E4472B' },
  'Netlify': { icon: SiNetlify, color: '#00C7B7' },

  // Tools
  'Docker': { icon: DockerIcon, color: dockerColor },
  'Git': { icon: SiGit, color: '#F05032' },
  'Figma': { icon: SiFigma, color: '#F24E1E' },
  'Scrum': { icon: SiJira, color: '#0052CC' },
  'Kanban': { icon: Kanban, color: '#0EA5E9' },
  'Claude Code': { icon: ClaudeCodeIcon, color: claudeCodeColor },
  'Gemini CLI': { icon: SiGooglegemini, color: '#8E75B2' },
  'IA Generativa': { icon: Sparkles, color: '#8B5CF6' },
  'IA generativa': { icon: Sparkles, color: '#8B5CF6' },
  'Vite': { icon: SiVite, color: '#646CFF' },
};

// Quita sufijos entre paréntesis (ej. "PostgreSQL (Neon)" -> "PostgreSQL") para
// resolver el icono base cuando el nombre completo no tiene entrada propia.
export const getIconForTech = (techName: string) => {
  if (techIcons[techName]) return techIcons[techName];
  const baseName = techName.replace(/\s*\(.*\)$/, '').trim();
  return techIcons[baseName] || null;
};
