import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

// Só entra aqui o que já está no ar para todos os clientes.
const destaques = [
  {
    quando: "Dezembro",
    title: "Conversas: o WhatsApp da imobiliária dentro do CRM",
    description:
      "Áudio, vídeo e anexos nos dois sentidos. Ao transferir a conversa, o lead vai junto, já no funil certo. Exporte a conversa em PDF e use respostas rápidas por usuário.",
  },
  {
    quando: "Novembro",
    title: "Imóveis para o cliente, sem clicar em buscar",
    description:
      "A ficha do lead mostra os imóveis compatíveis, com nota e motivo. No imóvel, a aba Clientes compatíveis lista quem procura aquilo, inclusive leads perdidos que podem voltar.",
    ia: true,
  },
];

const novidades = [
  {
    quando: "Dezembro",
    title: "WhatsApp do corretor para envio em massa",
    description:
      "Cadastre o WhatsApp do próprio corretor no imobHUB e dispare mensagens em massa para a carteira dele.",
  },
  {
    quando: "Dezembro",
    title: "Novas integrações: UAU e ClickSign",
    description: "Conexão com o ERP UAU e assinatura de contratos pela ClickSign.",
  },
  {
    quando: "Dezembro",
    title: "Conector de IA",
    description:
      "Pergunte ao imobHUB pelo Claude, com a permissão de quem conectou. Alterações saem como prévia e só valem depois de confirmadas.",
    ia: true,
  },
  {
    quando: "Dezembro",
    title: "Criativos a partir do imóvel",
    description: "Artes para Stories e carrossel com as fotos e os dados do anúncio.",
  },
  {
    quando: "Dezembro",
    title: "Datas dos lançamentos",
    description: "Catálogo ordenado pelo mais recente, com data de lançamento e de entrega.",
  },
  {
    quando: "Novembro",
    title: "Link de seleção",
    description: "O corretor escolhe imóveis e envia um link com recado, validade e o cartão dele.",
  },
  {
    quando: "Novembro",
    title: "Simulador de propostas",
    description: "Sinal, mensais, balões, chaves e financiamento, com correção até a entrega. A IA monta o fluxo a partir de uma frase.",
    ia: true,
  },
  {
    quando: "Novembro",
    title: "Início por perfil",
    description: "Corretor, gestor e diretoria abrem o sistema cada um no que importa para eles.",
  },
  {
    quando: "Novembro",
    title: "Prazo de primeiro atendimento",
    description: "Lead aceito e parado passa para o próximo corretor do grupo depois do prazo definido.",
  },
  {
    quando: "Novembro",
    title: "Ausência programada",
    description: "Férias ou folga com data de volta. O corretor não recebe lead novo e volta às filas sozinho.",
  },
  {
    quando: "Novembro",
    title: "Financeiro e pagadoria",
    description: "Contas que se repetem, aviso de contas a pagar, boletos sincronizados e nota fiscal da comissão automática.",
  },
];

function Quando({ quando, ia }: { quando: string; ia?: boolean }) {
  return (
    <span className="text-sm text-muted-foreground">
      {quando}
      {ia && <span className="ml-2 font-medium text-violet-600">com IA</span>}
    </span>
  );
}

export function Novidades() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="novidades" className="section-padding bg-background">
      <div className="container-custom" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="heading-section mb-6">
            O que chegou
            <br />
            <span className="text-gradient">nos últimos dois meses.</span>
          </h2>
          <p className="text-body-large max-w-2xl mx-auto">
            Já em uso pelos clientes. A maior parte foi pedida por quem usa o sistema todo dia.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {destaques.map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="feature-card"
            >
              <Quando quando={item.quando} ia={item.ia} />
              <h3 className="text-2xl font-bold mt-3 mb-3">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 border-t border-border/60">
          {novidades.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + 0.04 * index }}
              className="py-5 border-b border-border/60"
            >
              <Quando quando={item.quando} ia={item.ia} />
              <h4 className="font-semibold mt-1 mb-1">{item.title}</h4>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
