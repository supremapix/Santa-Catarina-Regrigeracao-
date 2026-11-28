export const COMPANY_INFO = {
  name: "Santa Catarina Refrigeração",
  legalName: "Santa Catarina Refrigeração Assistência Técnica Ltda.",
  slogan: "Assistência Técnica Especializada em Refrigeração Multimarcas",
  phone: "(47) 99224-5172",
  phoneClean: "47992245172",
  whatsappUrl: "https://wa.me/5547992245172?text=Ol%C3%A1!%20Vim%20atrav%C3%A9s%20do%20site%20e%20gostaria%20de%20um%20or%C3%A7amento%20gratuito.",
  email: "info@refrigeracaosc.com.br",
  ogImage: "https://www.refrigeracaosc.com.br/images/brand/refrigeracao-sc.jpg",
  ogImageSecureUrl: "https://www.refrigeracaosc.com.br/images/brand/refrigeracao-sc.jpg",
  ogImageType: "image/jpeg",
  ogImageWidth: 1731,
  ogImageHeight: 909,
  ogImageAlt: "Santa Catarina Refrigeração — conserto de geladeira, freezer e refrigeração comercial em Navegantes, Penha e Itajaí",
  address: {
    label: "Endereço da Loja",
    street: "Rua Vereador Nereu Liberato Nunes",
    number: "191",
    neighborhood: "Centro",
    city: "Navegantes",
    secondaryCity: "Penha",
    state: "SC",
    stateFull: "Santa Catarina",
    zipCode: "88370-232",
    full: "Rua Vereador Nereu Liberato Nunes, 191 – Centro, Navegantes – SC, CEP 88370-232",
    storeNotice: "Endereço da loja: Rua Vereador Nereu Liberato Nunes, 191 – Centro, Navegantes – SC, 88370-232",
  },
  geo: {
    latitude: -26.8986,
    longitude: -48.6543,
  },
  businessHours: {
    weekdays: "Segunda a Sábado das 08h às 18h",
    label: "Atendimento de Segunda a Sábado",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "08:00",
        "closes": "18:00"
      }
    ]
  },
  warranty: "90 dias em todos os serviços com nota e garantia formal por escrito",
  guaranteeDays: 90,
  gtmId: "GTM-N9JMRX3Q",
  domain: "refrigeracaosc.com.br",
  subdomainUrl: "https://www.refrigeracaosc.com.br",
  assets: {
    logo: "https://www.refrigeracaosc.com.br/images/brand/logo-sc.webp",
    heroEquipments: "https://img.supremasite.com.br/sc-consertos.png",
    heroCommercial: "/images/hero/refrigeracao-comercial-industrial.webp",
    warrantyBadge: "/selo-garantia-90-dias.svg",
    socialPreview: "https://www.refrigeracaosc.com.br/images/brand/refrigeracao-sc.jpg",
    // Serviços com fotografias auditadas existentes
    serviceGeladeira: "https://img.supremasite.com.br/sc-consertos.png",
    serviceSideBySide: "https://img.supremasite.com.br/sc.png",
    serviceFrigobar: "https://img.supremasite.com.br/sc-consertos.png",
    serviceFreezer: "https://img.supremasite.com.br/sc-consertos.png",
    serviceCervejeira: "https://img.supremasite.com.br/technician_repairing_cervejeira.jpg",
    serviceLavaESeca: "https://img.supremasite.com.br/lava-e-seca-sc.webp",
    // Mapa central de assets semânticos (comercial, industrial, reefer e climatização)
    serviceCamaraFria: "/images/services/camara-fria.webp",
    serviceBalcao: "/images/services/balcao-refrigerado.webp",
    serviceAdega: "/images/services/adega.webp",
    serviceChopeira: "/images/services/chopeira.webp",
    serviceMaquinaGelo: "/images/services/maquina-gelo.webp",
    serviceMaquinaSorvete: "/images/services/maquina-sorvete.webp",
    serviceRefrigeracaoComercial: "/images/services/refrigeracao-comercial.webp",
    serviceRefrigeracaoIndustrial: "/images/services/refrigeracao-industrial.webp",
    serviceEquipamentosFrigorificos: "/images/services/equipamentos-frigorificos.webp",
    serviceSistemaRack: "/images/services/sistema-rack.webp",
    serviceArCondicionado: "/images/services/ar-condicionado.webp",
    serviceHigienizacao: "/images/services/higienizacao.webp",
    servicePmoc: "/images/services/pmoc.webp",
    serviceManutencaoPreventiva: "/images/services/manutencao-preventiva.webp",
    serviceContainerReefer: "/images/services/container-reefer.webp",
  }
};

export function localServiceWhatsApp(city: string, neighborhood = '') {
  const message = [
    'Olá! Preciso de assistência em refrigeração.',
    `Cidade: ${city}`,
    `Bairro ou CEP: ${neighborhood}`,
    'Equipamento, marca e modelo: ',
    'O que aconteceu: '
  ].join('\n');
  const destination = COMPANY_INFO.whatsappUrl.split('?')[0];
  return `${destination}?text=${encodeURIComponent(message)}`;
}
