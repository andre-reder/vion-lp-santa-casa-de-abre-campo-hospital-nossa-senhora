import { HeartPulse, Phone, MessageCircle, Globe, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-[#16291f] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#a87e4a] text-[#f6f1e7]">
                <HeartPulse className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-display text-[1.05rem] font-semibold text-[#f6f1e7]">
                  Santa Casa de Abre Campo
                </span>
                <span className="text-[0.62rem] font-medium uppercase tracking-[0.22em] text-[#c39a64]">
                  Hospital N. S. da Conceição
                </span>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-[0.86rem] leading-relaxed text-[#e6e0d2]/65">
              Uma instituição de saúde enraizada na tradição de misericórdia,
              dedicada a cuidar de quem precisa — com atenção, respeito e
              medicina humana.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-[0.72rem] uppercase tracking-[0.2em] text-[#c39a64]">
              Navegação
            </p>
            <ul className="mt-4 space-y-2.5">
              {[
                ["#manifesto", "Missão"],
                ["#especialidades", "Especialidades"],
                ["#atendimento", "Atendimento"],
                ["#experiencia", "Experiência"],
                ["#contato", "Contato"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-[0.86rem] text-[#e6e0d2]/70 transition-colors hover:text-[#c39a64]"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[0.72rem] uppercase tracking-[0.2em] text-[#c39a64]">
              Contato
            </p>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href="tel:+553138722068"
                  className="flex items-center gap-2.5 text-[0.86rem] text-[#e6e0d2]/80 transition-colors hover:text-[#c39a64]"
                >
                  <Phone className="h-4 w-4 text-[#a87e4a]" />
                  (31) 3872-2068
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/553138722068"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-[0.86rem] text-[#e6e0d2]/80 transition-colors hover:text-[#c39a64]"
                >
                  <MessageCircle className="h-4 w-4 text-[#a87e4a]" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/170602783540821"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-[0.86rem] text-[#e6e0d2]/80 transition-colors hover:text-[#c39a64]"
                >
                  <Globe className="h-4 w-4 text-[#a87e4a]" />
                  Facebook
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-[0.86rem] text-[#e6e0d2]/80">
                <MapPin className="h-4 w-4 text-[#a87e4a]" />
                Abre Campo — MG
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p className="text-[0.74rem] text-[#e6e0d2]/50">
              © {new Date().getFullYear()} Santa Casa de Abre Campo · Hospital
              Nossa Senhora da Conceição
            </p>
            <p className="text-[0.72rem] text-[#e6e0d2]/40">
              Proposta conceitual · conteúdo ilustrativo
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
