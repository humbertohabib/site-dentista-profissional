const path = require("path");
const express = require("express");

const app = express();
const port = process.env.PORT || 3000;

const clinic = {
  brand: "Clínica Sorriso Leve",
  dentist: "Dra. Mariana Costa",
  cro: "CRO-SP 12345",
  city: "São Paulo - SP",
  phoneDisplay: "(11) 99999-0000",
  phoneLink: "5511999990000",
  whatsappMessage:
    "Olá! Gostaria de agendar uma avaliação na Clínica Sorriso Leve.",
  email: "contato@clinicassorrisoleve.com.br",
  address: "Rua das Acácias, 245 - Vila Mariana, São Paulo - SP",
  hours: [
    "Segunda a sexta: 8h às 19h",
    "Sábado: 8h às 13h",
    "Urgências com orientação por WhatsApp"
  ],
  highlights: [
    "Atendimento humanizado e sem pressa",
    "Tecnologia para diagnósticos precisos",
    "Planos de tratamento personalizados"
  ],
  services: [
    {
      title: "Clínica Geral",
      description:
        "Consultas de rotina, prevenção, limpezas e acompanhamento da saúde bucal da família."
    },
    {
      title: "Ortodontia",
      description:
        "Planejamento ortodôntico com foco em função, estética e conforto durante todo o tratamento."
    },
    {
      title: "Implantes",
      description:
        "Reabilitação oral com segurança, planejamento detalhado e acompanhamento próximo no pós-operatório."
    },
    {
      title: "Odontologia Estética",
      description:
        "Clareamento, lentes, resinas estéticas e harmonização do sorriso com naturalidade."
    }
  ],
  differentials: [
    "Ambiente acolhedor e moderno",
    "Atendimento infantil e adulto",
    "Explicação clara de cada etapa do tratamento",
    "Agendamento rápido pelo WhatsApp"
  ],
  testimonials: [
    {
      name: "Carla Menezes",
      text: "Voltei a sorrir com confiança. O atendimento foi cuidadoso do começo ao fim."
    },
    {
      name: "Rafael Souza",
      text: "Equipe pontual, clínica impecável e tratamento explicado com muita clareza."
    },
    {
      name: "Patrícia Lima",
      text: "Minha filha foi atendida com muita paciência. Virou nossa dentista de confiança."
    }
  ],
  faqs: [
    {
      question: "A clínica atende convênios?",
      answer:
        "O MVP está configurado para atendimento particular, mas você pode adaptar facilmente essa informação conforme a operação real."
    },
    {
      question: "Como funciona a primeira avaliação?",
      answer:
        "A primeira consulta inclui escuta das queixas, avaliação clínica e definição dos próximos passos do tratamento."
    },
    {
      question: "Posso agendar pelo site?",
      answer:
        "Sim. O formulário envia uma solicitação de contato e o botão de WhatsApp acelera o primeiro atendimento."
    }
  ],
  stats: [
    { value: "12+", label: "anos de experiência" },
    { value: "1.500+", label: "pacientes atendidos" },
    { value: "98%", label: "satisfação em retorno" }
  ],
  gallery: [
    {
      src: "/images/placeholder-clinica-1.svg",
      alt: "Foto da recepção da clínica",
      tag: "Recepção"
    },
    {
      src: "/images/placeholder-clinica-2.svg",
      alt: "Foto da dentista em atendimento",
      tag: "Atendimento"
    },
    {
      src: "/images/placeholder-clinica-3.svg",
      alt: "Foto do consultório odontológico",
      tag: "Consultório"
    }
  ]
};

const leads = [];

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use((req, res, next) => {
  res.locals.site = clinic;
  res.locals.year = new Date().getFullYear();
  next();
});

app.get("/", (req, res) => {
  res.render("pages/home", {
    success: req.query.success === "1"
  });
});

app.post("/contato", (req, res) => {
  const { name, phone, email, message, preferredTime } = req.body;

  const sanitizedLead = {
    name: String(name || "").trim(),
    phone: String(phone || "").trim(),
    email: String(email || "").trim(),
    preferredTime: String(preferredTime || "").trim(),
    message: String(message || "").trim(),
    createdAt: new Date().toISOString()
  };

  const requiredFields = ["name", "phone", "message"];
  const hasMissingField = requiredFields.some((field) => !sanitizedLead[field]);

  if (hasMissingField) {
    return res.status(400).render("pages/home", {
      success: false,
      error: "Preencha nome, telefone e mensagem para enviar sua solicitação."
    });
  }

  leads.unshift(sanitizedLead);

  return res.redirect("/?success=1#contato");
});

app.get("/admin/leads", (req, res) => {
  res.render("pages/leads", {
    leads
  });
});

app.use((req, res) => {
  res.status(404).render("pages/404");
});

app.listen(port, () => {
  console.log(`Servidor online em http://localhost:${port}`);
});
