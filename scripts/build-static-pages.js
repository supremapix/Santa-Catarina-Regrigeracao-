import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { CITIES_DATA, getAllNeighborhoods, HIGH_VOLUME_NEIGHBORHOODS } from '../src/data/cities.ts';
import { COMPANY_INFO, localServiceWhatsApp } from '../src/data/company.ts';
import { PILLAR_SERVICES } from '../src/data/services.ts';
import { SEARCH_INTENTS } from '../src/data/searchIntents.ts';
import { BRAND_DETAILS } from '../src/data/brands.ts';
import { BLOG_POSTS } from '../src/data/blogPosts.ts';
import { COMMERCIAL_SERVICES } from '../src/data/commercial.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');
const indexHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexHtmlPath)) {
  console.error('dist/index.html not found! Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');

function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function renderHeaderHtml() {
  return `
    <header class="sc-static-header bg-white border-b border-slate-200 text-slate-900 sticky top-0 z-40">
      <div class="sc-static-topbar bg-slate-900 text-slate-200 text-xs py-2 px-4">
        <div class="max-w-7xl mx-auto flex justify-between items-center">
          <span>Santa Catarina Refrigeração • Atendimento Domiciliar e Comercial em SC</span>
          <span>Ligar: <a href="tel:${COMPANY_INFO.phoneClean}" class="text-cyan-300 font-bold">${COMPANY_INFO.phone}</a></span>
        </div>
      </div>
      <div class="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="/" aria-label="Santa Catarina Refrigeração - Início" class="sc-header-brand flex items-center gap-2 font-black text-slate-900">
          <img src="${COMPANY_INFO.assets.logo}" alt="" width="160" height="142" class="sc-header-logo" />
          <span class="sc-header-wordmark"><span class="block">SANTA CATARINA</span><span class="block text-cyan-700">REFRIGERAÇÃO</span></span>
        </a>
        <nav class="hidden md:flex items-center gap-5 text-sm font-bold text-slate-700">
          <a href="/" class="hover:text-cyan-700">Início</a>
          <a href="/conserto-de-geladeira" class="hover:text-cyan-700">Serviços</a>
          <a href="/precos" class="hover:text-cyan-700">Preços</a>
          <a href="/refrigeracao-comercial" class="hover:text-cyan-700">Comercial</a>
          <a href="/regioes-atendidas" class="hover:text-cyan-700">Regiões</a>
          <a href="/blog" class="hover:text-cyan-700">Blog</a>
        </nav>
        <a href="${COMPANY_INFO.whatsappUrl}" target="_blank" rel="noopener noreferrer" class="sc-contact-button px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow">
          WhatsApp<span class="sc-short-phone">: ${COMPANY_INFO.phone}</span>
        </a>
      </div>
    </header>
  `;
}

function renderFooterHtml() {
  return `
    <footer class="bg-slate-100 text-slate-700 border-t border-slate-200 text-sm pt-12 pb-8 mt-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h4 class="font-black text-slate-900 uppercase text-xs tracking-wider mb-3">Serviços Especializados</h4>
            <ul class="space-y-2 text-xs">
              <li><a href="/conserto-de-geladeira" class="hover:text-cyan-700">Conserto de Geladeira Frost Free</a></li>
              <li><a href="/conserto-de-side-by-side" class="hover:text-cyan-700">Side by Side & French Door</a></li>
              <li><a href="/conserto-lava-e-seca-penha" class="hover:text-cyan-700">Conserto de Lava e Seca</a></li>
              <li><a href="/conserto-de-freezer" class="hover:text-cyan-700">Freezers Verticais e Horizontais</a></li>
              <li><a href="/refrigeracao-comercial" class="hover:text-cyan-700">Refrigeração Comercial & PMOC</a></li>
              <li><a href="/conserto-de-camara-fria" class="hover:text-cyan-700">Câmaras Frias & Balcões</a></li>
              <li><a href="/precos" class="hover:text-cyan-700 font-bold text-cyan-800">Tabela de Preços & Prazos</a></li>
            </ul>
          </div>
          <div>
            <h4 class="font-black text-slate-900 uppercase text-xs tracking-wider mb-3">Cidades & Bairros</h4>
            <ul class="space-y-2 text-xs">
              <li><a href="/conserto-de-geladeira-em-navegantes" class="hover:text-cyan-700">Navegantes - SC</a></li>
              <li><a href="/conserto-de-geladeira-gravata" class="hover:text-cyan-700">Gravatá (Navegantes)</a></li>
              <li><a href="/conserto-de-geladeira-penha" class="hover:text-cyan-700">Penha & Beto Carrero</a></li>
              <li><a href="/conserto-de-geladeira-itajai" class="hover:text-cyan-700">Itajaí - SC</a></li>
              <li><a href="/conserto-de-geladeira-praia-brava" class="hover:text-cyan-700">Praia Brava (Itajaí)</a></li>
              <li><a href="/conserto-de-geladeira-balneario-camboriu" class="hover:text-cyan-700">Balneário Camboriú</a></li>
              <li><a href="/conserto-de-geladeira-balneario-picarras" class="hover:text-cyan-700">Balneário Piçarras</a></li>
              <li><a href="/regioes-atendidas" class="hover:text-cyan-700 font-bold text-cyan-800">Ver todas as 40+ Cidades →</a></li>
            </ul>
          </div>
          <div>
            <h4 class="font-black text-slate-900 uppercase text-xs tracking-wider mb-3">Marcas & Blog</h4>
            <ul class="space-y-2 text-xs">
              <li><a href="/assistencia-tecnica-geladeira-brastemp" class="hover:text-cyan-700">Assistência Brastemp</a></li>
              <li><a href="/assistencia-tecnica-geladeira-electrolux" class="hover:text-cyan-700">Assistência Electrolux</a></li>
              <li><a href="/assistencia-tecnica-geladeira-consul" class="hover:text-cyan-700">Assistência Consul</a></li>
              <li><a href="/assistencia-tecnica-geladeira-samsung" class="hover:text-cyan-700">Assistência Samsung</a></li>
              <li><a href="/assistencia-tecnica-geladeira-lg" class="hover:text-cyan-700">Assistência LG Inverter</a></li>
              <li><a href="/assistencia-tecnica-geladeira-panasonic" class="hover:text-cyan-700">Assistência Panasonic</a></li>
              <li><a href="/blog" class="hover:text-cyan-700 font-bold text-cyan-800">Blog Técnico & Dicas →</a></li>
            </ul>
          </div>
          <div>
            <h4 class="font-black text-slate-900 uppercase text-xs tracking-wider mb-3">Empresa & Contato</h4>
            <p class="text-xs text-slate-600 mb-2">${COMPANY_INFO.address.full}</p>
            <p class="text-xs text-slate-800 font-bold mb-1">Telefone: <a href="tel:${COMPANY_INFO.phoneClean}" class="text-emerald-700">${COMPANY_INFO.phone}</a></p>
            <p class="text-xs text-slate-700 font-semibold mb-2">E-mail: <a href="mailto:${COMPANY_INFO.email}" class="text-cyan-800 hover:underline">${COMPANY_INFO.email}</a></p>
            <p class="text-xs text-slate-600 mb-3">Garantia formal de 90 dias por escrito.</p>
            <a href="${COMPANY_INFO.whatsappUrl}" target="_blank" rel="noopener noreferrer" class="inline-block px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold text-xs shadow">
              Atendimento no WhatsApp
            </a>
          </div>
        </div>
        <div class="pt-6 border-t border-slate-300 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <p>© ${new Date().getFullYear()} ${COMPANY_INFO.name}. Todos os direitos reservados. Navegantes – SC. <span class="mx-2 text-slate-400">·</span> <a href="/mapa-do-site" class="text-[11px] text-slate-500 hover:text-slate-700">Mapa do site</a></p>
        </div>
        <section class="suprema-credit" aria-label="Créditos do site">
          <p>Desenvolvido com <span class="suprema-heart" aria-label="carinho">♥</span> por</p>
          <a href="https://supremasite.com.br" target="_blank" rel="noopener noreferrer"><img src="/images/brand/suprema.png" alt="Suprema Mídia" width="649" height="185" loading="lazy"><strong>Suprema Sites Express</strong><span>Conheça nosso site →</span></a>
        </section>
      </div>
    </footer>
  `;
}

function buildFullHtml({ title, description, canonicalUrl, type = 'website', schemas = [], breadcrumbs = [], bodyHtml = '' }) {
  const fullCanonical = canonicalUrl.startsWith('http') ? canonicalUrl : `${COMPANY_INFO.subdomainUrl}${canonicalUrl}`;
  const ogImage = COMPANY_INFO.ogImage;

  const defaultLocalBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HVACBusiness"],
    "@id": `${COMPANY_INFO.subdomainUrl}/#organization`,
    "name": COMPANY_INFO.name,
    "legalName": COMPANY_INFO.legalName,
    "url": COMPANY_INFO.subdomainUrl,
    "logo": COMPANY_INFO.assets.logo,
    "image": COMPANY_INFO.ogImage,
    "telephone": COMPANY_INFO.phone,
    "email": COMPANY_INFO.email,
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": `${COMPANY_INFO.address.street}, ${COMPANY_INFO.address.number}`,
      "addressLocality": COMPANY_INFO.address.city,
      "addressRegion": COMPANY_INFO.address.state,
      "postalCode": COMPANY_INFO.address.zipCode,
      "addressCountry": "BR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": COMPANY_INFO.geo.latitude,
      "longitude": COMPANY_INFO.geo.longitude
    },
    "openingHoursSpecification": COMPANY_INFO.businessHours.openingHoursSpecification,
    "areaServed": {
      "@type": "GeoCircle",
      "geoMidpoint": {
        "@type": "GeoCoordinates",
        "latitude": COMPANY_INFO.geo.latitude,
        "longitude": COMPANY_INFO.geo.longitude
      },
      "geoRadius": 200000
    }
  };

  const allSchemas = [defaultLocalBusinessSchema, ...schemas];

  if (breadcrumbs && breadcrumbs.length > 0) {
    allSchemas.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": breadcrumbs.map((bc, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "name": bc.name,
        "item": bc.item.startsWith("http") ? bc.item : `${COMPANY_INFO.subdomainUrl}${bc.item}`
      }))
    });
  }

  const jsonLdScripts = allSchemas.map(s => `    <script type="application/ld+json">\n${JSON.stringify(s, null, 2)}\n    </script>`).join('\n');

  const headInject = `
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <link rel="canonical" href="${fullCanonical}" />
    <meta property="og:type" content="${type}" />
    <meta property="og:site_name" content="${escapeHtml(COMPANY_INFO.name)}" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${fullCanonical}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:image:secure_url" content="${ogImage}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1731" />
    <meta property="og:image:height" content="909" />
    <meta property="og:image:alt" content="Santa Catarina Refrigeração — conserto de geladeira, freezer e refrigeração comercial em Navegantes, Penha e Itajaí" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${ogImage}" />
${jsonLdScripts}
  `.replace(/<(meta|link|script)\b/g, '<$1 data-rh="true"');

  let pageContent = baseHtml;
  pageContent = pageContent.replace(/<title>.*?<\/title>/gi, '');
  pageContent = pageContent.replace(/<meta\s+name="description"\s+content=".*?"\s*\/?>/gi, '');
  pageContent = pageContent.replace(/<link\s+rel="canonical"\s+href=".*?"\s*\/?>/gi, '');
  pageContent = pageContent.replace(/<meta\s+property="og:.*?"\s+content=".*?"\s*\/?>/gi, '');
  pageContent = pageContent.replace(/<meta\s+name="twitter:.*?"\s+content=".*?"\s*\/?>/gi, '');
  pageContent = pageContent.replace('</head>', `${headInject}\n</head>`);

  const fullAppBody = `
    <div id="root">
      ${renderHeaderHtml()}
      <a class="skip-content" href="#conteudo">Pular para o conteúdo</a>
      <main id="conteudo" tabindex="-1">
        ${bodyHtml}
      </main>
      ${renderFooterHtml()}
    </div>
  `;

  pageContent = pageContent.replace(/<div id="root"><\/div>/i, fullAppBody);
  return pageContent;
}

function createPageFile(routePath, pageHtml) {
  const cleanRoute = routePath.replace(/^\/+|\/+$/g, '');
  const targetDir = path.join(distDir, cleanRoute);
  fs.mkdirSync(targetDir, { recursive: true });
  const targetFile = path.join(targetDir, 'index.html');
  fs.writeFileSync(targetFile, pageHtml, 'utf-8');
}

console.log('Generating pre-rendered static HTML routes (True SSG) and sitemap...');

const allSitemapUrls = [];
const today = new Date().toISOString().split('T')[0];

function addSitemapUrl(urlPath, priority = '0.8', changefreq = 'weekly') {
  const clean = urlPath.startsWith('/') ? urlPath : `/${urlPath}`;
  const loc = clean === '/' ? `${COMPANY_INFO.subdomainUrl}/` : `${COMPANY_INFO.subdomainUrl}${clean}`;
  if (!allSitemapUrls.some(u => u.loc === loc)) {
    allSitemapUrls.push({ loc, priority, changefreq });
  }
}

// 1. Homepage
{
  const title = "Santa Catarina Refrigeração | Conserto de Geladeira em SC";
  const description = "Assistência técnica e conserto de geladeira, freezer, câmara fria e lava e seca em SC. Atendimento domiciliar com garantia de 90 dias e peças originais.";
  const canonicalUrl = "/";

  const homeSchemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${COMPANY_INFO.subdomainUrl}/#website`,
      "url": COMPANY_INFO.subdomainUrl,
      "name": "Santa Catarina Refrigeração",
      "description": "Assistência técnica em refrigeração residencial, comercial e industrial em Santa Catarina",
      "publisher": {
        "@id": `${COMPANY_INFO.subdomainUrl}/#organization`
      }
    }
  ];

  const bodyHtml = `
    <div class="max-w-7xl mx-auto px-4 py-12 space-y-12">
      <div class="space-y-4 text-center sm:text-left">
        <h1 class="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight">
          Geladeira parou de gelar? Peça assistência em Navegantes e região.
        </h1>
        <p class="text-lg text-slate-700 max-w-3xl leading-relaxed">
          A <strong>Santa Catarina Refrigeração</strong> conserta geladeiras, freezers, lava e seca e equipamentos comerciais, na sua casa ou empresa. Atendimento em Navegantes, Penha, Itajaí, Balneário Piçarras e região.
        </p>
        <div class="flex flex-wrap gap-4 pt-2">
          <a href="${COMPANY_INFO.whatsappUrl.split('?')[0]}?text=${encodeURIComponent("Olá! Preciso de assistência em refrigeração.\nCidade e bairro: \nEquipamento, marca e modelo: \nO que aconteceu: ")}" class="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-2xl shadow-lg transition-all inline-block">
            Pedir atendimento no WhatsApp
          </a>
          <a href="tel:${COMPANY_INFO.phoneClean}" class="sc-contact-button px-6 py-4 text-white font-bold rounded-2xl inline-block">
            Ligar: ${COMPANY_INFO.phone}
          </a>
          <a href="/precos" class="px-2 py-4 text-cyan-700 font-bold underline inline-block">Consultar valores de referência</a>
        </div>
        <p class="text-slate-800 text-sm sm:text-base max-w-3xl">Para pedir a visita, informe sua cidade e bairro, a marca e o modelo do aparelho e o que aconteceu. A equipe confirma a disponibilidade e explica a avaliação antes de agendar.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div class="p-6 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
          <h2 class="text-xl font-bold text-slate-900">Refrigeração Residencial</h2>
          <p class="text-sm text-slate-600">Conserto de geladeiras Frost Free, Duplex, Inverse, Side by Side, French Door, freezers e máquinas Lava e Seca em domicílio.</p>
          <a href="/conserto-de-geladeira" class="text-cyan-700 font-bold text-sm inline-block">Ver serviços residenciais →</a>
        </div>
        <div class="p-6 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
          <h2 class="text-xl font-bold text-slate-900">Refrigeração Comercial</h2>
          <p class="text-sm text-slate-600">Atendimento prioritário para cervejeiras, câmaras frias, balcões expositores, ilhas de congelados e chopeiras em bares e restaurantes.</p>
          <a href="/refrigeracao-comercial" class="text-cyan-700 font-bold text-sm inline-block">Ver serviços comerciais →</a>
        </div>
        <div class="p-6 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
          <h2 class="text-xl font-bold text-slate-900">Contêiner Reefer & Logística</h2>
          <p class="text-sm text-slate-600">Assistência técnica para unidades de refrigeração de contêineres reefer para armazenagem estática e entrepostos em Santa Catarina.</p>
          <a href="/manutencao-container-reefer" class="text-cyan-700 font-bold text-sm inline-block">Ver manutenção de reefer →</a>
        </div>
      </div>

      <div class="p-6 bg-cyan-50 border border-cyan-200 rounded-2xl space-y-2">
        <h3 class="font-bold text-cyan-950">Endereço Comercial e Base Operacional:</h3>
        <p class="text-sm text-cyan-900">
          ${COMPANY_INFO.address.full} | Atendimento ágil com frotas de suporte técnico equipadas para conserto no local com garantia formal de 90 dias.
        </p>
      </div>
    </div>
  `;

  const html = buildFullHtml({ title, description, canonicalUrl: '/', schemas: homeSchemas, bodyHtml });
  createPageFile('', html);
  addSitemapUrl('/', '1.0', 'daily');
}

// 2. Pricing Page (/precos)
{
  const title = "Tabela de Preços e Prazos de Conserto de Geladeiras | SC Refrigeração";
  const description = "Consulte valores transparentes para conserto de geladeiras, troca de compressor, recarga de gás e lava e seca em SC. Parcelamento em até 12x e garantia de 90 dias.";
  const bodyHtml = `
    <div class="max-w-7xl mx-auto px-4 py-12 space-y-8">
      <h1 class="text-3xl sm:text-5xl font-black text-slate-900">Tabela de Preços e Prazos de Conserto</h1>
      <p class="text-slate-600 text-base max-w-3xl">Orçamentos no local com diagnóstico preciso. Aceitamos PIX, cartões de crédito em até 12x e dinheiro, com emissão de nota fiscal e garantia de 90 dias.</p>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div class="p-6 bg-slate-50 border rounded-2xl">
          <h2 class="text-xl font-bold text-slate-900">Visita Técnica & Diagnóstico</h2>
          <p class="text-2xl font-black text-emerald-700 mt-2">R$ 50 - 90</p>
          <p class="text-xs text-slate-500 mt-1">Abatida integralmente do valor caso o serviço seja aprovado.</p>
        </div>
        <div class="p-6 bg-slate-50 border rounded-2xl">
          <h2 class="text-xl font-bold text-slate-900">Troca de Sensor / Kit Degelo</h2>
          <p class="text-2xl font-black text-emerald-700 mt-2">R$ 220 - 450</p>
          <p class="text-xs text-slate-500 mt-1">Peça original genuína com garantia formal por escrito de 90 dias.</p>
        </div>
        <div class="p-6 bg-slate-50 border rounded-2xl">
          <h2 class="text-xl font-bold text-slate-900">Troca de Motor Compressor</h2>
          <p class="text-2xl font-black text-emerald-700 mt-2">R$ 680 - 1.450</p>
          <p class="text-xs text-slate-500 mt-1">Compressores Embraco com nova carga de gás R134a/R600a e filtro secador.</p>
        </div>
      </div>
      <div class="mt-8 text-center">
        <a href="${COMPANY_INFO.whatsappUrl}" class="px-8 py-4 bg-emerald-600 text-white rounded-2xl font-black shadow-lg inline-block">Pedir Orçamento Exato no WhatsApp</a>
      </div>
    </div>
  `;
  const html = buildFullHtml({ title, description, canonicalUrl: '/precos', bodyHtml });
  createPageFile('precos', html);
  addSitemapUrl('/precos', '0.9', 'weekly');
}

// 3. Commercial Hub (/refrigeracao-comercial)
{
  const title = "Refrigeração Comercial, Câmaras Frias e Contratos PMOC em SC";
  const description = "Assistência técnica de refrigeração para restaurantes, peixarias, supermercados e hotéis em Navegantes, Penha, Itajaí e Balneário Camboriú. Atendimento de Segunda a Sábado com garantia.";
  const bodyHtml = `
    <div class="max-w-7xl mx-auto px-4 py-12 space-y-8">
      <h1 class="text-3xl sm:text-5xl font-black text-slate-900">Refrigeração Comercial e Manutenção PMOC</h1>
      <p class="text-slate-600 text-base max-w-3xl">Atendimento ágil para comércios que não podem perder mercadoria perecível.</p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        ${COMMERCIAL_SERVICES.map(cp => `
          <div class="p-6 bg-slate-50 border rounded-2xl space-y-3">
            <h2 class="text-xl font-bold text-slate-900">${escapeHtml(cp.title)}</h2>
            <p class="text-xs text-slate-600">${escapeHtml(cp.description)}</p>
            <ul class="text-xs space-y-1 text-slate-700">
              ${cp.benefits.map(b => `<li>• ${escapeHtml(b)}</li>`).join('')}
            </ul>
          </div>
        `).join('')}
      </div>
    </div>
  `;
  const html = buildFullHtml({ title, description, canonicalUrl: '/refrigeracao-comercial', bodyHtml });
  createPageFile('refrigeracao-comercial', html);
  addSitemapUrl('/refrigeracao-comercial', '0.9', 'weekly');
}

// 3b. Cervejeiras em Navegantes SC (/conserto-cervejeira-navegantes-sc)
{
  const title = "Conserto de Cervejeira em Navegantes SC | Santa Catarina Refrigeração";
  const description = "Conserto e manutenção de cervejeiras em Navegantes SC. Assistência técnica para cervejeira que não gela, não liga, apresenta ruídos ou problemas de refrigeração. Solicite atendimento.";
  const canonicalUrl = "/conserto-cervejeira-navegantes-sc";

  const faqs = [
    {
      question: "Onde consertar cervejeira em Navegantes SC?",
      answer: "A Santa Catarina Refrigeração realiza atendimento de refrigeração em Navegantes e região. Para verificar disponibilidade para sua cervejeira, entre em contato informando marca, modelo e problema apresentado."
    },
    {
      question: "Minha cervejeira não está gelando. O que pode ser?",
      answer: "Existem diferentes causas possíveis. O diagnóstico técnico deve verificar o funcionamento do sistema antes de definir o reparo necessário."
    },
    {
      question: "Vocês consertam cervejeira que não liga?",
      answer: "Informar que esse tipo de falha pode ser avaliado pela assistência técnica, sem prometer causa ou reparo antes do diagnóstico."
    },
    {
      question: "Vocês atendem cervejeiras comerciais?",
      answer: "Atendemos cervejeiras comerciais e expositores de bebidas para bares, restaurantes, lanchonetes, comércios e estabelecimentos gastronômicos em Navegantes e região."
    },
    {
      question: "Quanto custa o conserto de uma cervejeira em Navegantes?",
      answer: "Explicar que o valor depende do defeito, modelo, peças e serviço necessário e que o orçamento deve ser realizado após avaliação."
    }
  ];

  const customSchemas = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${COMPANY_INFO.subdomainUrl}/conserto-cervejeira-navegantes-sc#service`,
      "name": "Conserto de Cervejeira em Navegantes SC",
      "serviceType": "Conserto e Manutenção de Cervejeiras",
      "provider": {
        "@type": "LocalBusiness",
        "@id": `${COMPANY_INFO.subdomainUrl}/#organization`,
        "name": COMPANY_INFO.name
      },
      "areaServed": "Navegantes, Santa Catarina, Brasil",
      "description": "Assistência técnica e conserto especializado de cervejeiras residenciais e comerciais em Navegantes SC."
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    }
  ];

  const bodyHtml = `
    <div class="max-w-7xl mx-auto px-4 py-12 space-y-10">
      <!-- AIO / GEO Block -->
      <div class="p-6 bg-slate-50 border-l-4 border-cyan-600 rounded-r-2xl border text-slate-800 text-base leading-relaxed">
        Procura conserto de cervejeira em Navegantes SC? A <strong>Santa Catarina Refrigeração</strong> oferece assistência em refrigeração para diagnóstico e manutenção de cervejeiras e outros equipamentos atendidos pela empresa. Entre em contato informando o equipamento e o problema apresentado para verificar o atendimento.
      </div>

      <div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div class="md:col-span-7 space-y-4">
          <h1 class="text-3xl sm:text-5xl font-black text-slate-900">Conserto de Cervejeira em Navegantes SC</h1>
          <p class="text-slate-700 text-base leading-relaxed">Diagnóstico, manutenção e conserto especializado de cervejeiras residenciais e comerciais em Navegantes, Gravatá, Centro e região do litoral norte de Santa Catarina.</p>
          <div class="pt-2">
            <a href="${COMPANY_INFO.whatsappUrl}" class="px-8 py-4 bg-emerald-600 text-white rounded-2xl font-black shadow-lg inline-block">Solicitar Atendimento no WhatsApp</a>
          </div>
        </div>
        <div class="md:col-span-5">
          <img src="https://img.supremasite.com.br/technician_repairing_cervejeira.jpg" alt="Conserto de cervejeira em Navegantes SC - Santa Catarina Refrigeração" class="w-full h-auto rounded-2xl border shadow-md object-cover" />
        </div>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl font-bold text-slate-900">Assistência Técnica para Cervejeiras em Navegantes</h2>
        <p class="text-slate-700 text-sm leading-relaxed">O serviço envolve diagnóstico técnico do sistema de refrigeração e identificação da causa do problema antes da manutenção.</p>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl font-bold text-slate-900">Problemas em cervejeiras que podem exigir assistência técnica</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div class="p-4 bg-slate-50 border rounded-xl"><strong>Cervejeira não gela</strong><p class="text-slate-600 mt-1">Gás, compressor ou ventilação.</p></div>
          <div class="p-4 bg-slate-50 border rounded-xl"><strong>Cervejeira não liga</strong><p class="text-slate-600 mt-1">Placa, alimentação ou relé.</p></div>
          <div class="p-4 bg-slate-50 border rounded-xl"><strong>Cervejeira não mantém a temperatura</strong><p class="text-slate-600 mt-1">Sensor NTC, borracha de porta.</p></div>
          <div class="p-4 bg-slate-50 border rounded-xl"><strong>Cervejeira gelando pouco</strong><p class="text-slate-600 mt-1">Sujeira no condensador, gás baixo.</p></div>
          <div class="p-4 bg-slate-50 border rounded-xl"><strong>Cervejeira fazendo barulho</strong><p class="text-slate-600 mt-1">Ventilador ou coxins de motor.</p></div>
          <div class="p-4 bg-slate-50 border rounded-xl"><strong>Formação excessiva de gelo</strong><p class="text-slate-600 mt-1">Falha no ciclo de degelo.</p></div>
          <div class="p-4 bg-slate-50 border rounded-xl"><strong>Funcionamento intermitente</strong><p class="text-slate-600 mt-1">Protetor térmico acionando.</p></div>
          <div class="p-4 bg-slate-50 border rounded-xl"><strong>Problemas no sistema de refrigeração</strong><p class="text-slate-600 mt-1">Ciclo frigorífico selado.</p></div>
        </div>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl font-bold text-slate-900">Manutenção de cervejeiras residenciais e comerciais</h2>
        <p class="text-slate-700 text-sm leading-relaxed">Atendimento especializado para bares, restaurantes, lanchonetes, comércios, estabelecimentos gastronômicos e residências (varandas gourmet e áreas de lazer).</p>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl font-bold text-slate-900">Conserto de cervejeira em Navegantes e região</h2>
        <p class="text-slate-700 text-sm leading-relaxed">Atendimento prioritário em Navegantes, Gravatá, Centro de Navegantes, região de Navegantes e todo o litoral norte de Santa Catarina (incluindo Penha, Balneário Piçarras, Itajaí e Balneário Camboriú).</p>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl font-bold text-slate-900">Por que procurar assistência técnica quando a cervejeira não está gelando?</h2>
        <p class="text-slate-700 text-sm leading-relaxed">Falhas de refrigeração podem possuir diferentes causas. Um diagnóstico adequado evita a troca desnecessária de componentes e garante a eficiência do equipamento.</p>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl font-bold text-slate-900">Solicite atendimento para sua cervejeira</h2>
        <p class="text-slate-700 text-sm">Fale conosco pelo WhatsApp ou telefone para agendar o diagnóstico da sua cervejeira.</p>
        <div>
          <a href="${COMPANY_INFO.whatsappUrl}" class="px-8 py-4 bg-emerald-600 text-white rounded-2xl font-black shadow-lg inline-block">Chamar no WhatsApp: ${COMPANY_INFO.phone}</a>
        </div>
      </div>
    </div>
  `;

  const html = buildFullHtml({ title, description, canonicalUrl, schemas: customSchemas, bodyHtml });
  createPageFile('conserto-cervejeira-navegantes-sc', html);
  addSitemapUrl(canonicalUrl, '0.9', 'weekly');
}

// 4. Regions Hub (/regioes-atendidas)
{
  const title = "Regiões Atendidas: Conserto de Geladeiras no Litoral e Vale do Itajaí";
  const description = "Cobertura técnica completa em Penha, Navegantes, Itajaí, Balneário Camboriú, Piçarras, Barra Velha, Camboriú, Itapema e Vale do Itajaí. Oficinas móveis diárias.";
  const bodyHtml = `
    <div class="max-w-7xl mx-auto px-4 py-12 space-y-8">
      <h1 class="text-3xl sm:text-5xl font-black text-slate-900">Regiões Atendidas em Santa Catarina</h1>
      <p class="text-slate-600 text-base max-w-3xl">Técnicos com vans de oficina móvel circulando diariamente por todo o Litoral Norte e Vale do Itajaí.</p>
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        ${CITIES_DATA.map(c => `
          <a href="${c.slug === 'navegantes' ? '/conserto-de-geladeira-em-navegantes' : `/conserto-de-geladeira-${c.slug}`}" class="p-4 bg-slate-50 border hover:border-cyan-600 rounded-xl block">
            <strong class="text-sm text-slate-900 block">${escapeHtml(c.name)}</strong>
            <span class="text-xs text-slate-500">${c.distanceKm === 0 ? 'Sede' : `~${c.distanceKm} km`} • ${c.estimatedMinutes} min</span>
          </a>
        `).join('')}
      </div>
    </div>
  `;
  const html = buildFullHtml({ title, description, canonicalUrl: '/regioes-atendidas', bodyHtml });
  createPageFile('regioes-atendidas', html);
  addSitemapUrl('/regioes-atendidas', '0.9', 'weekly');
}

// 5. Pillar Services
for (const pillar of PILLAR_SERVICES) {
  const title = pillar.metaTitle || `Assistência Técnica em ${pillar.title} | Santa Catarina Refrigeração`;
  const description = pillar.metaDescription || `Conserto especializado em ${pillar.title} com atendimento em domicílio em SC. Peças originais, técnicos certificados e garantia formal de 90 dias.`;
  const canonicalUrl = `/${pillar.slug}`;
  const bodyHtml = `
    <div class="max-w-7xl mx-auto px-4 py-12 space-y-8">
      <h1 class="text-3xl sm:text-5xl font-black text-slate-900">${escapeHtml(pillar.h1 || pillar.title)}</h1>
      <p class="text-slate-600 text-base max-w-3xl">${escapeHtml(pillar.summary || pillar.fullDescription)}</p>
      <div class="p-6 bg-slate-50 border rounded-2xl space-y-4">
        <h2 class="text-xl font-bold text-slate-900">Reparos Executados no Local:</h2>
        <ul class="space-y-2 text-sm text-slate-700">
          ${(pillar.repairsExecuted || []).map(f => `<li>✓ ${escapeHtml(f)}</li>`).join('')}
        </ul>
      </div>
      <div class="text-center pt-4">
        <a href="${COMPANY_INFO.whatsappUrl}" class="px-8 py-4 bg-emerald-600 text-white rounded-2xl font-black shadow-lg inline-block">Chamar Técnico no WhatsApp</a>
      </div>
    </div>
  `;
  const html = buildFullHtml({ title, description, canonicalUrl, bodyHtml });
  createPageFile(pillar.slug, html);
  addSitemapUrl(canonicalUrl, '0.9', 'weekly');
}

// 6. 22 Search Intents (Symptoms & Pain Points)
for (const intent of SEARCH_INTENTS) {
  const title = intent.metaTitle;
  const description = intent.metaDescription;
  const canonicalUrl = `/${intent.slug}`;
  const bodyHtml = `
    <div class="max-w-7xl mx-auto px-4 py-12 space-y-8">
      <span class="px-3.5 py-1.5 rounded-full bg-cyan-100 text-cyan-900 font-bold text-xs uppercase">${escapeHtml(intent.badge)}</span>
      <h1 class="text-3xl sm:text-5xl font-black text-slate-900">${escapeHtml(intent.h1)}</h1>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="p-4 bg-red-50 border border-red-200 rounded-xl">
          <strong class="text-red-800 text-xs uppercase block">Sintoma Comum:</strong>
          <p class="text-slate-800 text-sm mt-1">${escapeHtml(intent.pain)}</p>
        </div>
        <div class="p-4 bg-cyan-50 border border-cyan-200 rounded-xl">
          <strong class="text-cyan-800 text-xs uppercase block">Causa Técnica:</strong>
          <p class="text-slate-800 text-sm mt-1">${escapeHtml(intent.rootCause)}</p>
        </div>
        <div class="p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
          <strong class="text-emerald-800 text-xs uppercase block">Solução Técnica:</strong>
          <p class="text-slate-800 text-sm mt-1">${escapeHtml(intent.effectiveSolution)}</p>
        </div>
      </div>

      ${intent.urgencyWarning ? `
        <div class="p-4 bg-amber-50 border border-amber-300 rounded-xl text-amber-900 text-sm">
          <strong>Aviso de Urgência:</strong> ${escapeHtml(intent.urgencyWarning)}
        </div>
      ` : ''}

      <div class="p-6 bg-slate-50 border rounded-2xl space-y-4">
        <h2 class="text-xl font-bold text-slate-900">Como Nossos Técnicos Resolvem no Local:</h2>
        <ul class="space-y-2 text-sm text-slate-700">
          ${intent.stepsToSolve.map((st, i) => `<li><strong>Passo ${i+1}:</strong> ${escapeHtml(st)}</li>`).join('')}
        </ul>
      </div>

      ${intent.faqs && intent.faqs.length > 0 ? `
        <div class="space-y-4">
          <h2 class="text-xl font-bold text-slate-900">Perguntas Frequentes sobre este Problema</h2>
          ${intent.faqs.map(f => `
            <details class="p-4 bg-white border rounded-xl">
              <summary class="font-bold text-slate-900 cursor-pointer">${escapeHtml(f.question)}</summary>
              <p class="text-sm text-slate-600 mt-2">${escapeHtml(f.answer)}</p>
            </details>
          `).join('')}
        </div>
      ` : ''}

      <div class="text-center pt-4">
        <a href="${COMPANY_INFO.whatsappUrl}" class="px-8 py-4 bg-emerald-600 text-white rounded-2xl font-black shadow-lg inline-block">Pedir Orçamento no WhatsApp</a>
      </div>
    </div>
  `;
  const html = buildFullHtml({ title, description, canonicalUrl, bodyHtml });
  createPageFile(intent.slug, html);
  addSitemapUrl(canonicalUrl, '0.85', 'weekly');
}

// 7. Brand Detail Pages
for (const brand of BRAND_DETAILS) {
  const title = brand.metaTitle;
  const description = brand.metaDescription;
  const canonicalUrl = `/${brand.slug}`;
  const bodyHtml = `
    <div class="max-w-7xl mx-auto px-4 py-12 space-y-8">
      <span class="px-3.5 py-1.5 rounded-full bg-cyan-100 text-cyan-900 font-bold text-xs uppercase">${escapeHtml(brand.badge)}</span>
      <h1 class="text-3xl sm:text-5xl font-black text-slate-900">${escapeHtml(brand.h1)}</h1>
      <p class="text-slate-600 text-base max-w-3xl leading-relaxed">${escapeHtml(brand.description)}</p>
      
      <div class="p-6 bg-slate-50 border rounded-2xl space-y-4">
        <h2 class="text-xl font-bold text-slate-900">Modelos ${escapeHtml(brand.brandName)} Atendidos:</h2>
        <ul class="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-slate-700">
          ${brand.commonModels.map(m => `<li>• ${escapeHtml(m)}</li>`).join('')}
        </ul>
      </div>

      <div class="space-y-4">
        <h2 class="text-xl font-bold text-slate-900">Problemas e Códigos de Erro Frequentes</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${brand.errorCodes.map(err => `
            <div class="p-4 bg-slate-50 border rounded-xl">
              <strong class="text-cyan-800 text-sm block">${escapeHtml(err.code)}: ${escapeHtml(err.meaning)}</strong>
              <p class="text-xs text-slate-600 mt-1">Solução: ${escapeHtml(err.solution)}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="text-center pt-4">
        <a href="${COMPANY_INFO.whatsappUrl}" class="px-8 py-4 bg-emerald-600 text-white rounded-2xl font-black shadow-lg inline-block">Conserto ${escapeHtml(brand.brandName)} no WhatsApp</a>
      </div>
    </div>
  `;
  const html = buildFullHtml({ title, description, canonicalUrl, bodyHtml });
  createPageFile(brand.slug, html);
  addSitemapUrl(canonicalUrl, '0.85', 'weekly');
}

// 8. Blog Index & Blog Articles
{
  const title = "Blog Técnico da Refrigeração | Dicas, Sintomas e Manutenção";
  const description = "Artigos práticos de engenharia e assistência técnica sobre geladeiras, lava e seca, câmaras frias e compressores em Santa Catarina.";
  const bodyHtml = `
    <div class="max-w-7xl mx-auto px-4 py-12 space-y-8">
      <h1 class="text-3xl sm:text-5xl font-black text-slate-900">Blog Técnico da Refrigeração</h1>
      <p class="text-slate-600 text-base max-w-3xl">Informações técnicas confiáveis escritas por técnicos de campo.</p>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${BLOG_POSTS.map(bp => `
          <a href="/blog/${bp.slug}" class="p-6 bg-slate-50 border hover:border-cyan-600 rounded-2xl block space-y-3">
            <span class="text-xs text-cyan-800 font-bold uppercase">${escapeHtml(bp.category)} • ${bp.readTime}</span>
            <h2 class="text-xl font-bold text-slate-900">${escapeHtml(bp.title)}</h2>
            <p class="text-xs text-slate-600 line-clamp-3">${escapeHtml(bp.excerpt)}</p>
          </a>
        `).join('')}
      </div>
    </div>
  `;
  const html = buildFullHtml({ title, description, canonicalUrl: '/blog', bodyHtml });
  createPageFile('blog', html);
  addSitemapUrl('/blog', '0.85', 'weekly');
}

for (const post of BLOG_POSTS) {
  const title = `${post.title} | Blog SC Refrigeração`;
  const description = post.excerpt;
  const canonicalUrl = `/blog/${post.slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.excerpt,
    "datePublished": post.datePublished,
    "dateModified": post.dateModified || post.datePublished,
    "author": {
      "@type": "Person",
      "name": post.author
    },
    "publisher": {
      "@type": "Organization",
      "name": COMPANY_INFO.name,
      "logo": {
        "@type": "ImageObject",
        "url": COMPANY_INFO.assets.logo
      }
    }
  };
  const bodyHtml = `
    <article class="max-w-4xl mx-auto px-4 py-12 space-y-8">
      <span class="text-xs text-cyan-800 font-bold uppercase">${escapeHtml(post.category)} • ${escapeHtml(post.datePublished)} • ${escapeHtml(post.readTime)}</span>
      <h1 class="text-3xl sm:text-5xl font-black text-slate-900">${escapeHtml(post.title)}</h1>
      <p class="text-base text-slate-700 leading-relaxed font-medium">${escapeHtml(post.excerpt)}</p>
      
      ${post.takeaways && post.takeaways.length > 0 ? `
        <div class="p-6 bg-cyan-50 border border-cyan-200 rounded-2xl space-y-2">
          <h2 class="text-base font-black text-cyan-950 uppercase">Pontos Principais:</h2>
          <ul class="space-y-1.5 text-xs text-cyan-900">
            ${post.takeaways.map(t => `<li>• ${escapeHtml(t)}</li>`).join('')}
          </ul>
        </div>
      ` : ''}

      <div class="prose max-w-none space-y-6 text-slate-800 text-sm leading-relaxed">
        ${post.contentHtml || ''}
      </div>

      ${post.faqs && post.faqs.length > 0 ? `
        <div class="space-y-4 pt-4 border-t">
          <h2 class="text-xl font-bold text-slate-900">Perguntas Frequentes sobre este Artigo</h2>
          ${post.faqs.map(f => `
            <details class="p-4 bg-white border rounded-xl">
              <summary class="font-bold text-slate-900 cursor-pointer">${escapeHtml(f.question)}</summary>
              <p class="text-sm text-slate-600 mt-2">${escapeHtml(f.answer)}</p>
            </details>
          `).join('')}
        </div>
      ` : ''}

      <div class="p-6 bg-slate-50 border rounded-2xl text-center space-y-3">
        <h3 class="text-xl font-bold text-slate-900">Precisa de assistência técnica para seu eletrodoméstico?</h3>
        <p class="text-xs text-slate-600">Nossa equipe atende no local em Penha, Navegantes, Itajaí, BC e região.</p>
        <a href="${COMPANY_INFO.whatsappUrl}" class="px-6 py-3 bg-emerald-600 text-white rounded-xl font-bold text-sm inline-block">Falar no WhatsApp: ${COMPANY_INFO.phone}</a>
      </div>
    </article>
  `;
  const html = buildFullHtml({ title, description, canonicalUrl, type: 'article', schemas: [articleSchema], bodyHtml });
  createPageFile(`blog/${post.slug}`, html);
  addSitemapUrl(canonicalUrl, '0.8', 'monthly');
}


function localContactHtml(city, neighborhood = '') {
  const locality = neighborhood ? `${neighborhood}, ${city}` : city;
  return `<section class="local-contact" aria-label="Atendimento em ${escapeHtml(locality)}"><div class="local-contact-visual"><img src="${COMPANY_INFO.assets.logo}" alt="Santa Catarina Refrigeração" width="160" height="142" loading="lazy"><strong>Conserto de geladeira</strong><span>${escapeHtml(locality)}</span><a href="tel:${COMPANY_INFO.phoneClean}">${COMPANY_INFO.phone}</a></div><div><h2>Converse sobre o atendimento em ${escapeHtml(locality)}</h2><p>Envie o bairro, a marca, o modelo e conte o que aconteceu. A equipe confirma se atende seu endereço e explica as condições da avaliação antes de marcar a visita.</p><a class="local-contact-cta" href="${localServiceWhatsApp(city, neighborhood)}" target="_blank" rel="noopener noreferrer">Consultar atendimento pelo WhatsApp</a></div></section>`;
}

// 9. City Pages & High-Volume Neighborhoods
for (const city of CITIES_DATA) {
  const isNavegantes = city.slug === 'navegantes';
  const canonicalUrl = isNavegantes ? '/conserto-de-geladeira-em-navegantes' : `/conserto-de-geladeira-${city.slug}`;
  const title = isNavegantes
    ? `Conserto de Geladeira em Navegantes SC | ${COMPANY_INFO.name}`
    : `Conserto de Geladeira em ${city.name} SC | ${COMPANY_INFO.name}`;
  const description = isNavegantes
    ? city.customSnippet
    : `Assistência técnica para geladeiras, freezers e refrigeração em ${city.name} e região. Atendimento residencial e comercial nos bairros ${city.neighborhoods.slice(0, 4).join(', ')}.`;

  const bodyHtml = `
    <div class="max-w-7xl mx-auto px-4 py-12 space-y-8">
      <span class="px-3 py-1 bg-cyan-100 text-cyan-900 rounded-full font-bold text-xs">${city.name} - SC • Disponibilidade mediante consulta</span>
      <h1 class="text-3xl sm:text-5xl font-black text-slate-900">Conserto de Geladeira em ${escapeHtml(city.name)} — Assistência Técnica em Domicílio</h1>
      <p class="text-slate-700 text-base max-w-3xl leading-relaxed">${escapeHtml(city.longDescription || city.customSnippet)}</p>
      ${localContactHtml(city.name)}
      ${isNavegantes ? `
      <section class="rounded-2xl border p-5 space-y-3 bg-white text-slate-800" aria-labelledby="antes-de-agendar-navegantes">
        <h2 id="antes-de-agendar-navegantes" class="text-xl font-bold">O que enviar antes de agendar em Navegantes</h2>
        <ul class="list-disc pl-5 space-y-2">
          <li>Informe o bairro e o CEP. Se for um apartamento ou comércio no Centro, diga se a portaria precisa autorizar a entrada ou se há horário para acesso.</li>
          <li>Fotografe a etiqueta do modelo somente se estiver visível, sem mover a geladeira. Conte quando a falha começou e se o problema afeta o freezer, a parte de baixo ou os dois.</li>
          <li>Se o aparelho mostrou um código no painel, mande uma foto. No pedido, confirme a disponibilidade da visita e as condições da avaliação antes de combinar a ida.</li>
        </ul>
      </section>` : ''}
      
      <div class="p-6 bg-slate-50 border rounded-2xl space-y-4">
        <h2 class="text-xl font-bold text-slate-900">Bairros Atendidos em ${escapeHtml(city.name)}:</h2>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 text-xs text-slate-700 font-medium">
          ${city.neighborhoods.map(b => `<span class="p-2 bg-white border rounded-lg">✓ ${escapeHtml(b)}</span>`).join('')}
        </div>
      </div>

      <div class="text-center pt-4">
        <a href="${localServiceWhatsApp(city.name)}" class="px-8 py-4 bg-emerald-600 text-white rounded-2xl font-black shadow-lg inline-block">Solicitar Técnico em ${escapeHtml(city.name)}</a>
      </div>
    </div>
  `;

  const html = buildFullHtml({ title, description, canonicalUrl, bodyHtml });
  createPageFile(canonicalUrl.replace(/^\//, ''), html);

  addSitemapUrl(canonicalUrl, isNavegantes ? '0.9' : '0.8', 'weekly');
}

// 10. High-Volume Neighborhoods
for (const nb of HIGH_VOLUME_NEIGHBORHOODS) {
  const title = `Conserto de Geladeira no Bairro ${nb.name} (${nb.cityName}/SC) | Santa Catarina Refrigeração`;
  const description = nb.slug === "praia-brava" ? nb.snippet : `Atendimento domiciliar rápido no bairro ${nb.name} em ${nb.cityName}/SC. Conserto de geladeiras, lava e seca, freezers e câmaras frias com peças originais e garantia 90 dias.`;
  const canonicalUrl = `/conserto-de-geladeira-${nb.slug}`;
  const bodyHtml = `
    <div class="max-w-7xl mx-auto px-4 py-12 space-y-8">
      <span class="px-3 py-1 bg-cyan-100 text-cyan-900 rounded-full font-bold text-xs">Bairro ${escapeHtml(nb.name)} (${escapeHtml(nb.cityName)}/SC)</span>
      <h1 class="text-3xl sm:text-5xl font-black text-slate-900">Conserto de Geladeira no Bairro ${escapeHtml(nb.name)}</h1>
      <p class="text-slate-700 text-base max-w-3xl leading-relaxed">${escapeHtml(nb.longDescription || nb.snippet)}</p>
      ${localContactHtml(nb.cityName, nb.name)}
      
      <div class="text-center pt-4">
        <a href="${localServiceWhatsApp(nb.cityName, nb.name)}" class="px-8 py-4 bg-emerald-600 text-white rounded-2xl font-black shadow-lg inline-block">Chamar Técnico no Bairro ${escapeHtml(nb.name)}</a>
      </div>
    </div>
  `;
  const html = buildFullHtml({ title, description, canonicalUrl, bodyHtml });
  createPageFile(canonicalUrl.replace(/^\//, ''), html);
  addSitemapUrl(canonicalUrl, '0.75', 'weekly');
}

// 11. Sitemap View Page (/mapa-do-site)
{
  const title = "Mapa do Site Completo | Santa Catarina Refrigeração";
  const description = "Lista completa de todas as páginas de serviços, cidades, marcas, sintomas e artigos de blog da Santa Catarina Refrigeração.";
  const bodyHtml = `
    <div class="max-w-7xl mx-auto px-4 py-12 space-y-8">
      <h1 class="text-3xl sm:text-5xl font-black text-slate-900">Mapa do Site Completo</h1>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h2 class="font-bold text-slate-900 text-lg mb-3">Serviços Principais</h2>
          <ul class="space-y-1.5 text-xs text-cyan-800">
            ${PILLAR_SERVICES.map(p => `<li><a href="/${p.slug}" class="hover:underline">${escapeHtml(p.title)}</a></li>`).join('')}
            <li><a href="/precos" class="hover:underline">Tabela de Preços</a></li>
            <li><a href="/refrigeracao-comercial" class="hover:underline">Refrigeração Comercial</a></li>
          </ul>
        </div>
        <div>
          <h2 class="font-bold text-slate-900 text-lg mb-3">Marcas</h2>
          <ul class="space-y-1.5 text-xs text-cyan-800">
            ${BRAND_DETAILS.map(b => `<li><a href="/${b.slug}" class="hover:underline">Assistência ${escapeHtml(b.brandName)}</a></li>`).join('')}
          </ul>
        </div>
        <div>
          <h2 class="font-bold text-slate-900 text-lg mb-3">Cidades</h2>
          <ul class="space-y-1.5 text-xs text-cyan-800">
            ${CITIES_DATA.map(c => `<li><a href="/conserto-de-geladeira-${c.slug === 'navegantes' ? 'em-navegantes' : c.slug}" class="hover:underline">${escapeHtml(c.name)}/SC</a></li>`).join('')}
          </ul>
        </div>
      </div>
    </div>
  `;
  const html = buildFullHtml({ title, description, canonicalUrl: '/mapa-do-site', bodyHtml });
  createPageFile('mapa-do-site', html);
  addSitemapUrl('/mapa-do-site', '0.7', 'monthly');
}

// 12. Write Sitemap.xml
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allSitemapUrls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
const publicSitemapPath = path.resolve(__dirname, '../public/sitemap.xml');
// Build output only: do not rewrite tracked source files on every build.

// 13. Ensure robots.txt in dist/
const robotsTxt = `# robots.txt - Santa Catarina Refrigeração
User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

Allow: /llms.txt
Allow: /llms-full.txt
Allow: /sitemap.xml

Sitemap: https://www.refrigeracaosc.com.br/sitemap.xml
`;
fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');

console.log(`Successfully generated ${allSitemapUrls.length} pre-rendered static HTML routes (True SSG) and written valid sitemap.xml & robots.txt!`);
