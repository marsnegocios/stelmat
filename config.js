/* ==========================================================================
   CENTRAL DIGITAL DE NEGÓCIOS · STELMAT & STELSEG × MARS NEGÓCIOS
   ARQUIVO CENTRAL DE CONFIGURAÇÃO
   --------------------------------------------------------------------------
   Tudo o que muda com frequência fica AQUI: WhatsApp, links, mensagens,
   campanhas e eventos. A interface (index.html / app.js) não precisa ser
   alterada para trocar número, link ou criar um novo evento.
   Instruções detalhadas: docs/INSTRUCOES.md
   ========================================================================== */
window.CENTRAL_CONFIG = {

  /* ---------- 1. ATENDIMENTO COMERCIAL (Mars Negócios) ------------------- */
  whatsapp: {
    // Somente dígitos: 55 (Brasil) + DDD + número. Ex.: 5565993094475
    // Comercial Mars Negócios: (65) 99309-4475. Confirmado pela Mars em 16/12/2026.
    numero: "5565993094475",
  },

  /* ---------- 2. LINKS INSTITUCIONAIS (auditados em 16/12/2026) ---------
     Extraídos do HTML de https://stelmat.com.br/portal/ (links relativos
     resolvidos). NÃO inventar links. Ver docs/MAPEAMENTO-LINKS.md          */
  links: {
    solucoes: "https://stelmat.com.br/portal/solucoes/",
    cases:    "https://stelmat.com.br/portal/cases/",
    ata:      "https://stelmat.com.br/portal/download/ata-de-registro-de-preco.pdf",
    siteStelmat: "https://stelmat.com.br",
    siteStelseg: "https://stelseg.com.br",
  },

  /* ---------- 3. MENSAGENS DO WHATSAPP ----------------------------------
     "evento": usadas quando a campanha tem contexto de evento.
               {contexto} é substituído pelo texto da campanha
               (ex.: "no evento em São Paulo").
     "geral":  usadas em acessos sem campanha de evento.                    */
  mensagens: {
    evento: {
      atendimento: "Olá! Conheci as soluções da Stelmat e Stelseg {contexto} e gostaria de conversar com a equipe comercial.",
      proposta:    "Olá! Acessei a Central de Negócios da Stelmat e Stelseg e gostaria de solicitar uma proposta comercial para minha empresa ou instituição.",
      parceria:    "Olá! Conheci a Stelmat e Stelseg {contexto} e tenho interesse em conversar sobre oportunidades de parceria comercial.",
    },
    geral: {
      atendimento: "Olá! Acessei a Central de Negócios da Stelmat e Stelseg e gostaria de conversar com a equipe comercial.",
      proposta:    "Olá! Acessei a Central de Negócios da Stelmat e Stelseg e gostaria de solicitar uma proposta comercial para minha empresa ou instituição.",
      parceria:    "Olá! Acessei a Central de Negócios da Stelmat e Stelseg e tenho interesse em conversar sobre oportunidades de parceria comercial.",
    },
  },

  /* ---------- 4. CAMPANHAS E EVENTOS ------------------------------------
     A chave é o valor de ?utm_campaign= na URL do QR Code.
     Para um novo evento: copie o bloco abaixo, troque a chave e os dados,
     e gere um novo QR Code com tools/gerar-qrcode.mjs.
     Campos:
       nome      - nome interno da campanha (aparece na mensagem)
       evento    - nome do evento
       cidade    - cidade
       data      - data no formato DD/MM/AAAA
       contexto  - trecho usado nas mensagens de evento (ou null p/ genéricas)
       selo      - texto discreto exibido no topo da página (ou null)
       ref       - código neutro enviado na mensagem do WhatsApp no lugar dos
                   dados da campanha (o visitante não vê cidade nem data).
                   Se ausente, a mensagem mostra nome/cidade/data.            */
  campanhas: {
    sp_16122026: {
      nome: "Evento SP dezembro 2026",
      evento: "Evento empresarial São Paulo",
      cidade: "São Paulo",
      data: "16/12/2026",
      contexto: null,  // mensagens genéricas, sem citar o evento
      selo: null,      // sem selo visível na página
      ref: "CN-01",    // código interno: CN-01 = evento empresarial SP, 16/12/2026
    },
    // exemplo_futuro_ddmmaaaa: {
    //   nome: "Feira X março 2027", evento: "Feira X", cidade: "Cuiabá",
    //   data: "10/03/2027", contexto: "na Feira X em Cuiabá", selo: "Feira X · Cuiabá",
    // },
  },

  /* Rótulos legíveis para utm_source / utm_medium */
  origens: {
    qrcode: "QR Code",
    whatsapp: "WhatsApp",
    instagram: "Instagram",
    linkedin: "LinkedIn",
    email: "E-mail",
  },
  meios: {
    evento: "presencial (evento)",
    cartao: "cartão impresso",
    display: "display de mesa",
    social: "redes sociais",
  },

  /* ---------- 5. INDICADORES (analytics) ---------------------------------
     Desativado até existir infraestrutura autorizada (ver docs/PENDENCIAS.md).
     Quando "endpoint" for preenchido, cada acesso/clique é enviado via
     navigator.sendBeacon (sem cookies, sem dados pessoais).
     Eventos sempre ficam disponíveis em window.dataLayer (compatível com GTM). */
  analytics: {
    endpoint: null,
  },

  /* ---------- 6. OPÇÕES DO FORMULÁRIO "SOLICITAR ATENDIMENTO" ------------
     Nomes conforme as soluções publicadas em stelmat.com.br e stelseg.com.br */
  interesses: [
    "CFTV e videomonitoramento",
    "Controle de acesso",
    "Segurança eletrônica e monitoramento 24h (Stelseg)",
    "Detecção e alarmes de incêndio",
    "PABX IP e comunicação unificada",
    "Rede lógica estruturada e fibras óticas",
    "Segurança da informação",
    "Data centers e infraestrutura elétrica",
    "Serviços: outsourcing, service desk e manutenção",
    "Ata de Registro de Preço (compras públicas)",
    "Outro",
  ],

  /* ---------- 7. TEXTOS INSTITUCIONAIS ---------------------------------- */
  gestao: {
    nome: "Mars Negócios",
    assinatura: "Gestão e inteligência comercial",
    texto: "A Mars Negócios é responsável pela condução comercial e pelo desenvolvimento de novas oportunidades de negócios da Stelmat e Stelseg.",
  },
};
