import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { site } from "@/data/site";
import ContactForm from "./ContactForm";
import { Container, SectionHead } from "./ui";

export default function Contact() {
  const items = [
    { icon: MessageCircle, label: "WhatsApp", value: "Écrivez-moi directement", href: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Bonjour Pascal, j'aimerais parler de mon projet.")}` },
    { icon: Phone, label: "Téléphone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: "Localisation", value: site.location },
    { icon: Clock, label: "Horaires", value: site.hours },
  ];

  return (
    <section id="contact" className="py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <SectionHead
            title="Parlons de votre projet"
            intro="Décrivez-moi votre besoin en quelques lignes. Vous recevez une réponse humaine, un devis clair et aucune pression."
          />
          <ul className="mt-9 space-y-5">
            {items.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-soft text-brand">
                  <Icon size={20} aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-medium text-muted">{label}</p>
                  {href ? (
                    <a href={href} className="font-semibold underline-offset-4 hover:underline" {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                      {value}
                    </a>
                  ) : (
                    <p className="font-semibold">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm />
      </Container>
    </section>
  );
}
