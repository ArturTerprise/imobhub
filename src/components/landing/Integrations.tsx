import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Building2, MessageSquare, FileSignature, CreditCard, Code, Database } from "lucide-react";

import imobitech from "@/assets/integrations/imobitech.png";
import cub from "@/assets/integrations/cub.png";
import whatsapp from "@/assets/integrations/whatsapp.png";
import meta from "@/assets/integrations/meta.png";
import canalpro from "@/assets/integrations/canalpro.png";
import chavesnamao from "@/assets/integrations/chavesnamao.png";
import imovelweb from "@/assets/integrations/imovelweb.png";
import imoveis62 from "@/assets/integrations/62imoveis.png";
import autentique from "@/assets/integrations/autentique.png";
import d4sign from "@/assets/integrations/d4sign.png";
import docusign from "@/assets/integrations/docusign.png";
import clicksign from "@/assets/integrations/clicksign.svg";

type Integration = { name: string; logo?: string; comingSoon: boolean };

const integrationCategories: {
  title: string;
  description: string;
  icon: typeof Building2;
  integrations: Integration[];
}[] = [
  {
    title: "Portais Imobiliários",
    description: "Publique seus imóveis e receba leads automaticamente dos principais portais",
    icon: Building2,
    integrations: [
      { name: "Canal Pro", logo: canalpro, comingSoon: false },
      { name: "Chaves na Mão", logo: chavesnamao, comingSoon: false },
      { name: "62 Imóveis", logo: imoveis62, comingSoon: false },
      { name: "Imóvel Web", logo: imovelweb, comingSoon: false },
    ],
  },
  {
    title: "Comunicação & Marketing",
    description: "Conecte-se com leads e clientes onde eles estão, receba e envie mensagens",
    icon: MessageSquare,
    integrations: [
      { name: "WhatsApp", logo: whatsapp, comingSoon: false },
      { name: "Meta", logo: meta, comingSoon: false },
      { name: "Canal Pro", logo: canalpro, comingSoon: false },
      { name: "Chaves na Mão", logo: chavesnamao, comingSoon: false },
      { name: "62 Imóveis", logo: imoveis62, comingSoon: false },
      { name: "Imóvel Web", logo: imovelweb, comingSoon: false },
    ],
  },
  {
    title: "Assinatura Digital",
    description: "Contratos assinados digitalmente com validade jurídica",
    icon: FileSignature,
    integrations: [
      { name: "Autentique", logo: autentique, comingSoon: false },
      { name: "DocuSign", logo: docusign, comingSoon: false },
      { name: "D4Sign", logo: d4sign, comingSoon: false },
      { name: "ClickSign", logo: clicksign, comingSoon: false },
    ],
  },
  {
    title: "Pagamentos & Comissões",
    description: "Split de pagamentos automático para sua equipe",
    icon: CreditCard,
    integrations: [
      { name: "Imobitech", logo: imobitech, comingSoon: false },
      { name: "CUB", logo: cub, comingSoon: false },
    ],
  },
  {
    title: "ERP de construtoras",
    description: "Conectado ao ERP que incorporadoras e construtoras já usam",
    icon: Database,
    integrations: [{ name: "UAU", comingSoon: false }],
  },
];

export function Integrations() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="integrations" className="section-padding bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />
      
      <div className="container-custom relative z-10">
        <div ref={ref}>
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 mb-6 text-sm font-medium text-accent bg-accent/10 rounded-full">
              Integrações Nativas
            </span>
            <h2 className="heading-section mb-6">
              Conectado a tudo que
              <br />
              <span className="text-gradient">você já usa.</span>
            </h2>
            <p className="text-body-large max-w-2xl mx-auto">
              Portais, WhatsApp, Meta, assinatura digital, pagadoria e ERP, prontos para usar.
            </p>
          </motion.div>

          {/* Integration Categories */}
          <div className="space-y-12 mb-12">
            {integrationCategories.map((category, catIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * catIndex }}
              >
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <category.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {category.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {category.description}
                    </p>
                  </div>
                </div>
                
                {/* Logos Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {category.integrations.map((integration, index) => (
                    <motion.div
                      key={`${category.title}-${integration.name}`}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: 0.2 + 0.05 * index }}
                      className="group relative"
                    >
                      {integration.comingSoon && (
                        <span className="absolute -top-2 -right-2 z-10 px-2 py-0.5 text-xs font-semibold rounded-full bg-accent text-white shadow-sm">
                          Em breve
                        </span>
                      )}
                      <div className={`bg-white rounded-2xl p-4 shadow-sm hover:shadow-lg transition-all duration-300 border flex items-center justify-center min-h-[100px] ${integration.comingSoon ? "border-accent/30 opacity-80" : "border-border/50 hover:border-accent/30"}`}>
                        {integration.logo ? (
                          <img
                            src={integration.logo}
                            alt={integration.name}
                            className={`max-h-20 w-auto max-w-full object-contain transition-all duration-300 ${integration.comingSoon ? "grayscale-0" : "grayscale group-hover:grayscale-0"}`}
                          />
                        ) : (
                          <span className="text-2xl font-bold tracking-tight text-foreground/80">
                            {integration.name}
                          </span>
                        )}
                      </div>
                      <p className="text-center text-sm text-muted-foreground mt-2 font-medium">
                        {integration.name}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* API & Webhooks Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-gradient-to-r from-accent/10 to-primary/10 rounded-2xl p-8 mb-12"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center">
                  <Code className="w-7 h-7 text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-1">API & Webhooks</h3>
                  <p className="text-muted-foreground">
                    Integre o imobHUB com qualquer sistema através da nossa API REST e webhooks personalizados
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="px-4 py-2 bg-background rounded-full text-sm font-medium border border-border">
                  API REST
                </span>
                <span className="px-4 py-2 bg-background rounded-full text-sm font-medium border border-border">
                  Webhooks
                </span>
              </div>
            </div>
          </motion.div>

          {/* Additional Coming Soon */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-center"
          >
            <p className="text-sm text-muted-foreground mb-4">
              E ainda: Google Ads, Facebook Ads e muito mais em breve
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {["Google Ads", "Facebook Ads"].map((name, index) => (
                <span
                  key={index}
                  className="px-4 py-2 text-sm bg-secondary rounded-full text-muted-foreground border border-border/50"
                >
                  {name}
                </span>
              ))}
              <span className="px-4 py-2 text-sm bg-accent/10 rounded-full text-accent font-medium">
                + em breve
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
