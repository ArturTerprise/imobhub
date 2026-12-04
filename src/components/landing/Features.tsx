import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Globe,
  LayoutDashboard,
  FileText,
  Sparkles,
} from "lucide-react";

const mainFeatures = [
  {
    icon: Globe,
    title: "Site Imobiliário",
    subtitle: "Vitrine Digital",
    description:
      "Rápido, bonito e alimentado pelo estoque do CRM. É onde o seu cliente chega.",
    color: "from-blue-500/20 to-cyan-500/20",
    aiPowered: false,
  },
  {
    icon: LayoutDashboard,
    title: "Portal de Vendas",
    subtitle: "Secretaria Completa",
    description:
      "Propostas, reservas, espelho de vendas, contratos e assinatura digital num só lugar.",
    color: "from-accent/20 to-orange-400/20",
    aiPowered: false,
  },
  {
    icon: FileText,
    title: "CRM Inteligente",
    subtitle: "Gestão de Leads",
    description:
      "Cada negócio do primeiro contato à venda, com resumo e imóveis compatíveis sugeridos pela IA.",
    color: "from-emerald-500/20 to-green-500/20",
    aiPowered: true,
  },
];

const additionalFeatures = [
  {
    title: "Conversas",
    description: "O WhatsApp da imobiliária dentro do CRM, com setores, transferência e histórico do lead.",
  },
  {
    title: "Fila de distribuição",
    description: "Leads entregues no WhatsApp dos corretores, com filtros e prazo de primeiro atendimento.",
  },
  {
    title: "Certidões automáticas",
    description: "Todas as certidões da pessoa num clique, com análise por IA.",
  },
  {
    title: "PDF e materiais",
    description: "Apresentação do imóvel com fotos e dados, gerada na hora.",
  },
  {
    title: "Financeiro e pagadoria",
    description: "Contas a pagar e receber, recorrências, boletos e comissões.",
  },
  {
    title: "Locação",
    description: "Contratos, cobranças e chamados da carteira de aluguel.",
  },
  {
    title: "Equipe e acessos",
    description: "Equipes, perfis de acesso, comissões e ausências programadas.",
  },
  {
    title: "Dashboards",
    description: "Metas contra realizado, origem dos leads e produtividade por corretor.",
  },
  {
    title: "Integrações nativas",
    description: "Portais, WhatsApp oficial, Meta Ads e assinatura digital.",
  },
];

export function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="features" className="section-padding bg-secondary/30 relative">
      <div className="container-custom">
        <div ref={ref}>
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center mb-20"
          >
            <span className="inline-block px-4 py-2 mb-6 text-sm font-medium text-accent bg-accent/10 rounded-full">
              Ecossistema Completo
            </span>
            <h2 className="heading-section mb-6">
              Tudo o que você precisa.
              <br />
              <span className="text-gradient">Em um só lugar.</span>
            </h2>
            <p className="text-body-large max-w-2xl mx-auto">
              Use a plataforma completa ou só os módulos de que precisa.
            </p>
          </motion.div>

          {/* Main Features */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {mainFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="feature-card group relative"
              >
                {feature.aiPowered && (
                  <span className="absolute top-4 right-4 inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-full bg-accent/15 text-accent border border-accent/25">
                    <Sparkles className="w-3 h-3" />
                    IA
                  </span>
                )}
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                >
                  <feature.icon className="w-7 h-7 text-foreground" />
                </div>
                <span className="text-sm font-medium text-accent mb-2 block">
                  {feature.subtitle}
                </span>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Additional Features Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 border-t border-border/60">
            {additionalFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + 0.04 * index }}
                className="py-5 border-b border-border/60"
              >
                <h4 className="font-semibold mb-1">{feature.title}</h4>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
