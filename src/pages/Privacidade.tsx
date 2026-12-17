import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const EMAIL = "cgltransportestrafego@gmail.com";

const sections = [
  {
    title: "1. Responsável pelo tratamento",
    body: (
      <>
        <p>
          O responsável pelo tratamento dos dados pessoais recolhidos neste site é a
          Transportes Carlos Garcia, Lda., com sede na Estrada Nacional 10 Km 11,
          2690-361 Santa Iria de Azóia, Portugal.
        </p>
        <p>
          Para qualquer questão relacionada com os seus dados pessoais pode contactar-nos
          através do email <a href={`mailto:${EMAIL}`} className="text-secondary underline">{EMAIL}</a> ou
          do telefone +351 212 841 177.
        </p>
      </>
    ),
  },
  {
    title: "2. Que dados recolhemos",
    body: (
      <p>
        Recolhemos apenas os dados que nos fornece voluntariamente quando nos contacta
        através do formulário de pedido de orçamento, por email ou por telefone: nome,
        empresa, email, telefone e as informações sobre o transporte que pretende
        (origem, destino, tipo de carga, dimensões, urgência e mensagem).
      </p>
    ),
  },
  {
    title: "3. Para que usamos os seus dados",
    body: (
      <p>
        Os dados são usados exclusivamente para responder ao seu pedido, preparar o
        orçamento e, caso avance, prestar o serviço de transporte. A base legal é o seu
        consentimento e as diligências pré-contratuais feitas a seu pedido (artigo 6.º,
        n.º 1, alíneas a) e b) do RGPD). Não usamos os seus dados para envio de
        publicidade.
      </p>
    ),
  },
  {
    title: "4. Como funciona o formulário",
    body: (
      <p>
        O formulário de pedido de orçamento não guarda dados neste site. Ao submeter,
        abre o seu programa de email com a mensagem já preenchida, que é enviada por si
        para o nosso endereço. Os dados ficam apenas na nossa caixa de correio.
      </p>
    ),
  },
  {
    title: "5. Durante quanto tempo guardamos os dados",
    body: (
      <p>
        Guardamos os dados apenas durante o tempo necessário para responder ao pedido e
        prestar o serviço, e pelo período adicional exigido por obrigações legais,
        nomeadamente fiscais e contabilísticas.
      </p>
    ),
  },
  {
    title: "6. Partilha de dados",
    body: (
      <p>
        Não vendemos nem cedemos os seus dados a terceiros. Os dados só são partilhados
        quando tal for necessário para executar o serviço contratado ou quando a lei o
        exija.
      </p>
    ),
  },
  {
    title: "7. Os seus direitos",
    body: (
      <>
        <p>
          Nos termos do RGPD, tem direito a aceder aos seus dados, retificá-los,
          apagá-los, limitar ou opor-se ao seu tratamento, à portabilidade dos dados e a
          retirar o consentimento a qualquer momento. Para exercer estes direitos basta
          enviar um email para <a href={`mailto:${EMAIL}`} className="text-secondary underline">{EMAIL}</a>.
        </p>
        <p>
          Tem ainda o direito de apresentar reclamação à Comissão Nacional de Proteção de
          Dados (CNPD), em{" "}
          <a href="https://www.cnpd.pt" target="_blank" rel="noopener noreferrer" className="text-secondary underline">
            www.cnpd.pt
          </a>.
        </p>
      </>
    ),
  },
  {
    title: "8. Cookies",
    body: (
      <p>
        Este site não usa cookies de publicidade nem ferramentas de análise estatística.
      </p>
    ),
  },
  {
    title: "9. Alterações a esta política",
    body: (
      <p>
        Esta política pode ser atualizada. A versão em vigor é sempre a publicada nesta
        página.
      </p>
    ),
  },
];

const Privacidade = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="pt-32 pb-20 bg-gradient-to-br from-primary to-secondary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-up">
              Política de Privacidade
            </h1>
            <p className="text-xl text-primary-foreground/90 leading-relaxed animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              Como tratamos os dados pessoais que nos confia.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-10">
            {sections.map((s) => (
              <div key={s.title}>
                <h2 className="text-2xl font-bold text-foreground mb-4">{s.title}</h2>
                <div className="space-y-3 text-muted-foreground leading-relaxed">{s.body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Privacidade;
