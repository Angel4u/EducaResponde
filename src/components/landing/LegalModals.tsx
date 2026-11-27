import { useState } from "react";
import { ShieldCheck, Scale, Cookie, X, Mail } from "lucide-react";

export type LegalDocType = "privacidad" | "terminos" | "cookies" | null;

interface LegalModalProps {
  activeDoc: LegalDocType;
  onClose: () => void;
}

const CONTACT_EMAIL =
  import.meta.env.VITE_CONTACT_EMAIL || "contacto@educaresponde.cl";

export function LegalModal({ activeDoc, onClose }: LegalModalProps) {
  if (!activeDoc) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* Cabecera del Modal Legal */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-900 px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            {activeDoc === "privacidad" && (
              <ShieldCheck className="h-5 w-5 text-yellow-400" />
            )}
            {activeDoc === "terminos" && (
              <Scale className="h-5 w-5 text-yellow-400" />
            )}
            {activeDoc === "cookies" && (
              <Cookie className="h-5 w-5 text-yellow-400" />
            )}
            <h2 className="text-base font-extrabold md:text-lg">
              {activeDoc === "privacidad" &&
                "Política de Privacidad y Protección de Datos (Ley N° 21.719)"}
              {activeDoc === "terminos" &&
                "Términos, Condiciones e Identificación del Proveedor (Ley N° 19.496)"}
              {activeDoc === "cookies" &&
                "Política de Cookies y Almacenamiento Técnico"}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg p-1.5 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
            aria-label="Cerrar ventana legal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Contenido desplazable */}
        <div className="overflow-y-auto p-6 text-sm leading-relaxed text-slate-700 space-y-5 md:p-8">
          {activeDoc === "privacidad" && (
            <>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">
                <strong>Cumplimiento Normativo en Chile:</strong> Esta Política de Privacidad se ajusta a la Ley N° 19.628 sobre Protección de la Vida Privada y a los estándares modernizados de la <strong>Ley N° 21.719 sobre Protección de Datos Personales</strong>.
              </div>

              <section>
                <h3 className="font-extrabold text-slate-900">
                  1. Responsable del Tratamiento de Datos
                </h3>
                <p className="mt-1">
                  El responsable del sitio web informativo es <strong>EducaResponde Chile</strong>, con domicilio de operaciones en Santiago de Chile y correo oficial de contacto y protección de datos:{" "}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="font-bold text-slate-900 underline"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>
              </section>

              <section>
                <h3 className="font-extrabold text-slate-900">
                  2. Datos Recopilados en este Sitio Web Informativo
                </h3>
                <p className="mt-1">
                  Este sitio web (landing page) es <strong>estrictamente informativo y B2B</strong>. No contiene formularios públicos de captura de datos, carritos de compra ni pasarelas de pago. Si usted decide contactarnos voluntariamente vía correo electrónico o WhatsApp institucional, únicamente trataremos los datos de contacto profesionales que nos proporcione (nombre, cargo, establecimiento educacional, correo y teléfono) con la exclusiva finalidad de responder su consulta institucional o elaborar una propuesta técnica.
                </p>
              </section>

              <section>
                <h3 className="font-extrabold text-slate-900">
                  3. Tratamiento de Datos en el Aula Virtual (Moodle) para Colegios Contratantes
                </h3>
                <p className="mt-1">
                  Cuando un establecimiento educacional, Sostenedor, Fundación, Corporación o SLEP/DAEM contrata formalmente nuestros servicios, EducaResponde actúa como encargado del tratamiento respecto de las cuentas de usuarios habilitadas en el Aula Virtual (directivos, docentes y estudiantes), utilizándolas exclusivamente para la ejecución pedagógica, seguimiento de avance, evaluaciones y emisión de certificaciones, bajo estrictas medidas de aislamiento por establecimiento y cifrado HTTPS/TLS.
                </p>
              </section>

              <section>
                <h3 className="font-extrabold text-slate-900">
                  4. Plazo de Conservación y Proveedores Tecnológicos
                </h3>
                <p className="mt-1">
                  Los datos de contacto comercial se conservan únicamente durante las gestiones precontractuales o la vigencia del convenio institucional, más los plazos legales exigidos por la normativa educacional o tributaria chilena. No vendemos, arrendamos ni cedemos datos personales a terceros. Nuestros proveedores de infraestructura en la nube operan bajo estándares internacionales de seguridad y acuerdos de confidencialidad.
                </p>
              </section>

              <section>
                <h3 className="font-extrabold text-slate-900">
                  5. Ejercicio de Derechos ARCOP (Acceso, Rectificación, Supresión, Oposición y Portabilidad)
                </h3>
                <p className="mt-1">
                  Cualquier titular puede solicitar en todo momento el acceso, corrección, actualización, bloqueo, eliminación o portabilidad de sus datos personales escribiendo gratuitamente a{" "}
                  <a
                    href={`mailto:${CONTACT_EMAIL}?subject=Solicitud%20Derechos%20Datos%20Personales%20(Ley%2021.719)`}
                    className="font-bold text-slate-900 underline"
                  >
                    {CONTACT_EMAIL}
                  </a>{" "}
                  indicando el asunto <em>“Ejercicio de Derechos de Datos Personales”</em>. Responderemos dentro de los plazos legales vigentes.
                </p>
              </section>
            </>
          )}

          {activeDoc === "terminos" && (
            <>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">
                <strong>Transparencia e Información (Ley N° 19.496):</strong> En cumplimiento de la normativa chilena sobre información al consumidor y contratación electrónica, se detallan las condiciones de este portal informativo y de contratación institucional B2B.
              </div>

              <section>
                <h3 className="font-extrabold text-slate-900">
                  1. Identificación del Prestador del Servicio
                </h3>
                <p className="mt-1">
                  <strong>EducaResponde Chile</strong> — Consultoría en Gestión Institucional Escolar, Capacitación Docente (CPA), Evaluaciones Externas e Innovación Pedagógica.
                  <br />• <strong>Correo oficial:</strong> {CONTACT_EMAIL}
                  <br />• <strong>Teléfono de atención:</strong> +56 2 2345 6789 (Lunes a Viernes, 08:30 a 18:30 hrs)
                  <br />• <strong>Ubicación:</strong> Santiago, Región Metropolitana, Chile.
                </p>
              </section>

              <section>
                <h3 className="font-extrabold text-slate-900">
                  2. Carácter Informativo del Sitio y Modalidad de Contratación Exclusiva B2B
                </h3>
                <p className="mt-1">
                  Este sitio web tiene carácter exclusivamente informativo y está dirigido a <strong>personas jurídicas e instituciones educacionales</strong> (Colegios, Sostenedores, Fundaciones Educacionales, Corporaciones, DAEM y SLEP).{" "}
                  <strong>No se realizan ventas individuales al consumidor final ni cobros en línea a través de esta página web.</strong>
                </p>
                <p className="mt-2">
                  Toda contratación de servicios, plataformas, capacitaciones o laboratorios se formaliza de manera directa mediante una <strong>Propuesta Técnica y Económica detallada</strong> (que especifica alcance, plazos de habilitación, disponibilidad, valores totales e impuestos aplicables), aprobada vía Contrato de Prestación de Servicios u Orden de Compra institucional.
                </p>
              </section>

              <section>
                <h3 className="font-extrabold text-slate-900">
                  3. Garantías del Servicio, Retracto y Cumplimiento Tributario (SII)
                </h3>
                <p className="mt-1">
                  Las condiciones de nivel de servicio (SLA), garantías técnicas, soporte pedagógico y causales de modificación o término anticipado quedan expresamente reguladas en cada convenio u Orden de Compra suscrita con el establecimiento educacional. Al no existir contratación electrónica a distancia de consumo individual en este sitio web, el régimen de retracto se rige por lo pactado expresamente en cada contrato institucional B2B conforme a la legislación chilena vigente.
                </p>
                <p className="mt-2">
                  Por cada servicio contratado, EducaResponde emite la correspondiente <strong>Factura Electrónica válida ante el Servicio de Impuestos Internos (SII)</strong> de Chile.
                </p>
              </section>

              <section>
                <h3 className="font-extrabold text-slate-900">
                  4. Propiedad Intelectual y Seguridad Digital
                </h3>
                <p className="mt-1">
                  Todos los contenidos, metodologías, modelos base de gestión UTP, material audiovisual, guías y software asociados a EducaResponde están protegidos por las leyes de propiedad intelectual. El sitio opera bajo protocolo seguro cifrado <strong>HTTPS (SSL/TLS)</strong>.
                </p>
              </section>
            </>
          )}

          {activeDoc === "cookies" && (
            <>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">
                <strong>Consentimiento Transparente (Ley N° 21.719):</strong> No utilizamos casillas premarcadas ni cookies de rastreo publicitario invasivo.
              </div>

              <section>
                <h3 className="font-extrabold text-slate-900">
                  1. ¿Qué tecnologías de almacenamiento utiliza esta página?
                </h3>
                <p className="mt-1">
                  Nuestra página informativa está diseñada bajo el principio de <strong>minimización de datos</strong>:
                </p>
                <ul className="mt-2 list-disc pl-5 space-y-1.5">
                  <li>
                    <strong>Almacenamiento Técnico Esencial (Activo por necesidad técnica):</strong> Guarda únicamente su preferencia de cierre del aviso informativo de cookies en su propio navegador (<code>localStorage</code>) para no volver a mostrarle el banner en cada visita. No envía información personal a servidores externos.
                  </li>
                  <li>
                    <strong>Cookies del Aula Virtual Moodle (Solo usuarios registrados):</strong> Únicamente cuando un docente, directivo o estudiante inicia sesión en el subdominio del Aula Virtual Moodle, dicha plataforma utiliza una cookie técnica de sesión (<code>MoodleSession</code>) estrictamente indispensable para mantener su sesión segura mientras estudia.
                  </li>
                  <li>
                    <strong>Cookies Publicitarias o de Seguimiento Comercial:</strong> <strong>Desactivadas (0 cookies de terceros).</strong> No instalamos píxeles de remarketing ni vendemos perfiles de navegación.
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="font-extrabold text-slate-900">
                  2. ¿Cómo gestionar o eliminar cookies en su navegador?
                </h3>
                <p className="mt-1">
                  Usted puede borrar o bloquear en cualquier momento el almacenamiento local y las cookies desde la configuración de privacidad de su navegador (Chrome, Edge, Safari o Firefox) sin afectar el acceso informativo a nuestra página principal.
                </p>
              </section>
            </>
          )}
        </div>

        {/* Pie del Modal */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-slate-900"
          >
            <Mail className="h-4 w-4 text-yellow-600" />
            <span>Consultas legales o privacidad: {CONTACT_EMAIL}</span>
          </a>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-slate-800"
          >
            Cerrar documento
          </button>
        </div>
      </div>
    </div>
  );
}

interface CookieBannerProps {
  onOpenLegal: (doc: LegalDocType) => void;
}

const COOKIE_STORAGE_KEY = "educaresponde_cookie_notice_v1";

export function CookieConsentBanner({ onOpenLegal }: CookieBannerProps) {
  const [visible, setVisible] = useState<boolean>(() => {
    try {
      return !localStorage.getItem(COOKIE_STORAGE_KEY);
    } catch {
      return true;
    }
  });

  if (!visible) return null;

  const handleAcceptEssential = () => {
    try {
      localStorage.setItem(COOKIE_STORAGE_KEY, "essential_only");
    } catch {
      // Ignorar si el navegador bloquea localStorage
    }
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label="Aviso de privacidad y cookies"
      className="fixed bottom-4 left-4 right-24 z-40 mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white/98 p-4 shadow-2xl backdrop-blur-md md:p-5"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-slate-900 text-yellow-400">
            <Cookie className="h-5 w-5" />
          </span>
          <div className="text-xs leading-relaxed text-slate-600">
            <p className="font-extrabold text-slate-900">
              Transparencia y Privacidad (Ley N° 21.719)
            </p>
            <p className="mt-0.5">
              Este sitio informativo B2B utiliza únicamente almacenamiento técnico esencial para su funcionamiento y no emplea cookies publicitarias invasivas ni formularios ocultos. Revisa nuestra{" "}
              <button
                type="button"
                onClick={() => onOpenLegal("privacidad")}
                className="cursor-pointer font-bold text-slate-900 underline hover:text-yellow-700"
              >
                Política de Privacidad
              </button>{" "}
              y{" "}
              <button
                type="button"
                onClick={() => onOpenLegal("cookies")}
                className="cursor-pointer font-bold text-slate-900 underline hover:text-yellow-700"
              >
                Política de Cookies
              </button>
              .
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={handleAcceptEssential}
            className="cursor-pointer whitespace-nowrap rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-slate-800"
          >
            Entendido (Solo esenciales)
          </button>
        </div>
      </div>
    </div>
  );
}
