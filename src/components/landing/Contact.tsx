import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  ShieldCheck,
  FileCheck2,
  Building2,
  Clock,
  ExternalLink,
} from "lucide-react";

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || "56912345678";
const CONTACT_EMAIL =
  import.meta.env.VITE_CONTACT_EMAIL || "contacto@educaresponde.cl";

const WHATSAPP_PREFILLED_TEXT =
  "Hola equipo EducaResponde, les escribo desde nuestro establecimiento educacional para solicitar información sobre un convenio institucional anual.";

const EMAIL_SUBJECT =
  "Solicitud de Reunión Institucional / Propuesta B2B - EducaResponde";

export function Contact() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    WHATSAPP_PREFILLED_TEXT
  )}`;
  const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    EMAIL_SUBJECT
  )}`;

  return (
    <section id="contacto" className="bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-8 lg:grid-cols-[1fr_1.15fr] lg:items-center">
        {/* Columna Izquierda: Información del Proveedor y Cobertura */}
        <div>
          <span className="inline-block rounded-full bg-yellow-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-slate-900">
            Contratación Exclusiva B2B Institucional
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
            Implementemos EducaResponde en su comunidad educativa
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Trabajamos directamente con <strong className="font-semibold text-slate-900">Sostenedores, Directores, Jefes UTP, Fundaciones, Corporaciones, DAEM y SLEP</strong> mediante convenios anuales a medida de su Plan de Mejoramiento Educativo (PME).
          </p>

          <div className="mt-8 space-y-4">
            <a
              href="tel:+56223456789"
              className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition-all hover:border-slate-300 hover:bg-white hover:shadow-md"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-slate-900 text-yellow-400">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Mesa de Atención a Establecimientos
                </div>
                <div className="mt-0.5 text-base font-bold text-slate-900">
                  +56 2 2345 6789
                </div>
                <div className="text-xs text-slate-600">
                  Lunes a Viernes · 08:30 a 18:30 hrs
                </div>
              </div>
            </a>

            <a
              href={mailtoUrl}
              className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition-all hover:border-slate-300 hover:bg-white hover:shadow-md"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-slate-900 text-yellow-400">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Correo Institucional &amp; Convenios
                </div>
                <div className="mt-0.5 text-base font-bold text-slate-900">
                  {CONTACT_EMAIL}
                </div>
                <div className="text-xs text-slate-600">
                  Recepción de consultas directivas, propuestas técnicas y Órdenes de Compra
                </div>
              </div>
            </a>

            <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-slate-900 text-yellow-400">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Operación y Cobertura Nacional
                </div>
                <div className="mt-0.5 text-base font-bold text-slate-900">
                  Santiago &amp; Establecimientos en todo Chile
                </div>
                <div className="text-xs text-slate-600">
                  Acompañamiento presencial de especialistas, ensayos físicos SIMCE y Aula Moodle 24/7
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Columna Derecha: Canales Oficiales Directos (Sin Formularios Públicos) */}
        <div className="rounded-2xl border border-slate-200 bg-slate-900 p-7 text-white shadow-xl md:p-10">
          <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-5">
            <span className="inline-flex items-center gap-2 rounded-md bg-yellow-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-yellow-400">
              <ShieldCheck className="h-4 w-4" />
              Canales Directos y Seguros
            </span>
            <span className="text-xs font-semibold text-slate-400">
              Sin intermediarios
            </span>
          </div>

          <h3 className="mt-6 text-2xl font-extrabold leading-snug text-white md:text-3xl">
            Agende una reunión diagnóstica o solicite nuestro Brochure Institucional
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            No realizamos ventas individuales automatizadas en línea: cada colegio recibe una propuesta técnica y económica diseñada específicamente para su matrícula, equipo docente y PME.
          </p>

          {/* 3 Pasos del proceso de contratación B2B */}
          <div className="mt-6 space-y-3 rounded-xl border border-slate-800 bg-slate-800/60 p-5 text-xs text-slate-200">
            <div className="flex items-start gap-3">
              <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-yellow-400" />
              <span>
                <strong className="text-white">1. Reunión con Dirección / UTP:</strong>{" "}
                Levantamos los focos prioritarios del establecimiento sin costo.
              </span>
            </div>
            <div className="flex items-start gap-3">
              <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-yellow-400" />
              <span>
                <strong className="text-white">
                  2. Propuesta Formal y Facturación SII:
                </strong>{" "}
                Detalle transparente de alcances, plazos, condiciones, convenio u Orden de Compra y Factura Electrónica SII.
              </span>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-yellow-400" />
              <span>
                <strong className="text-white">
                  3. Activación Aislada en Plataforma:
                </strong>{" "}
                Habilitación masiva de cuentas para directivos, profesores y estudiantes de su colegio.
              </span>
            </div>
          </div>

          {/* Botones de Contacto Directo */}
          <div className="mt-7 flex flex-col gap-3.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-6 py-4 text-base font-extrabold text-white shadow-md transition-all hover:-translate-y-0.5 hover:brightness-95"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Hablar con Coordinación Comercial por WhatsApp</span>
              <ExternalLink className="h-4 w-4 opacity-80" />
            </a>

            <a
              href={mailtoUrl}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-yellow-500 px-6 py-4 text-base font-extrabold text-slate-900 shadow-md transition-all hover:-translate-y-0.5 hover:bg-yellow-400"
            >
              <Mail className="h-5 w-5" />
              <span>Escribir a {CONTACT_EMAIL}</span>
            </a>
          </div>

          <p className="mt-5 flex items-center justify-center gap-1.5 text-center text-xs text-slate-400">
            <Clock className="h-3.5 w-3.5 text-yellow-400" />
            <span>
              Respuesta ejecutiva en menos de 24h hábiles · Privacidad protegida (Ley N° 21.719)
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
