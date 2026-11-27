import { GraduationCap, ExternalLink, LogIn, ShieldCheck } from "lucide-react";
import type { LegalDocType } from "./LegalModals";

export interface FooterProps {
  onOpenLegal?: (doc: LegalDocType) => void;
}

const MOODLE_URL =
  import.meta.env.VITE_MOODLE_URL || "https://aula.educaresponde.cl/login/index.php";
const CONTACT_EMAIL =
  import.meta.env.VITE_CONTACT_EMAIL || "contacto@educaresponde.cl";

export function Footer({ onOpenLegal = () => {} }: FooterProps) {
  return (
    <footer className="border-t border-slate-800 bg-slate-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Columna 1: Identificación del Proveedor */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-yellow-500 text-slate-900 font-bold shadow-sm">
                <GraduationCap className="h-6 w-6" />
              </span>
              <div>
                <span className="text-xl font-black tracking-tight text-white">
                  Educa<span className="font-normal text-slate-300">Responde</span>
                </span>
                <p className="text-[10px] font-bold uppercase tracking-widest text-yellow-400">
                  Gestión Escolar · Servicios B2B
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Diseño estratégico de planes anuales, Comunidades Profesionales de Aprendizaje (Moodle), sistema de evaluaciones externas (DIA/SIMCE), gestión normativa e innovación pedagógica para establecimientos educacionales en Chile.
            </p>
          </div>

          {/* Columna 2: Los 4 Focos */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-yellow-400">
              4 Focos Principales
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <a href="#servicios" className="transition-colors hover:text-yellow-400">
                  Foco 1: Liderazgo, CPA y Modelo UTP
                </a>
              </li>
              <li>
                <a href="#servicios" className="transition-colors hover:text-yellow-400">
                  Foco 2: Evaluaciones Externas (DIA / SIMCE)
                </a>
              </li>
              <li>
                <a href="#servicios" className="transition-colors hover:text-yellow-400">
                  Foco 3: Gestión Normativa (Decreto 67 / RICE)
                </a>
              </li>
              <li>
                <a href="#servicios" className="transition-colors hover:text-yellow-400">
                  Foco 4: Innovación STEM, ABP y Robótica
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 3: Módulos y Plataforma */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-yellow-400">
              Módulos &amp; Plataforma
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              <li>
                <a href="#complementarios" className="transition-colors hover:text-yellow-400">
                  Aprendizaje Socioemocional y Juego
                </a>
              </li>
              <li>
                <a href="#complementarios" className="transition-colors hover:text-yellow-400">
                  Ludotecas, Bibliorecreos y Plan Lector
                </a>
              </li>
              <li>
                <a href="#complementarios" className="transition-colors hover:text-yellow-400">
                  Laboratorios (Teatro, Música, Periodismo, STEM)
                </a>
              </li>
            </ul>
            <a
              href={MOODLE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:border-yellow-400 hover:text-yellow-400"
            >
              <LogIn className="h-4 w-4 text-yellow-400" />
              <span>Ingresar al Aula Virtual Moodle</span>
              <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
            </a>
          </div>

          {/* Columna 4: Contacto y Cumplimiento Legal Chileno */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-yellow-400">
              Contacto &amp; Marco Legal
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              <li>+56 2 2345 6789 (Lun–Vie 08:30–18:30)</li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="transition-colors hover:text-yellow-400"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>Santiago, Chile · Facturación Electrónica SII</li>
            </ul>

            <div className="mt-4 space-y-1.5 border-t border-slate-800 pt-4 text-xs text-slate-400">
              <button
                type="button"
                onClick={() => onOpenLegal("privacidad")}
                className="block cursor-pointer text-left transition-colors hover:text-yellow-400"
              >
                • Política de Privacidad y Datos (Ley N° 21.719)
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal("terminos")}
                className="block cursor-pointer text-left transition-colors hover:text-yellow-400"
              >
                • Términos y Condiciones B2B (Ley N° 19.496)
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal("cookies")}
                className="block cursor-pointer text-left transition-colors hover:text-yellow-400"
              >
                • Política de Cookies y Seguridad HTTPS
              </button>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=Ejercicio%20Derechos%20Datos%20Personales%20(Ley%2021.719)`}
                className="block transition-colors hover:text-yellow-400"
              >
                • Canal Derechos Titulares (ARCOP)
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} EducaResponde Chile. Portal informativo de servicios B2B para instituciones educacionales.
          </p>
          <p className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-yellow-400" />
            <span>Sitio protegido con HTTPS · Cumplimiento Ley 19.496 &amp; Ley 21.719</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
