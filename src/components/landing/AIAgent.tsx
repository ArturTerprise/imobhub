import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  CalendarClock,
  Building,
  Bot,
  Zap,
  User,
  Users,
  ArrowDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const CALENDLY_LINK = "https://calendly.com/artur-terprise/30min";

const agentFeatures = [
  {
    title: "Criar lead",
    description: "Cadastra novo lead no CRM já atribuído ao corretor, com nome, telefone, e-mail e origem.",
  },
  {
    title: "Buscar lead",
    description: "Localiza qualquer lead por código, nome ou telefone do cliente.",
  },
  {
    title: "Listar meus leads",
    description: "Filtra e lista leads por status, data ou período. \"Meus leads em visita agendada\" ou \"leads de hoje\".",
  },
  {
    title: "Mover status",
    description: "Avança ou retrocede um lead no funil de vendas com um único comando.",
  },
  {
    title: "Adicionar nota",
    description: "Registra uma anotação em qualquer lead instantaneamente.",
  },
  {
    title: "Criar atividade",
    description: "Agenda tarefas com interpretação de datas relativas: \"amanhã às 10h\", \"sexta\".",
  },
  {
    title: "Registrar interação",
    description: "Um comando só: cria nota sobre o que aconteceu e já agenda a próxima atividade.",
  },
  {
    title: "Concluir atividade",
    description: "Marca tarefas como concluídas por linguagem natural: \"concluí a ligação\", \"visita realizada\".",
  },
  {
    title: "Atividades de hoje",
    description: "Lista tudo que vence no dia para o corretor não perder nenhum follow-up.",
  },
  {
    title: "Atividades atrasadas",
    description: "Mostra tarefas vencidas que precisam de atenção imediata.",
  },
  {
    title: "Ver lead completo",
    description: "Exibe todos os detalhes, histórico e atividades de um lead em segundos.",
  },
  {
    title: "Ver dashboard",
    description: "KPIs gerais: total de leads, taxa de conversão, top corretores, leads por status.",
  },
  {
    title: "Comparar performance",
    description: "Compara períodos ou corretores: \"equipe esse mês vs mês passado\", \"minha performance vs média\".",
  },
  {
    title: "Transferir lead",
    description: "Transfere lead para outro corretor. Disponível para gerentes e admins.",
  },
  {
    title: "Buscar imóvel",
    description: "Localiza imóveis e captações no banco de dados da imobiliária.",
  },
  {
    title: "Gerar PDF do imóvel",
    description: "Cria e envia o link do material de apresentação do imóvel direto para o cliente.",
  },
  {
    title: "Buscar incorporadora",
    description: "Recupera contatos de construtoras e incorporadoras cadastradas no sistema.",
  },
  {
    title: "Posição na fila",
    description: "Mostra a posição atual do corretor na fila de distribuição de leads.",
  },
  {
    title: "Gerar mensagem para proprietário",
    description: "Cria texto profissional para enviar ao dono do imóvel com base no relato do corretor.",
  },
];

const personas = [
  {
    key: "corretor",
    label: "Corretor",
    icon: User,
    chat: [
      { from: "user", text: "Cria um lead: João Silva, (62) 99999-8888, interessado no Apto 302" },
      { from: "bot", text: "Lead criado e atribuído a você. João Silva está em Novo contato. Quer já criar uma atividade de boas-vindas?" },
      { from: "user", text: "Meus leads com visita agendada pra hoje" },
      { from: "bot", text: "Você tem 3 visitas hoje:\n• 10h — Carlos Mendes (Apto 201)\n• 14h — Ana Souza (Casa 47)\n• 16h30 — Pedro Lima (Garden 03)" },
      { from: "user", text: "Visita com Carlos realizada, ele gostou mas vai pensar. Agenda follow-up pra quinta" },
      { from: "bot", text: "Nota registrada em Carlos Mendes. Follow-up agendado: quinta-feira, 08h." },
    ],
  },
  {
    key: "gerente",
    label: "Gerente",
    icon: Users,
    chat: [
      { from: "user", text: "Como está a equipe esse mês?" },
      { from: "bot", text: "Equipe em junho:\n• 142 leads recebidos\n• Conversão 18% (+3 p.p. vs maio)\n• Top: Marina — 9 vendas" },
      { from: "user", text: "Com qual corretor devo me preocupar?" },
      { from: "bot", text: "Rafael Lima: 0 follow-ups em 5 dias e 7 leads parados em \"Novo contato\". Quer que eu redistribua os leads frios dele?" },
    ],
  },
  {
    key: "diretor",
    label: "Diretor",
    icon: Building,
    chat: [
      { from: "user", text: "Resumo da imobiliária no mês" },
      { from: "bot", text: "Junho:\n• VGV R$ 4,2 mi (+12% vs maio)\n• 31 vendas · 480 leads\n• Ticket médio R$ 135 mil" },
      { from: "user", text: "De onde vieram os leads?" },
      { from: "bot", text: "Origem dos leads:\n• Meta Ads 38%\n• Portais 29%\n• Site próprio 21%\n• Indicação 12%" },
    ],
  },
];

export function AIAgent() {
  const ref = useRef(null);
  const chatRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const chatInView = useInView(chatRef, { once: true, margin: "-100px" });
  const [persona, setPersona] = useState(0);
  const active = personas[persona];

  return (
    <section
      id="ai-agent"
      className="section-padding bg-background relative overflow-hidden"
    >

      <div className="container-custom relative z-10">
        <div ref={ref}>
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center mb-20"
          >
            <h2 className="heading-section mb-6">
              Seu agente de IA no
              <br />
              <span className="text-gradient">WhatsApp do corretor.</span>
            </h2>
            <p className="text-body-large max-w-2xl mx-auto">
              Corretor, gerente e diretoria usam o CRM pelo WhatsApp, por texto ou áudio,
              com mais de 19 ações. Sem abrir o computador.
            </p>
          </motion.div>

          {/* Chat mock + feature highlights */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            {/* Chat mockup */}
            <motion.div
              ref={chatRef}
              initial={{ opacity: 0, x: -30 }}
              animate={chatInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              {/* Tabs de persona — quem fala com o agente */}
              <div className="flex justify-center mb-6">
                <div className="inline-flex rounded-full border border-border/60 bg-card p-1 gap-1">
                  {personas.map((p, i) => (
                    <button
                      key={p.key}
                      onClick={() => setPersona(i)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                        persona === i
                          ? "bg-accent text-white shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <p.icon className="w-3.5 h-3.5" />
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Phone frame */}
              <div className="relative mx-auto max-w-sm">

                <div className="relative bg-card border border-border/60 rounded-3xl shadow-2xl overflow-hidden">
                  {/* WhatsApp header */}
                  <div className="bg-[#075E54] px-4 py-3 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-accent flex items-center justify-center">
                      <Bot className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-white text-sm font-semibold">imobHUB IA</p>
                      <p className="text-green-200 text-xs">online</p>
                    </div>
                  </div>

                  {/* Chat messages */}
                  <div className="bg-[#ECE5DD] dark:bg-secondary/40 p-4 space-y-3 min-h-[380px]">
                    {active.chat.map((msg, i) => (
                      <motion.div
                        key={`${persona}-${i}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.15 + i * 0.12 }}
                        className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[85%] px-3 py-2 rounded-xl text-xs leading-relaxed shadow-sm whitespace-pre-line ${
                            msg.from === "user"
                              ? "bg-[#DCF8C6] dark:bg-accent/30 text-foreground rounded-br-none"
                              : "bg-white dark:bg-card text-foreground rounded-bl-none"
                          }`}
                        >
                          {msg.text}
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Input bar */}
                  <div className="bg-[#F0F0F0] dark:bg-secondary px-3 py-2 flex items-center gap-2">
                    <div className="flex-1 bg-white dark:bg-card rounded-full px-3 py-1.5 text-xs text-muted-foreground">
                      Digite um comando...
                    </div>
                    <div className="w-8 h-8 rounded-full bg-[#075E54] flex items-center justify-center">
                      <Zap className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Reforço da automação: o follow-up já caiu no Google Agenda */}
              {active.key === "corretor" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={chatInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 1.3 }}
                  className="mx-auto max-w-sm"
                >
                  <div className="flex justify-center py-2 text-accent">
                    <ArrowDown className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-accent/30 bg-accent/5 p-3">
                    <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-accent/15 flex items-center justify-center text-accent">
                      <CalendarClock className="w-4 h-4" />
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      O follow-up de quinta já entrou no{" "}
                      <strong className="text-foreground">Google Agenda</strong> do corretor —
                      sincronização automática, sem digitar nada.
                    </p>
                  </div>
                </motion.div>
              )}
            </motion.div>

            {/* Highlights list */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={chatInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-5"
            >
              <h3 className="text-2xl font-bold mb-6">
                O corretor atualiza o lead sem abrir o sistema.
              </h3>
              {[
                {
                  title: "Linguagem natural",
                  desc: "Sem comandos técnicos. O corretor fala como se estivesse mandando mensagem para um colega.",
                },
                {
                  title: "Datas inteligentes",
                  desc: "\"Amanhã às 10h\", \"sexta-feira\", \"daqui a 3 dias\" — o agente interpreta e agenda sozinho.",
                },
                {
                  title: "Uma ação, tudo feito",
                  desc: "\"Visita realizada, cliente gostou, agenda retorno pra quinta\" — nota + atividade em um único comando.",
                },
                {
                  title: "Gestão para gerentes",
                  desc: "Dashboards, comparativos de equipe e transferência de leads sem sair do WhatsApp.",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  animate={chatInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div>
                    <p className="font-semibold text-sm mb-0.5">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </motion.div>
              ))}

              <div className="pt-4">
                <Button className="btn-accent rounded-full px-6" asChild>
                  <a href={CALENDLY_LINK} target="_blank" rel="noopener noreferrer">
                    Agendar demonstração
                  </a>
                </Button>
              </div>
            </motion.div>
          </div>

          {/* All 19 capabilities grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-8"
          >
            <h3 className="text-center text-xl font-semibold mb-2">
              19 ações disponíveis agora
            </h3>
            <p className="text-center text-sm text-muted-foreground mb-8">
              Em linguagem natural, sem app extra.
            </p>

            <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
              {agentFeatures.map((feature) => (
                <span
                  key={feature.title}
                  title={feature.description}
                  className="px-3 py-1.5 text-sm rounded-full border border-border/60 bg-card text-foreground/80"
                >
                  {feature.title}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Pricing note */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 p-6 rounded-2xl bg-secondary/50 border border-border/50"
          >
            <div className="flex items-center gap-3">
              <div>
                <p className="font-semibold text-sm">Cobrado por consumo</p>
                <p className="text-xs text-muted-foreground">
                  Fale com a equipe para saber o valor para o tamanho da sua operação.
                </p>
              </div>
            </div>
            <Button variant="outline" className="rounded-full whitespace-nowrap" asChild>
              <a href={CALENDLY_LINK} target="_blank" rel="noopener noreferrer">
                Consultar valores
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
