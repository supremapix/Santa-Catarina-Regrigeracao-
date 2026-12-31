export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  datePublished: string;
  dateModified: string;
  readTime: string;
  author: string;
  excerpt: string;
  contentHtml: string;
  takeaways: string[];
  faqs: { question: string; answer: string }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "cervejeira-congelando-bebidas",
    title: "Cervejeira congelando as bebidas: causas e como regular sem perder produto",
    metaTitle: "Cervejeira Congelando as Bebidas: Causas e Ajuste | SC Refrigeração",
    metaDescription: "A cervejeira do bar, do mercado ou da conveniência está congelando as garrafas e estourando latas? Veja as causas — controlador desregulado, sensor fora do lugar, compressor sem pausa — e o que fazer antes de perder mais produto em Navegantes e região.",
    category: "Refrigeração Comercial",
    datePublished: "2026-12-31",
    dateModified: "2026-12-31",
    readTime: "7 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Cervejeira boa demais também é problema: garrafa estourada, lata congelada e cliente reclamando. Na maioria das vezes é ajuste ou sensor — mas insistir com o equipamento congelando pode queimar o compressor. Veja a ordem certa de diagnóstico.",
    takeaways: [
      "Anote a temperatura real com um termômetro entre as garrafas: o display pode marcar certo enquanto o interior está bem abaixo do ponto de congelamento.",
      "Sensor de temperatura fora do lugar ou encostado na serpentina faz o controlador 'achar' que está quente e mandar o compressor trabalhar sem pausa.",
      "Tire as garrafas encostadas no fundo e nas saídas de ar: o ar sai abaixo de zero e congela primeiro o que está no caminho dele.",
      "Garrafa ou lata já congelada não deve ir para o cliente e pode estourar ao descongelar; separe o produto atingido e não force a porta se ela estiver travada pelo gelo."
    ],
    faqs: [
      { question: "Qual é a temperatura certa da cervejeira?", answer: "Cervejeiras trabalham em geral entre -6 °C e 0 °C, conforme o modelo e a bebida — cerveja costuma ser servida bem gelada, mas abaixo do ponto certo ela congela dentro da garrafa e da lata. O valor exato de ajuste está no manual do equipamento; o importante é medir a temperatura real entre os produtos, e não confiar só no display." },
      { question: "Por que a cervejeira congela só as garrafas do fundo?", answer: "Porque o ar frio sai por ali bem abaixo de zero e perde força ao circular. Garrafas encostadas no fundo ou bloqueando as saídas de ar ficam no caminho direto desse ar e congelam primeiro, enquanto as da frente ficam no ponto. Reorganizar a carga, sem encostar no fundo e sem lotar as prateleiras, costuma resolver esse caso." },
      { question: "Cerveja que congelou na garrafa pode ser vendida depois de descongelar?", answer: "Não é o recomendado. O congelamento altera sabor e gás da cerveja, pode trincar a garrafa e estourar a lata, e o produto descongelado perde qualidade. O prejuízo de separar as unidades atingidas é menor do que o de servir bebida ruim ou ter uma garrafa estourando na mão do cliente." },
      { question: "Vocês consertam cervejeira que está congelando tudo?", answer: "Sim. A Santa Catarina Refrigeração regula e conserta cervejeiras e refrigeração comercial em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados." }
    ],
    contentHtml: `
      <p><img src="/images/blog/cervejeira-congelando-bebidas.svg" alt="Técnico conferindo o controlador digital de cervejeira comercial com garrafas congeladas e cobertas de gelo em bar — Santa Catarina Refrigeração, Navegantes SC" width="1200" height="675" loading="lazy" style="width:100%;height:auto;border-radius:16px" /></p>
      <h2>Primeiro passo: meça a temperatura real, não a do display</h2>
      <p>O display mostra a leitura do sensor — e se o sensor está fora do lugar, a leitura mente. Deixe um termômetro alguns minutos entre as garrafas do meio da prateleira e compare com o que o painel indica. Anote os dois valores e desde quando as bebidas começaram a congelar. É o oposto do quadro da <a href="/blog/cervejeira-nao-gela-o-que-fazer">cervejeira que não gela</a>, mas o método de diagnóstico é o mesmo: medir antes de mexer.</p>
      <h2>Causa de ajuste 1: controlador desregulado ou no modo errado</h2>
      <p>É a causa mais comum. Alguém baixa o ajuste para 'gelar mais rápido' na hora do movimento e esquece de voltar, ou o controlador entra em modo de congelamento após queda de energia. Confira o setpoint no manual do modelo e volte ao valor recomendado para bebidas. Depois do ajuste, aguarde algumas horas e meça de novo entre as garrafas: cervejeira cheia demora a estabilizar, e ficar mudando o ajuste a cada meia hora impede o equipamento de se regular.</p>
      <h2>Causa de ajuste 2: carga encostada no fundo e saídas de ar bloqueadas</h2>
      <p>O ar que sai do evaporador está bem abaixo de zero. Garrafa encostada no fundo ou prateleira lotada bloqueando as saídas recebe esse ar direto e congela, mesmo com o ajuste correto. Reorganize a carga deixando espaço no fundo e nas laterais internas, sem empilhar garrafas sobre as saídas de ar. A mesma circulação que falta aqui é a que sobra no problema do <a href="/blog/expositor-de-bebidas-nao-gela">expositor de bebidas que não gela</a>: frio comercial é, antes de tudo, ar circulando do jeito certo.</p>
      <h2>Causa técnica 1: sensor fora do lugar e controlador com defeito</h2>
      <p>Sensor solto, fora do suporte ou encostado na serpentina lê a temperatura errada e manda o compressor trabalhar sem parar — a cervejeira congela tudo e a conta de luz sobe junto. Controlador eletrônico com relé colado produz o mesmo efeito: o compressor não desliga nem quando atinge o ponto. Os dois casos se confirmam com teste do sensor e do controlador, sem trocar peça por tentativa.</p>
      <h2>Causa técnica 2: compressor sem pausa e gelo no evaporador</h2>
      <p>Compressor que nunca desarma, além de congelar o produto, trabalha forçado e pode travar — o conserto mais caro do equipamento. Gelo acumulado no evaporador por falha de degelo também distorce a leitura do sensor e mantém o ciclo errado. Se a cervejeira congela mesmo com o ajuste no ponto recomendado e a carga organizada, a causa é técnica e insistir só aumenta o prejuízo, como explicamos em <a href="/blog/problemas-comuns-refrigeracao-comercial">problemas comuns em refrigeração comercial</a>.</p>
      <h2>O que fazer agora e o que informar à assistência</h2>
      <p>Volte o ajuste ao recomendado, reorganize a carga longe do fundo e das saídas de ar, separe as unidades já congeladas e meça a temperatura real após algumas horas. Se continuar congelando, chame a assistência informando a marca e o modelo da cervejeira, a temperatura medida e o valor do display. A Santa Catarina Refrigeração faz <a href="/conserto-de-camara-fria/">conserto de refrigeração comercial</a> em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados.</p>
    `
  },
  {
    slug: "maquina-de-lavar-nao-centrifuga",
    title: "Máquina de lavar não centrifuga: causas, do filtro entupido ao motor",
    metaTitle: "Máquina de Lavar Não Centrifuga: Causas e Conserto | SC Refrigeração",
    metaDescription: "A máquina de lavar enche, lava e drena, mas não centrifuga — ou nem drena e a roupa sai encharcada? Veja as causas mais comuns, do filtro da bomba entupido à trava da tampa, e quando chamar assistência em Navegantes e região.",
    category: "Lavanderia",
    datePublished: "2026-12-31",
    dateModified: "2026-12-31",
    readTime: "7 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Roupa encharcada no fim do ciclo quase sempre tem explicação simples: a máquina só centrifuga depois de drenar toda a água, e qualquer bloqueio nesse caminho cancela a centrifugação. Veja a ordem certa de verificação, do filtro ao motor.",
    takeaways: [
      "A máquina só entra em centrifugação depois de drenar: filtro da bomba entupido com moedas, fiapos e botões é a causa mais comum de roupa encharcada.",
      "Carga desbalanceada ou excesso de roupa pesada (tapete, edredom) faz a placa cancelar a centrifugação para proteger o conjunto.",
      "Trava da tampa ou da porta com defeito impede a centrifugação por segurança, mesmo com a lavagem normal.",
      "Não force ciclos repetidos de centrifugação com água no cesto: a bomba e o motor trabalham sobrecarregados e um reparo simples pode virar troca de componente."
    ],
    faqs: [
      { question: "Por que a máquina de lavar não centrifuga e a roupa sai molhada?", answer: "Na maioria dos casos, porque ela não conseguiu drenar toda a água antes: filtro da bomba entupido, mangueira de saída dobrada ou bomba de drenagem fraca. Sem drenar, a placa eletrônica cancela a centrifugação por segurança. Carga desbalanceada, trava da tampa com defeito e excesso de espuma produzem o mesmo sintoma." },
      { question: "Posso limpar o filtro da bomba de drenagem sozinho?", answer: "Nos modelos com filtro frontal acessível, sim: desligue a máquina da tomada, coloque uma bacia baixa e uma toalha embaixo, abra a portinhola e desrosqueie o filtro devagar, porque sai a água restante do cesto. Retire moedas, fiapos e objetos, lave o filtro e rosqueie de volta até o fim. Se o seu modelo não tem filtro acessível, a limpeza é interna e precisa de técnico." },
      { question: "Máquina que centrifuga às vezes e outras não: o que pode ser?", answer: "Intermitência costuma indicar carga desbalanceando em ciclos específicos (peças pesadas de um lado só), trava da tampa/porta com contato falhando ou bomba de drenagem no fim da vida, que drena devagar e às vezes não termina a tempo. Anote em quais programas e com que tipo de roupa acontece — esse padrão orienta o diagnóstico." },
      { question: "Vocês consertam máquina de lavar que não centrifuga?", answer: "Sim. A Santa Catarina Refrigeração conserta máquinas de lavar e lava e seca em domicílio em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados." }
    ],
    contentHtml: `
      <p><img src="/images/blog/maquina-de-lavar-nao-centrifuga.svg" alt="Técnico limpando o filtro da bomba de drenagem de máquina de lavar frontal com roupas molhadas no cesto — Santa Catarina Refrigeração, Navegantes SC" width="1200" height="675" loading="lazy" style="width:100%;height:auto;border-radius:16px" /></p>
      <h2>A regra que explica quase tudo: sem drenar, não centrifuga</h2>
      <p>A centrifugação é a etapa final e a mais exigente do ciclo. Por segurança, a máquina só gira o cesto em alta rotação depois de esvaziar a água — girar com água dentro forçaria motor, correia e rolamentos. Por isso, quando a roupa sai encharcada, a investigação começa pela drenagem, e não pelo motor. É o mesmo raciocínio do guia de <a href="/blog/lava-e-seca-vazando-agua-causas">lava e seca vazando água</a>: seguir a água conta a história do defeito.</p>
      <h2>Causa simples 1: filtro da bomba entupido e mangueira dobrada</h2>
      <p>Moedas, grampos, botões e fiapos acumulam no filtro da bomba de drenagem até a água sair devagar demais — ou nem sair. Mangueira de saída dobrada atrás da máquina, esmagada ou com a ponta mergulhada na água do ralo produz o mesmo bloqueio. Limpar o filtro (nos modelos com acesso frontal) e desdobrar a mangueira resolve a maior parte dos casos e faz parte da manutenção que evita também os <a href="/blog/codigos-de-erro-lava-e-seca-lg-samsung">códigos de erro de drenagem em lava e seca</a>.</p>
      <h2>Causa simples 2: carga desbalanceada e excesso de espuma</h2>
      <p>Uma peça pesada e encharcada — tapete, edredom, tênis — grudada de um lado só faz o cesto bater ao tentar centrifugar; o sensor cancela a etapa e tenta redistribuir a carga, às vezes sem sucesso. Sabão em excesso cria espuma que a bomba não vence e também atrasa a drenagem. Redistribua as peças, retire o item pesado para centrifugar separado e use a dose de sabão indicada pelo fabricante.</p>
      <h2>Causa técnica 1: bomba de drenagem fraca e trava da tampa</h2>
      <p>Bomba de drenagem no fim da vida faz barulho, drena devagar e falha de forma intermitente, até parar de vez. Já a trava da tampa (ou da porta, nos modelos frontais) é um interruptor de segurança: com o contato gasto, a máquina lava normalmente, mas nunca recebe a confirmação para centrifugar. São testes rápidos com instrumento, que separam componente barato de defeito maior.</p>
      <h2>Causa técnica 2: motor, correia, capacitor e placa</h2>
      <p>Correia gasta ou arrebentada, capacitor fraco e motor com defeito fazem o cesto não ganhar rotação mesmo com o cesto vazio de água; placa eletrônica com saída queimada nem comanda a centrifugação. Nesses casos a máquina costuma dar outros sinais — cheiro de queimado, ruído diferente ou código de erro no painel. O diagnóstico certo evita trocar a placa quando o problema era só a bomba, como orientamos em <a href="/blog/quando-chamar-assistencia-tecnica-refrigeracao">quando chamar a assistência técnica</a>.</p>
      <h2>O que fazer agora</h2>
      <p>Confira o filtro da bomba e a mangueira de saída, redistribua a carga e rode um ciclo curto de drenagem/centrifugação para testar. Se a máquina continuar sem centrifugar — principalmente com água parada no cesto, código de erro ou ruído novo — desligue da tomada e chame a assistência informando marca, modelo e em que etapa o ciclo para. A Santa Catarina Refrigeração atende em domicílio em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados. Para o sintoma irmão, veja também <a href="/blog/lava-e-seca-nao-seca-causas">lava e seca que não seca: causas</a>.</p>
    `
  },
  {
    slug: "expositor-de-bebidas-nao-gela",
    title: "Expositor de bebidas não gela: causas em mercados, bares e conveniências",
    metaTitle: "Expositor de Bebidas Não Gela: Causas e Conserto | SC Refrigeração",
    metaDescription: "Expositor de bebidas da conveniência, do bar ou do mercado não está gelando? Veja as causas mais comuns — porta e vedação, condensador sujo, ventilador parado e gás baixo — e quando chamar assistência em Navegantes e região.",
    category: "Refrigeração Comercial",
    datePublished: "2026-12-29",
    dateModified: "2026-12-29",
    readTime: "7 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Bebida morna no expositor é venda perdida na hora: o cliente pega, sente a temperatura e devolve na prateleira. Este guia separa o que a equipe confere em minutos do que é defeito técnico, na ordem certa de diagnóstico.",
    takeaways: [
      "Confirme a temperatura real com um segundo termômetro entre as garrafas: parte dos casos é sensor fora do lugar ou leitura errada do display.",
      "Porta de vidro que não fecha por completo e borracha de vedação gasta deixam o frio escapar o dia inteiro no expositor.",
      "Condensador sujo de poeira é a causa técnica mais comum em expositores de conveniência e bar — o equipamento perde força aos poucos.",
      "Não desligue e religue o expositor repetidamente para 'forçar': isso sobrecarrega o compressor e pode transformar um reparo simples em troca de motor."
    ],
    faqs: [
      { question: "Qual é a temperatura certa do expositor de bebidas?", answer: "Expositores de bebidas trabalham em geral entre 2 °C e 8 °C, conforme a bebida e o modelo do equipamento. O termômetro deve ficar entre os produtos, e não encostado na saída de ar frio, para a leitura representar a temperatura real das garrafas e latas." },
      { question: "Expositor de bebidas não gela: o que conferir primeiro?", answer: "Confira se a porta de vidro fecha por completo e se a borracha veda em todo o contorno, se as bebidas não estão bloqueando as saídas de ar internas, se a grade do condensador não está coberta de poeira ou caixas e se o equipamento tem respiro ao redor, sem ficar encostado na parede." },
      { question: "Limpar o condensador resolve expositor que gela pouco?", answer: "Em muitos casos, sim: o condensador coberto de poeira não dissipa o calor e o sistema perde rendimento, principalmente nos dias quentes. A limpeza deve ser feita com o equipamento desligado e sem molhar partes elétricas; se a temperatura não normalizar depois, a causa é outra e precisa de técnico." },
      { question: "Vocês consertam expositor de bebidas comercial?", answer: "Sim. A Santa Catarina Refrigeração faz conserto e manutenção de expositor de bebidas e expositor refrigerado em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados." }
    ],
    contentHtml: `
      <p><img src="/images/blog/expositor-de-bebidas-nao-gela.svg" alt="Técnico medindo com termômetro digital a temperatura de expositor de bebidas de conveniência que não gela — Santa Catarina Refrigeração, Navegantes SC" width="1200" height="675" loading="lazy" style="width:100%;height:auto;border-radius:16px" /></p>
      <h2>Primeiro passo: confirme a temperatura de verdade</h2>
      <p>Antes de mexer no equipamento, confirme a leitura. Display marcando frio não garante bebida gelada: sensor solto ou encostado na saída de ar marca menos do que a temperatura real dos produtos. Deixe um segundo termômetro alguns minutos entre as garrafas do meio da prateleira e compare. Anote o valor e o horário — essa informação orienta o técnico e ajuda a decidir se as bebidas ainda podem ser vendidas. O raciocínio é o mesmo do guia de <a href="/blog/balcao-frigorifico-nao-gela">balcão frigorífico que não gela</a>.</p>
      <h2>Causa operacional 1: porta, vedação e reposição quente</h2>
      <p>O expositor de bebidas abre dezenas de vezes por dia. Porta que não fecha por completo por dobradiça cansada, borracha de vedação rasgada ou garrafas travando o fechamento deixam o frio escapar sem parar. Some-se a reposição feita com bebida quente, em grande volume, bem na hora de pico: o equipamento leva horas para recuperar a temperatura e parece 'fraco', quando na verdade foi sobrecarregado. Faça o teste da folha de papel na vedação em vários pontos e reponha em volumes menores ao longo do dia.</p>
      <h2>Causa operacional 2: circulação de ar bloqueada e condensador sufocado</h2>
      <p>Dentro do expositor, o ar frio precisa circular: prateleiras lotadas até encostar no fundo e nas saídas de ar quebram essa circulação e criam pontos quentes. Fora, o quadro se repete — expositor encostado na parede, com caixas e engradados cobrindo a grade inferior, trabalha sufocado. Afastar obstáculos, garantir respiro ao redor do motor e incluir a limpeza do condensador na rotina evitam a maioria das perdas graduais de rendimento, parte da <a href="/blog/manutencao-preventiva-camara-fria">manutenção preventiva</a> que recomendamos para todo o frio comercial.</p>
      <h2>Causa técnica 1: ventilador parado e evaporador com gelo</h2>
      <p>Ventilador interno parado faz o expositor gelar só perto da serpentina e deixar as bebidas da frente mornas; ventilador do condensador parado faz a temperatura subir em todo o equipamento. Já o evaporador coberto de gelo — por falha do degelo ou infiltração de ar úmido pela vedação — isola a troca de calor. Gelo visível em bloco atrás das prateleiras é sinal de causa técnica, como detalhamos em <a href="/blog/problemas-comuns-refrigeracao-comercial">problemas comuns em refrigeração comercial</a>.</p>
      <h2>Causa técnica 2: gás baixo, compressor cansado e controlador</h2>
      <p>Vazamento lento de gás refrigerante faz o expositor perder força semana após semana, até não vencer o calor do dia. Compressor com rendimento baixo, capacitor fraco e controlador eletrônico desregulado completam o quadro. Esses itens se confirmam com instrumentos — pressão do sistema e corrente do compressor — e não por tentativa: trocar peça no escuro costuma sair mais caro que o diagnóstico certo.</p>
      <h2>Quando chamar a assistência e o que informar</h2>
      <p>Chame a assistência se, depois das verificações de porta, vedação, circulação e condensador, a temperatura não baixar em 1 a 2 horas, se houver gelo em bloco, ruído novo ou o compressor trabalhando sem parar. Informe o tipo de expositor, a temperatura atual e a normal e o horário em que percebeu. A Santa Catarina Refrigeração faz <a href="/conserto-de-camara-fria/">conserto de refrigeração comercial</a> em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados.</p>
    `
  },
  {
    slug: "geladeira-motor-muito-quente",
    title: "Motor da geladeira muito quente: quando é normal e quando é defeito",
    metaTitle: "Motor da Geladeira Muito Quente: Causas e Riscos | SC Refrigeração",
    metaDescription: "O motor (compressor) da sua geladeira está esquentando demais? Entenda até onde o calor é normal, as causas do superaquecimento — condensador sujo, falta de respiro e compressor cansado — e o risco de queimar o motor. Atendimento em Navegantes e região.",
    category: "Diagnóstico & Dicas",
    datePublished: "2026-12-29",
    dateModified: "2026-12-29",
    readTime: "7 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Compressor trabalha quente por natureza — mas tem um limite. Quando o motor esquenta a ponto de desarmar o protetor térmico, a geladeira entra em liga e desliga e o risco é queimar o compressor. Veja como separar o calor normal do superaquecimento.",
    takeaways: [
      "É normal o compressor ficar morno a quente ao toque durante o trabalho; o sinal de alerta é ele desarmar, desligar com estalo e a geladeira perder frio.",
      "Condensador e grade traseira cobertos de poeira e gordura são a causa mais comum de superaquecimento — o calor não tem para onde sair.",
      "Falta de respiro ao redor da geladeira e porta que não veda fazem o motor trabalhar sem descanso e aquecer além do normal.",
      "Se o motor está quente a ponto de não conseguir manter a mão sobre ele e a geladeira desliga sozinha, desligue da tomada e chame a assistência: insistir pode queimar o compressor."
    ],
    faqs: [
      { question: "É normal o motor da geladeira esquentar?", answer: "Sim, até certo ponto. O compressor comprime o gás refrigerante e esse trabalho gera calor: a carcaça do motor fica morna a quente durante o funcionamento, e as laterais de muitos modelos também aquecem porque é por ali que o calor sai. O que não é normal é o aquecimento vir acompanhado de desligamentos, estalos do protetor térmico e perda de frio." },
      { question: "Motor da geladeira muito quente pode queimar?", answer: "Pode. O compressor tem um protetor térmico que o desliga quando a temperatura passa do limite, justamente para não queimar. Se a causa do superaquecimento continua — condensador sujo, falta de ventilação ou desgaste interno — o ciclo de aquecer e desarmar se repete até o motor travar ou queimar, o conserto mais caro de uma geladeira." },
      { question: "O que posso conferir antes de chamar o técnico?", answer: "Confira se há respiro ao redor da geladeira (afastada da parede, sem nada cobrindo a grade traseira ou o motor), limpe a poeira da grade e do condensador com ela desligada, veja se a borracha da porta veda bem e se o termostato não está no máximo sem necessidade. Se mesmo assim o motor continuar superaquecendo, a causa é técnica." },
      { question: "Vocês consertam geladeira com motor esquentando demais?", answer: "Sim. A Santa Catarina Refrigeração diagnostica o superaquecimento — ventilação, condensador, protetor, relé e compressor — e conserta geladeiras em domicílio em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados." }
    ],
    contentHtml: `
      <p><img src="/images/blog/geladeira-motor-muito-quente.svg" alt="Técnico medindo com termômetro infravermelho a temperatura do compressor de geladeira com motor muito quente — Santa Catarina Refrigeração, Navegantes SC" width="1200" height="675" loading="lazy" style="width:100%;height:auto;border-radius:16px" /></p>
      <h2>Até onde o calor do compressor é normal</h2>
      <p>O compressor é o motor da geladeira: ele comprime o gás e faz o frio circular, e esse trabalho gera calor. Por isso a carcaça do motor fica morna a quente enquanto ele trabalha, e em muitos modelos as laterais do gabinete também aquecem — é o caminho de saída do calor do sistema. O sinal de alerta não é o calor em si, e sim o conjunto: motor quente demais, desligando com estalo, demorando a religar e a geladeira perdendo frio. Esse quadro costuma aparecer junto do <a href="/blog/geladeira-liga-e-desliga-toda-hora">liga e desliga toda hora (curto-ciclo)</a>.</p>
      <h2>Causa simples 1: condensador e grade traseira sujos</h2>
      <p>É a primeira verificação. A grade traseira e o condensador são o 'radiador' da geladeira: cobertos de poeira, gordura de cozinha e teia, eles não dissipam o calor, que volta para o compressor. O motor trabalha cada vez mais quente até o protetor térmico desarmar. Limpar a grade e o condensador com a geladeira desligada, com pincel ou aspirador, resolve os casos leves e é o mesmo cuidado que evita o quadro de <a href="/blog/freezer-nao-congela-alimentos">freezer que não congela os alimentos</a>.</p>
      <h2>Causa simples 2: falta de respiro e porta que não veda</h2>
      <p>Geladeira encostada na parede ou encaixada em nicho sem ventilação prende o ar quente ao redor do motor. E borracha de porta que não veda faz o compressor trabalhar quase sem pausa para compensar o frio que escapa — sem descanso, a temperatura do motor sobe. Faça o teste da folha de papel no fechamento da porta em vários pontos, garanta o afastamento da parede indicado no manual e confira se o termostato não está no máximo sem necessidade.</p>
      <h2>Causa técnica 1: protetor térmico, relé e ventilador</h2>
      <p>Protetor térmico sensibilizado desarma com pouco aquecimento e relé de partida fraco faz o motor forçar a partida várias vezes, aquecendo a cada tentativa. Nos modelos com ventilador junto ao compressor, o ventilador parado deixa o motor sem refrigeração forçada e a temperatura dispara. São componentes que o técnico testa com instrumento — e cuja troca no tempo certo salva o compressor, como explicamos em <a href="/blog/quando-chamar-assistencia-tecnica-refrigeracao">quando chamar a assistência técnica</a>.</p>
      <h2>Causa técnica 2: compressor cansado e carga de gás errada</h2>
      <p>Compressor com desgaste interno trabalha com corrente alta e rendimento baixo: aquece, desarma no protetor e religa, sem nunca entregar o frio. Excesso de gás após um reparo mal executado produz efeito parecido, porque o motor trabalha contra pressão maior que a projetada. Nesses casos, o diagnóstico com manômetro e alicate amperímetro separa o que é componente barato do que é o próprio motor — e define se o conserto compensa, com transparência, antes de qualquer troca.</p>
      <h2>O que fazer agora</h2>
      <p>Garanta o respiro, limpe a grade traseira e o condensador com a geladeira desligada, confira a vedação e o ajuste do termostato e observe por algumas horas. Se o motor continuar superaquecendo — principalmente com estalos, desligamentos sozinho ou perda de frio na parte de baixo — desligue da tomada para preservar o compressor e chame a assistência informando a marca e os sintomas. A Santa Catarina Refrigeração faz <a href="/conserto-de-geladeira">conserto de geladeira</a> em domicílio em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados.</p>
    `
  },
  {
    slug: "balcao-frigorifico-nao-gela",
    title: "Balcão frigorífico não gela: causas em açougues, mercados e padarias",
    metaTitle: "Balcão Frigorífico Não Gela: Causas e Conserto | SC Refrigeração",
    metaDescription: "Balcão frigorífico do açougue, mercado ou padaria não está gelando? Veja as causas mais comuns — vidro e cortina de ar, condensador sujo, ventilador parado e gás baixo — e quando chamar assistência em Navegantes e região.",
    category: "Refrigeração Comercial",
    datePublished: "2026-12-26",
    dateModified: "2026-12-26",
    readTime: "7 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Balcão frigorífico que não gela coloca frios, carnes e laticínios em risco e derruba a venda na hora. Este guia separa o que a equipe confere em minutos do que é defeito técnico, na ordem certa de diagnóstico.",
    takeaways: [
      "Anote a temperatura do balcão e confira o termômetro: parte dos casos é leitura errada ou sensor fora do lugar, não falta de frio.",
      "Cortina de ar obstruída por produtos acima da linha de carga e vidro aberto por muito tempo derrubam a temperatura do expositor.",
      "Condensador sujo de poeira e gordura é a causa técnica mais comum em balcões de açougue e padaria — o equipamento perde força aos poucos.",
      "Produto perecível acima da faixa segura por horas deve ser avaliado com rigor; não force o compressor ligando e desligando o balcão."
    ],
    faqs: [
      { question: "Qual é a temperatura certa do balcão frigorífico?", answer: "Balcões de resfriados trabalham em geral entre 0 °C e 5 °C, conforme o produto exposto — carnes, frios e laticínios pedem a faixa mais baixa. O termômetro do expositor deve ficar visível e a temperatura registrada na rotina do estabelecimento, como exigem as normas sanitárias." },
      { question: "Balcão frigorífico não gela: o que conferir primeiro?", answer: "Confira se o termômetro marca a temperatura real (compare com outro termômetro), se os produtos estão abaixo da linha de carga sem bloquear a saída da cortina de ar, se o vidro está fechando por completo e se a grade do condensador não está coberta de poeira, papelão ou sacolas." },
      { question: "Limpar o condensador resolve balcão que gela pouco?", answer: "Em muitos casos, sim: o condensador coberto de poeira e gordura não dissipa o calor e o sistema perde rendimento, principalmente nos dias quentes. A limpeza deve ser feita com o equipamento desligado e sem molhar partes elétricas; se a temperatura não normalizar depois, a causa é outra e precisa de técnico." },
      { question: "Vocês consertam balcão frigorífico comercial?", answer: "Sim. A Santa Catarina Refrigeração faz conserto e manutenção de balcão frigorífico e expositor refrigerado em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados." }
    ],
    contentHtml: `
      <p><img src="/images/blog/balcao-frigorifico-nao-gela.svg" alt="Técnico medindo com termômetro digital a temperatura de balcão frigorífico de açougue que não gela — Santa Catarina Refrigeração, Navegantes SC" width="1200" height="675" loading="lazy" style="width:100%;height:auto;border-radius:16px" /></p>
      <h2>Primeiro passo: confirme a temperatura de verdade</h2>
      <p>Antes de mexer no equipamento, confirme a leitura. Termômetro do expositor com sensor solto ou encostado na saída de ar frio marca menos do que a temperatura real dos produtos — e o contrário também acontece. Compare com um segundo termômetro deixado alguns minutos entre os produtos. Anote o valor e o horário: essa informação orienta o técnico e ajuda a decidir o destino dos perecíveis. Se o balcão tem mercadoria sensível e a temperatura está acima da faixa, transfira o que for possível para a câmara fria, como no roteiro de <a href="/blog/camara-fria-temperatura-alta">câmara fria com temperatura alta</a>.</p>
      <h2>Causa operacional 1: cortina de ar bloqueada e linha de carga</h2>
      <p>O balcão expositor mantém o frio por uma cortina de ar que circula sobre os produtos. Bandejas empilhadas acima da linha de carga, embalagens cobrindo a grelha de retorno ou o vidro mantido aberto em horário de pico quebram essa cortina: o frio escapa e o ar quente da loja entra. Reorganizar a exposição, respeitar a linha de carga e manter o vidro fechado fora do atendimento devolve parte da temperatura na hora, sem ferramenta nenhuma.</p>
      <h2>Causa operacional 2: ambiente quente e condensador sufocado</h2>
      <p>Balcão instalado colado na parede, com a grade do condensador encostada em caixas e sacolas, trabalha sufocado. Em açougues e padarias, some-se a isso o calor do ambiente e a poeira de farinha e serragem de osso no ar: o condensador vira um cobertor. Afastar obstáculos da grade, garantir respiro ao redor do motor e incluir a limpeza do condensador na rotina são medidas simples que evitam a maioria das perdas graduais de rendimento — parte da <a href="/blog/manutencao-preventiva-camara-fria">manutenção preventiva</a> que recomendamos para todo o frio comercial.</p>
      <h2>Causa técnica 1: ventilador parado e evaporador com gelo</h2>
      <p>Ventilador do evaporador parado faz o balcão gelar num canto só; ventilador do condensador parado faz a temperatura subir em todo o expositor e o compressor trabalhar sem descanso. Já o evaporador coberto de gelo — por falha do degelo ou infiltração de ar úmido — isola a serpentina e o ar não troca calor. Gelo visível em bloco dentro do balcão é sinal de que a causa não é operacional: precisa de diagnóstico técnico, como detalhamos em <a href="/blog/problemas-comuns-refrigeracao-comercial">problemas comuns em refrigeração comercial</a>.</p>
      <h2>Causa técnica 2: gás baixo, compressor cansado e parte elétrica</h2>
      <p>Vazamento lento de gás refrigerante faz o balcão perder força semana após semana, até não vencer mais o calor do dia. Compressor com válvula cansada, capacitor fraco e termostato ou controlador desregulado completam o quadro. Esses itens se confirmam com instrumentos — pressão do sistema, corrente do compressor, teste dos componentes — e não por tentativa: trocar peça no escuro costuma sair mais caro que o diagnóstico certo.</p>
      <h2>Quando chamar a assistência e o que informar</h2>
      <p>Chame a assistência se, depois das verificações de carga, vidro, respiro e condensador, a temperatura não baixar em 1 a 2 horas, se houver gelo em bloco, ruído novo ou o compressor não parar de trabalhar. Informe o tipo de balcão, a temperatura atual e a normal, o horário em que percebeu e o produto exposto. A Santa Catarina Refrigeração faz <a href="/conserto-de-camara-fria/">conserto de refrigeração comercial</a> em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados.</p>
    `
  },
  {
    slug: "geladeira-liga-e-desliga-toda-hora",
    title: "Geladeira ligando e desligando toda hora: curto-ciclo, causas e riscos",
    metaTitle: "Geladeira Liga e Desliga Toda Hora: Causas | SC Refrigeração",
    metaDescription: "Geladeira liga e desliga em poucos minutos, sem parar direito? Entenda o curto-ciclo: termostato, ventilação do motor, condensador sujo e compressor — e o risco de queimar o motor se insistir. Atendimento em Navegantes e região.",
    category: "Diagnóstico & Dicas",
    datePublished: "2026-12-26",
    dateModified: "2026-12-26",
    readTime: "7 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Liga, trabalha poucos minutos, desliga, e logo liga de novo: esse curto-ciclo força o compressor a cada partida e pode queimar o motor. Veja as causas — das simples, como falta de respiro, às técnicas — e o que observar antes de chamar o técnico.",
    takeaways: [
      "O ciclo normal de uma geladeira tem pausas reais de descanso; partidas a cada poucos minutos, o dia todo, caracterizam o curto-ciclo e desgastam o compressor.",
      "Falta de respiro ao redor do motor e condensador coberto de poeira fazem o protetor térmico desarmar o compressor por superaquecimento.",
      "Termostato desregulado ou com defeito e relé de partida fraco também produzem liga e desliga repetido.",
      "Se o motor desliga com estalo e demora a religar, desligue a geladeira da tomada: insistir pode transformar um reparo simples em troca de compressor."
    ],
    faqs: [
      { question: "É normal a geladeira ligar e desligar várias vezes ao dia?", answer: "Ligar e desligar ao longo do dia é normal — o compressor trabalha em ciclos conforme a temperatura interna. O que não é normal é o ciclo ficar curto demais: ligar, trabalhar 2 ou 3 minutos, desligar e religar em seguida, repetindo isso sem parar. Esse curto-ciclo indica defeito ou instalação inadequada." },
      { question: "Geladeira ligando e desligando pode queimar o motor?", answer: "Pode. Cada partida exige esforço máximo do compressor; partidas seguidas, sem tempo de equalizar a pressão e esfriar, superaquecem o motor e disparam o protetor térmico. Se a causa não for corrigida, o ciclo se repete até o compressor travar ou queimar — o conserto mais caro de uma geladeira." },
      { question: "O que posso conferir antes de chamar o técnico?", answer: "Confira se há respiro ao redor da geladeira (afastada da parede, sem nada cobrindo a grade traseira ou o motor), se a tomada e a tensão estão firmes, se o termostato não está no mínimo ou no máximo sem necessidade e se a borracha da porta veda bem — porta que não veda faz o compressor trabalhar quase sem pausa." },
      { question: "Vocês consertam geladeira que liga e desliga toda hora?", answer: "Sim. A Santa Catarina Refrigeração diagnostica o curto-ciclo — termostato, relé, protetor, ventilação e compressor — e conserta geladeiras em domicílio em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados." }
    ],
    contentHtml: `
      <p><img src="/images/blog/geladeira-liga-e-desliga-toda-hora.svg" alt="Técnico testando com multímetro o compressor de geladeira que liga e desliga toda hora — Santa Catarina Refrigeração, Navegantes SC" width="1200" height="675" loading="lazy" style="width:100%;height:auto;border-radius:16px" /></p>
      <h2>Como é o ciclo normal — e quando vira curto-ciclo</h2>
      <p>Toda geladeira trabalha em ciclos: o compressor liga, baixa a temperatura até o ponto ajustado, desliga e descansa enquanto o frio se mantém. Em dia quente e com a porta abrindo toda hora, os ciclos ficam mais longos e frequentes — isso é normal. O problema é o curto-ciclo: o motor liga, trabalha poucos minutos, desliga com um estalo e religa logo em seguida, o dia inteiro. Além do sintoma sonoro, a conta de luz sobe e a temperatura interna oscila, porque o sistema nunca estabiliza. É parente próximo do quadro de <a href="/blog/geladeira-fazendo-barulho-causas">geladeira fazendo barulho</a>, com o qual costuma aparecer junto.</p>
      <h2>Causa simples 1: falta de respiro e condensador sujo</h2>
      <p>É a primeira verificação. Geladeira encostada na parede, com a grade traseira coberta de poeira, gordura e teia, ou instalada em nicho sem ventilação, não dissipa o calor do motor. O compressor superaquece e o protetor térmico desarma — desliga — para salvá-lo; esfriou um pouco, religa, aquece de novo e o ciclo se repete. Afastar a geladeira da parede conforme o manual e limpar a grade e o condensador com ela desligada resolve os casos leves e é o mesmo cuidado que evita o quadro de <a href="/blog/freezer-nao-congela-alimentos">freezer que não congela os alimentos</a>.</p>
      <h2>Causa simples 2: vedação da porta e termostato no extremo</h2>
      <p>Borracha de porta que não veda deixa o ar frio escapar sem parar: o compressor trabalha quase continuamente e, combinado com outras causas, entra em ciclo anormal. Faça o teste da folha de papel no fechamento em vários pontos. Já o termostato ajustado no máximo em dia de calor extremo força trabalho contínuo; e termostato com defeito pode desligar o motor antes da hora e religar em seguida, produzindo o liga e desliga mesmo com a temperatura errada dentro do gabinete.</p>
      <h2>Causa técnica 1: protetor térmico, relé e capacitor</h2>
      <p>O trio de partida e proteção do compressor envelhece: relé de partida fraco faz o motor tentar partir várias vezes, capacitor cansado tira o torque da partida e protetor térmico sensibilizado desarma com pouco aquecimento. O sintoma típico é o estalo repetido a cada tentativa. São componentes de troca relativamente simples para o técnico, que os testa com instrumento — e cuja troca no tempo certo salva o compressor, como explicamos em <a href="/blog/quando-chamar-assistencia-tecnica-refrigeracao">quando chamar a assistência técnica</a>.</p>
      <h2>Causa técnica 2: compressor cansado e carga de gás</h2>
      <p>Compressor com desgaste interno trabalha com rendimento baixo e corrente alta: superaquece, desarma no protetor e religa, sem nunca entregar o frio. Excesso ou falta de gás após um reparo mal executado também desorganiza o ciclo. Nesses casos, o diagnóstico com manômetro e alicate amperímetro separa o que é componente barato do que é o próprio motor — e define se o conserto compensa, com transparência, antes de qualquer troca.</p>
      <h2>O que fazer agora</h2>
      <p>Garanta o respiro, limpe a grade traseira com a geladeira desligada, confira a vedação e o ajuste do termostato e observe por algumas horas. Se o curto-ciclo continuar — principalmente com estalos, motor muito quente ou a parte de baixo perdendo frio — desligue da tomada para preservar o compressor e chame a assistência informando a marca, o tempo de cada ciclo e os ruídos. A Santa Catarina Refrigeração faz <a href="/conserto-de-geladeira">conserto de geladeira</a> em domicílio em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados.</p>
    `
  },
  {
    slug: "camara-fria-temperatura-alta",
    title: "Câmara fria com temperatura alta: o que fazer na hora no mercado ou restaurante",
    metaTitle: "Câmara Fria com Temperatura Alta: O Que Fazer | SC Refrigeração",
    metaDescription: "Câmara fria do mercado ou restaurante subindo de temperatura? Veja as verificações imediatas, as causas mais comuns — porta, cortina, evaporador com gelo e condensador sujo — e quando chamar assistência urgente em Navegantes e região.",
    category: "Refrigeração Comercial",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    readTime: "7 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Temperatura subindo na câmara fria é emergência com relógio: cada hora conta para o estoque. Este guia ordena o que conferir nos primeiros minutos e as causas técnicas mais comuns em mercados e restaurantes.",
    takeaways: [
      "Anote a temperatura e a hora em que percebeu a alta: essa informação acelera o diagnóstico do técnico e ajuda a decidir o destino do estoque.",
      "Porta mal fechada, cortina de PVC aberta ou danificada e excesso de abre e fecha no horário de pico são as causas operacionais mais comuns.",
      "Evaporador coberto de gelo e condensador sujo fazem a câmara perder força aos poucos, até o dia em que ela não vence mais o calor.",
      "Não desligue e religue repetidamente nem force o compressor: se a temperatura não baixa em 1 a 2 horas após as verificações, chame a assistência."
    ],
    faqs: [
      { question: "Qual é a temperatura certa de uma câmara fria de mercado ou restaurante?", answer: "Depende do produto: câmaras de resfriados trabalham em geral entre 0 °C e 5 °C e câmaras de congelados a −18 °C ou mais frio. O importante é manter a faixa prevista para o alimento armazenado e registrar a temperatura; alta sustentada acima da faixa coloca o estoque em risco sanitário." },
      { question: "Câmara fria subindo de temperatura: o que conferir primeiro?", answer: "Confira se a porta está totalmente fechada e vedando, se a cortina interna está no lugar, se houve queda de energia recente, se o evaporador está coberto de gelo e se nada está bloqueando a saída de ar frio. Evite abrir a porta repetidamente para olhar — cada abertura joga calor para dentro." },
      { question: "Posso salvar os alimentos se a câmara ficou quente por horas?", answer: "Use o critério da temperatura e do tempo: perecíveis que ficaram acima de 5 °C por muitas horas, principalmente carnes, frios, laticínios e frutos do mar, devem ser avaliados com rigor e, na dúvida, descartados. Não recongele produto que descongelou por completo. A decisão final deve seguir as normas sanitárias do seu estabelecimento." },
      { question: "Vocês atendem câmara fria comercial com urgência?", answer: "Sim. A Santa Catarina Refrigeração faz conserto e manutenção de câmara fria comercial em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados." }
    ],
    contentHtml: `
      <p><img src="/images/blog/camara-fria-temperatura-alta.svg" alt="Técnico verificando com termômetro digital a temperatura alta de câmara fria comercial com prateleiras de alimentos — Santa Catarina Refrigeração, Navegantes SC" width="1200" height="675" loading="lazy" style="width:100%;height:auto;border-radius:16px" /></p>
      <h2>Primeiros minutos: proteja o estoque e anote tudo</h2>
      <p>Temperatura alta em câmara fria de mercado, açougue, padaria ou restaurante não é só um defeito — é uma corrida contra o relógio do estoque. Faça três coisas de imediato: mantenha a porta fechada o máximo possível, anote a temperatura atual e a hora, e avise a equipe para não guardar produto quente recém-preparado dentro da câmara, porque ele eleva a temperatura de tudo ao redor. Se houver outra câmara ou freezer com espaço e temperatura correta, transfira os itens mais sensíveis primeiro: carnes, frios, laticínios e frutos do mar.</p>
      <h2>Causa operacional 1: porta, vedação e cortina</h2>
      <p>É a causa mais frequente no dia a dia comercial. Borracha de vedação rasgada ou deformada, dobradiça cansada que deixa a porta entreaberta e cortina de PVC faltando ou enrolada permitem a entrada contínua do ar quente e úmido do litoral. No horário de pico, com dezenas de aberturas por hora, uma vedação ruim derruba qualquer câmara. Passe a mão ao redor da porta fechada: se sentir ar frio escapando, achou parte do problema. Veja também o guia de <a href="/blog/manutencao-preventiva-camara-fria">manutenção preventiva de câmara fria</a>, que inclui a revisão programada dessas vedações.</p>
      <h2>Causa operacional 2: circulação de ar bloqueada e carga excessiva</h2>
      <p>Caixas empilhadas encostadas no evaporador ou cobrindo a saída de ar frio impedem a circulação: a câmara gela num canto e fica quente no outro. O mesmo vale para estoque acima da linha de carga e produtos ainda quentes guardados direto. Reorganizar a carga, afastar caixas do evaporador e respeitar o respiro do equipamento devolve parte da força na hora — e é verificação que a própria equipe faz sem ferramenta.</p>
      <h2>Causa técnica 1: evaporador coberto de gelo</h2>
      <p>Quando o sistema de degelo falha — resistência, sensor ou timer — o gelo toma o evaporador e isola a serpentina: o ventilador gira, mas o ar não troca calor. O sintoma é gelo visível em bloco na parede interna e temperatura subindo dia após dia. Desligar para degelar pode recuperar a operação por algumas horas em emergência, mas sem corrigir a causa o gelo volta. É um dos quadros que detalhamos também em <a href="/blog/camara-fria-nao-gela-causas">câmara fria não gela: causas</a>.</p>
      <h2>Causa técnica 2: condensador sujo, ventilador e gás</h2>
      <p>O condensador de equipamentos comerciais acumula poeira, gordura e papelão do estoque; sem dissipar calor, o sistema perde rendimento exatamente nos dias mais quentes. Ventilador do condensador ou do evaporador parado, compressor trabalhando sem parar e vazamento lento de gás refrigerante completam o quadro técnico. Esses itens exigem técnico com instrumentos: medir pressões, testar ventiladores e localizar vazamento não se resolve por tentativa — e insistir com o compressor forçando pode transformar um reparo em troca de compressor.</p>
      <h2>Quando vira urgência e o que dizer ao técnico</h2>
      <p>Se, feitas as verificações de porta, cortina, carga e gelo visível, a temperatura não começar a baixar em 1 a 2 horas — ou se continuar subindo — trate como urgência e chame a assistência informando: temperatura atual, temperatura normal de trabalho, horário em que percebeu, tipo de produto armazenado e qualquer ruído ou gelo anormal. A Santa Catarina Refrigeração faz <a href="/conserto-de-camara-fria/">conserto de câmara fria</a> em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados. Para não chegar à emergência, o roteiro de <a href="/blog/quando-fazer-manutencao-preventiva-camara-fria">quando fazer manutenção preventiva</a> ajuda a programar as revisões.</p>
    `
  },
  {
    slug: "geladeira-frost-free-formando-gelo",
    title: "Geladeira frost free formando gelo no freezer: por que acontece e como resolver",
    metaTitle: "Frost Free Formando Gelo no Freezer: Causas | SC Refrigeração",
    metaDescription: "Frost free não deveria formar gelo — se o freezer está com placa de gelo, duto congelado ou gaveta travada, veja as causas: borracha, dreno, resistência e sensor de degelo, e quando chamar assistência em Navegantes e região.",
    category: "Diagnóstico & Dicas",
    datePublished: "2026-12-24",
    dateModified: "2026-12-24",
    readTime: "7 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Frost free formando gelo é contradição com endereço certo: quase sempre o sistema de degelo ou a vedação da porta falhou. Entenda o ciclo, identifique a causa pelo local do gelo e saiba o que é paliativo e o que é conserto.",
    takeaways: [
      "O gelo aparece onde o problema está: placa no fundo do freezer indica degelo falhando; gelo na porta e nas gavetas indica ar úmido entrando pela borracha.",
      "Desligar 24 horas com as portas abertas degela e confirma a suspeita, mas é paliativo: se a causa é resistência, sensor ou timer, o gelo volta em dias ou semanas.",
      "Dreno de degelo entupido congela a água que deveria escoar e transforma o fundo do freezer numa pista de gelo.",
      "Nunca remova gelo com faca ou objeto pontiagudo: furar a tubulação interna transforma um conserto simples em perda do equipamento."
    ],
    faqs: [
      { question: "Frost free pode formar gelo normalmente?", answer: "Não. O sistema frost free degela automaticamente o evaporador várias vezes ao dia, então acúmulo visível de gelo no freezer — placa no fundo, dutos congelados ou gavetas travadas — indica falha: vedação da porta, dreno entupido ou componente do degelo (resistência, sensor ou timer) com defeito." },
      { question: "Desligar a geladeira por 24 horas resolve o gelo do frost free?", answer: "Resolve o gelo acumulado, não a causa. Se depois do degelo completo a geladeira volta a gelar bem por alguns dias e o gelo retorna, isso confirma que o ciclo de degelo automático não está funcionando e o conserto é técnico. Use o degelo manual como emergência, não como solução definitiva." },
      { question: "Por que forma gelo só em volta da porta do freezer?", answer: "Gelo concentrado perto da porta, com aspecto de neve fofa, é típico de ar quente e úmido entrando pela borracha de vedação gasta, deformada ou suja nas dobras — muito comum no litoral. Limpeza das dobras resolve os casos leves; borracha que não veda mais precisa de troca." },
      { question: "Vocês consertam frost free formando gelo?", answer: "Sim. A Santa Catarina Refrigeração diagnostica e conserta o sistema de degelo, o dreno e a vedação de geladeiras frost free em domicílio em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados." }
    ],
    contentHtml: `
      <p><img src="/images/blog/geladeira-frost-free-formando-gelo.svg" alt="Freezer de geladeira frost free aberto com placa de gelo e geada excessiva sobre os alimentos — Santa Catarina Refrigeração, Navegantes SC" width="1200" height="675" loading="lazy" style="width:100%;height:auto;border-radius:16px" /></p>
      <h2>Como o frost free deveria funcionar</h2>
      <p>No frost free, o frio é produzido num evaporador escondido atrás da parede interna do freezer e distribuído por um ventilador. Como esse evaporador acumula geada ao trabalhar, a geladeira faz pausas programadas: uma resistência aquece o evaporador, a geada derrete, a água escorre por um dreno até a bandeja sobre o compressor e evapora. Quando qualquer elo dessa cadeia falha — resistência, sensor de degelo, timer ou placa, dreno ou vedação — o gelo aparece onde não devia. Entender o ciclo ajuda a localizar a causa pelo tipo de gelo, como mostramos abaixo. Se a dúvida é entre sistemas, veja o comparativo <a href="/blog/frost-free-vs-degelo-manual">frost free ou degelo manual</a>.</p>
      <h2>Gelo em placa no fundo ou na parede do freezer: degelo falhando</h2>
      <p>É o quadro clássico: uma placa dura de gelo cresce no fundo ou na parede traseira interna, o ventilador pode começar a raspar no gelo fazendo barulho, e a parte de baixo da geladeira perde frio porque o ar não circula. As causas prováveis são resistência de degelo queimada, sensor de degelo fora de medida ou timer/placa que não inicia o ciclo. O teste caseiro é o degelo completo de 24 horas com as portas abertas: se o problema some por dias e volta igual, o diagnóstico está confirmado — e a correção é a troca do componente defeituoso, medida com instrumento pelo técnico.</p>
      <h2>Gelo fofo perto da porta e nas gavetas: ar úmido entrando</h2>
      <p>Geada branca e fofa concentrada perto da abertura, nas bordas das gavetas e nos alimentos próximos da porta tem outra origem: ar quente e úmido entrando sem parar. Em Navegantes, Penha e Balneário Piçarras, a umidade do litoral acelera o processo. As causas são borracha de vedação ressecada, deformada ou com limo nas dobras, porta desalinhada ou o hábito de manter a porta aberta por muito tempo organizando compras. Limpe as dobras da borracha, faça o teste da folha de papel em vários pontos do fechamento e observe: borracha que não segura a folha não veda mais. O mesmo sintoma aparece no diagnóstico de <a href="/blog/freezer-nao-congela-alimentos">freezer que não congela os alimentos</a>.</p>
      <h2>Dreno de degelo entupido: gelo e água onde não devia</h2>
      <p>Se a água do degelo não escoa pelo dreno — entupido por resto de alimento e limo — ela congela no caminho, forma lâmina de gelo no fundo do freezer e pode vazar para dentro do gabinete. É causa frequente de gelo acompanhado de água sob as gavetas da parte de baixo, quadro parecido com o de <a href="/blog/geladeira-vazando-agua-causas">geladeira vazando água</a>. Desentupir o dreno é serviço técnico rápido, feito com a geladeira desligada e sem forçar objetos pelo canal.</p>
      <h2>O que fazer — e o que nunca fazer</h2>
      <p>Faça: desligue da tomada, esvazie o freezer guardando os perecíveis em caixa térmica, deixe as portas abertas por 24 horas com panos para a água, e religue observando por alguns dias se o gelo retorna. Nunca faça: picar o gelo com faca, chave de fenda ou secador muito próximo das paredes — a tubulação interna é fina e um furo libera o gás e pode condenar o equipamento; também não jogue água quente sobre o evaporador. Paliativo bom é o degelo completo; conserto é corrigir a causa.</p>
      <h2>Quando chamar a assistência técnica</h2>
      <p>Chame o técnico se o gelo voltar em até 2 ou 3 semanas após o degelo completo, se o ventilador fizer barulho de raspagem, se a parte de baixo parar de gelar ou se houver gelo e água ao mesmo tempo. A Santa Catarina Refrigeração faz <a href="/conserto-de-geladeira">conserto de geladeira</a> frost free em domicílio em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados.</p>
    `
  },
  {
    slug: "freezer-nao-congela-alimentos",
    title: "Freezer não congela os alimentos: diagnóstico completo, do termostato ao gás",
    metaTitle: "Freezer Não Congela os Alimentos: Causas | SC Refrigeração",
    metaDescription: "Freezer ligado mas os alimentos estão moles e descongelando? Veja o diagnóstico completo: borracha, serpentina suja, ventilador, termostato e gás — e quando chamar assistência em Navegantes e região.",
    category: "Diagnóstico & Dicas",
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    readTime: "7 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Freezer que não congela quase nunca morre de uma vez: ele dá sinais — gelo no fundo, motor que não desliga, alimento mole no meio. Este diagnóstico ordena as causas da mais simples à mais grave.",
    takeaways: [
      "Congelar de verdade pede −18 °C ou menos; entre −10 °C e −15 °C o alimento parece firme por fora, mas perde qualidade e segurança por dentro.",
      "Borracha de vedação gasta e serpentina do condensador suja de poeira são as causas mais comuns de freezer que perdeu força no litoral.",
      "Motor que trabalha sem desligar nunca, com o freezer fraco, indica o sistema lutando: vedação, ventilação ou falta de gás refrigerante.",
      "Se o alimento já descongelou por completo e ficou horas em temperatura ambiente, a recomendação de segurança é descartar — não recongele."
    ],
    faqs: [
      { question: "Qual é a temperatura certa do freezer?", answer: "O padrão seguro é −18 °C ou mais frio. Nessa faixa, o crescimento de microrganismos para e os alimentos conservam textura e sabor por meses. Muitos freezers domésticos permitem ajustar entre −16 °C e −24 °C; no verão do litoral, com abre e fecha frequente, ajuste para a faixa mais fria." },
      { question: "Freezer não congela, mas o motor funciona: o que pode ser?", answer: "Com o motor rodando, as causas mais prováveis são borracha da porta sem vedação, condensador sujo ou coberto, ventilador interno parado (nos modelos frost free), excesso de gelo isolando o evaporador ou início de vazamento de gás refrigerante. A ordem do diagnóstico vai do mais simples ao mais técnico, como detalhamos no artigo." },
      { question: "Posso recongelar alimento que descongelou no freezer fraco?", answer: "Se o alimento descongelou por completo e ficou acima de 5 °C por mais de 2 horas, a recomendação sanitária é descartar, principalmente carnes, frango, peixe e laticínios. Se ainda há cristais de gelo no centro e ele ficou sempre refrigerado, o recongelamento é aceitável, com alguma perda de textura." },
      { question: "Vocês consertam freezer que não congela?", answer: "Sim. A Santa Catarina Refrigeração faz conserto de freezer vertical e horizontal em domicílio em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados." }
    ],
    contentHtml: `
      <p><img src="/images/blog/freezer-nao-congela-alimentos.svg" alt="Técnico medindo com termômetro digital a temperatura de freezer vertical com alimentos amolecendo — Santa Catarina Refrigeração, Navegantes SC" width="1200" height="675" loading="lazy" style="width:100%;height:auto;border-radius:16px" /></p>
      <h2>O primeiro teste: quanto está marcando aí dentro?</h2>
      <p>Antes de qualquer teoria, meça. Um termômetro de cozinha deixado 2 horas no meio do freezer diz a verdade que o botão de ajuste não diz: o congelamento seguro acontece a −18 °C ou menos. Se a leitura fica entre −8 °C e −14 °C, o freezer está "meio frio": forma uma casquinha de gelo no alimento, mas não congela o centro — é o quadro clássico de quem percebe a carne mole e o sorvete pastoso. Com a medida em mãos, o diagnóstico abaixo fica muito mais rápido. Se o seu equipamento é horizontal e a dúvida é de uso, veja também o comparativo <a href="/blog/freezer-horizontal-ou-vertical-qual-escolher">freezer horizontal ou vertical</a>.</p>
      <h2>Causa 1: borracha da porta não veda mais</h2>
      <p>É a campeã no litoral. A borracha (guarnição) resseca com o calor, deforma com o peso da porta e acumula sujeira nas dobras; o ar quente e úmido de Navegantes entra sem parar, forma gelo nas paredes e o sistema não vence a carga. Teste da folha de papel: feche a porta sobre uma folha e puxe — se ela sair sem resistência em vários pontos, a vedação acabou. Limpeza das dobras resolve os casos leves; borracha deformada ou rasgada precisa de troca.</p>
      <h2>Causa 2: condensador sujo e freezer encostado na parede</h2>
      <p>O condensador — a grade preta atrás ou embaixo do freezer — precisa jogar o calor para fora. Coberto de poeira, gordura de cozinha e pelos de pet, ele perde a troca térmica e o frio interno cai junto. O mesmo acontece quando o freezer fica colado na parede ou dentro de marcenaria sem respiro. Afastar 10 cm da parede e limpar a grade com escova macia (equipamento desligado) é manutenção que devolve força a muito freezer "condenado".</p>
      <h2>Causa 3: ventilador interno e excesso de gelo (frost free)</h2>
      <p>Nos modelos frost free, quem distribui o frio é um ventilador interno. Se ele para — por defeito ou travado pelo gelo — o freezer gela embaixo e fica morno em cima. Já o acúmulo de gelo no evaporador, por falha do sistema de degelo (resistência, sensor ou timer), isola a serpentina e o ar frio não circula: o sintoma é gelo demais num canto e frio de menos no resto. Desligar por 24 horas com a porta aberta confirma a suspeita (o freezer volta forte por alguns dias e piora de novo), mas a correção é técnica.</p>
      <h2>Causa 4: termostato, compressor e gás refrigerante</h2>
      <p>Termostato desregulado desliga o compressor antes da hora; compressor cansado não comprime como deveria; e vazamento lento de gás refrigerante faz o freezer perder força semana a semana, com o motor trabalhando sem parar. Esses três itens exigem instrumento e técnico: medir pressão, testar o termostato e localizar vazamento não é serviço de tentativa. É o mesmo raciocínio que aplicamos quando a <a href="/blog/geladeira-nao-gela-7-causas">geladeira não gela</a>: sintoma parecido, diagnóstico ordenado.</p>
      <h2>E os alimentos, dá para salvar?</h2>
      <p>Enquanto o freezer ficou fraco, use o critério da temperatura: alimentos que permaneceram com cristais de gelo e abaixo de 5 °C podem ser consumidos ou recongelados com segurança razoável; os que descongelaram por completo e ficaram horas mornos devem ser descartados, principalmente carnes e frutos do mar — tão comuns nas casas de praia de Penha e Balneário Piçarras. Na dúvida entre economia e saúde, descarte. E se a queda de frio foi por falta de energia, o guia <a href="/blog/geladeira-sem-energia-quanto-tempo-alimentos">quanto tempo os alimentos aguentam sem energia</a> traz os prazos por tipo de alimento.</p>
      <h2>Quando chamar a assistência técnica</h2>
      <p>Chame o técnico se, depois de limpar o condensador, conferir a borracha e ajustar o termostato para o máximo, a temperatura não chegar a −18 °C em 24 horas; se o motor nunca desliga; ou se há gelo localizado e barulho de ventilador raspando. A Santa Catarina Refrigeração faz <a href="/conserto-de-freezer">conserto de freezer</a> em domicílio em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados.</p>
    `
  },
  {
    slug: "geladeira-com-cheiro-ruim-causas",
    title: "Geladeira com cheiro ruim: de onde vem o odor e como eliminar de vez",
    metaTitle: "Geladeira com Cheiro Ruim: Causas | SC Refrigeração",
    metaDescription: "Cheiro ruim na geladeira que volta mesmo depois de limpar? Veja as causas reais: dreno entupido, bandeja de degelo, borracha com limo e alimento esquecido — e a limpeza segura que resolve, em Navegantes e região.",
    category: "Diagnóstico & Dicas",
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    readTime: "6 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Bicarbonato disfarça, mas não resolve: cheiro que volta tem endereço certo dentro da geladeira. Aprenda a encontrar a origem — dreno, bandeja, borracha ou alimento — e eliminar o odor na causa.",
    takeaways: [
      "O cheiro que volta dias depois da limpeza quase sempre está no dreno entupido ou na bandeja de degelo sobre o compressor, fora do alcance da limpeza comum.",
      "A borracha da porta, com limo nas dobras, é o segundo esconderijo clássico do odor em geladeiras do litoral úmido.",
      "Alimento mal vedado contamina os outros pelo ar frio que circula: pote destampado de peixe ou cebola impregna a geladeira inteira em horas.",
      "Nunca use água sanitária pura nem produtos perfumados no interior: o odor químico passa para os alimentos; a limpeza certa é água morna com bicarbonato."
    ],
    faqs: [
      { question: "Por que o cheiro da geladeira volta depois de limpar?", answer: "Porque a origem costuma estar fora das prateleiras: a água do degelo desce por um dreno interno até uma bandeja sobre o compressor; se o dreno entope ou a bandeja acumula água suja, o mofo e as bactérias geram odor contínuo que a limpeza interna não alcança. Borracha da porta com limo nas dobras é a outra causa frequente da volta do cheiro." },
      { question: "Bicarbonato de sódio tira o cheiro da geladeira?", answer: "O bicarbonato absorve odores do ar e ajuda depois que a causa foi removida, mas não elimina a fonte. A sequência que funciona é: encontrar e limpar a origem (dreno, bandeja, borracha, alimento estragado), higienizar o interior com água morna e bicarbonato e só então manter um potinho aberto como manutenção do ar interno." },
      { question: "Cheiro de queimado na geladeira é perigoso?", answer: "Cheiro de plástico ou fio queimado não é odor de alimento: pode indicar ventilador travando, resistência de degelo com problema ou fiação superaquecendo. Desligue a geladeira da tomada e chame a assistência técnica antes de usar de novo — esse é o único cheiro que pede urgência imediata." },
      { question: "Vocês fazem limpeza técnica e conserto de geladeira com mau cheiro?", answer: "Sim. A Santa Catarina Refrigeração investiga a origem do odor, desentope o dreno, higieniza a bandeja de degelo e conserta o que estiver por trás do problema em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados." }
    ],
    contentHtml: `
      <p><img src="/images/blog/geladeira-com-cheiro-ruim-causas.svg" alt="Técnico inspecionando prateleiras e borracha da porta de geladeira inox aberta em busca da origem do mau cheiro — Santa Catarina Refrigeração, Navegantes SC" width="1200" height="675" loading="lazy" style="width:100%;height:auto;border-radius:16px" /></p>
      <h2>Cheiro tem endereço: comece pela investigação</h2>
      <p>Abra a geladeira e cheire por zonas: o odor é mais forte embaixo das gavetas de legumes, perto do fundo ou ao abrir o freezer? Alimento estragado cheira onde está; já o cheiro "de geladeira velha", que impregna tudo por igual, vem da circulação de ar passando por uma fonte escondida. Essa diferença decide o conserto: tirar um pote esquecido resolve o primeiro caso; o segundo pede a caça ao dreno, à bandeja e à borracha que detalhamos abaixo. Em casas de praia que ficaram fechadas fora da temporada, os dois casos se somam — tratamos disso no guia de <a href="/blog/geladeira-casa-de-praia-cuidados-fora-de-temporada">cuidados com a geladeira da casa de praia</a>.</p>
      <h2>Causa 1: alimento esquecido e pote sem tampa</h2>
      <p>A mais comum e a mais simples: o fundo da gaveta guarda a cebola que apodreceu, o pote de peixe da semana passada ou o leite que vazou e secou sob a gaveta. Como o ar frio circula por todo o interior, um único alimento forte contamina manteiga, queijo e até a água. Esvazie por completo, confira item por item (inclusive os fundos das gavetas) e guarde tudo em potes vedados — essa organização também evita o problema de <a href="/blog/geladeira-vazando-agua-causas">geladeira vazando água</a>, porque muito vazamento interno começa em dreno obstruído por resto de alimento.</p>
      <h2>Causa 2: dreno entupido e bandeja de degelo suja</h2>
      <p>A água do degelo automático escorre por um furinho no fundo interno da geladeira (o dreno) até uma bandeja sobre o compressor, onde evapora com o calor do motor. Quando o dreno entope com resto de alimento e limo, a água suja fica represada e apodrece dentro do gabinete — cheiro contínuo que nenhuma limpeza de prateleira alcança. Desentupir o dreno com cuidado e higienizar a bandeja (acesso pela parte traseira, com a geladeira desligada) é serviço técnico rápido e é a correção definitiva na maioria dos casos de "limpei tudo e o cheiro voltou".</p>
      <h2>Causa 3: borracha da porta com limo</h2>
      <p>As dobras da borracha de vedação juntam umidade e resto orgânico; no clima de Navegantes, Penha e Balneário Piçarras, o limo preto aparece rápido e cheira a mofo toda vez que a porta abre. Limpe as dobras com pano umedecido em água morna com bicarbonato, abrindo cada dobra com os dedos. Se a borracha estiver rasgada ou não vedar mais, além do cheiro ela deixa o ar quente entrar — e aí o problema vira consumo de energia e frio fraco, como mostramos no diagnóstico de freezer que não congela.</p>
      <h2>A limpeza que funciona (e o que nunca usar)</h2>
      <p>Com a geladeira desligada e vazia: retire prateleiras e gavetas, lave-as na pia com detergente neutro e seque bem; no interior, passe pano com água morna e 1 colher de bicarbonato por litro, incluindo o furo do dreno e as dobras da borracha; monte tudo seco e só religue depois. Nunca use água sanitária pura, desengordurante ou produto perfumado no interior — o resíduo químico migra para os alimentos. Carvão ativado ou bicarbonato aberto ajudam a manter o ar neutro depois da limpeza, como manutenção, não como solução.</p>
      <h2>Quando o cheiro é sinal de defeito</h2>
      <p>Chame o técnico se o odor volta em poucos dias após a limpeza completa (fonte escondida ativa), se há água acumulada sob as gavetas, ou se o cheiro é de queimado — esse último caso pede desligar da tomada na hora. A Santa Catarina Refrigeração faz <a href="/conserto-de-geladeira">conserto de geladeira</a> em domicílio em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados.</p>
    `
  },
  {
    slug: "adega-climatizada-guia-completo",
    title: "Adega climatizada: guia completo de temperatura, umidade e conservação do vinho",
    metaTitle: "Adega Climatizada: Guia Completo | SC Refrigeração",
    metaDescription: "Temperatura ideal por tipo de vinho, umidade, dual zone, onde instalar e como conservar garrafas por anos: o guia completo da adega climatizada, com manutenção em Navegantes e região.",
    category: "Guias & Conservação",
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    readTime: "7 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Vinho guardado fora da temperatura e da umidade certas envelhece antes da hora. Este guia reúne os ajustes que realmente importam na adega climatizada — e os erros que mais vemos no litoral.",
    takeaways: [
      "Para guarda longa, a faixa clássica é 12 °C a 14 °C estáveis; variação constante prejudica mais que um grau a mais ou a menos.",
      "Tintos encorpados são servidos a 16–18 °C, brancos a 8–12 °C e espumantes a 6–8 °C — adega dual zone resolve guarda e serviço no mesmo equipamento.",
      "Umidade entre 50% e 70% mantém a rolha hidratada; ambiente seco demais resseca a cortiça e deixa o ar entrar na garrafa.",
      "No litoral, maresia, calor da área gourmet e sol direto na porta de vidro são os vilões mais comuns da adega climatizada."
    ],
    faqs: [
      { question: "Qual é a temperatura ideal da adega climatizada?", answer: "Para conservar vinhos por meses ou anos, ajuste entre 12 °C e 14 °C e priorize a estabilidade: oscilações frequentes de temperatura aceleram o envelhecimento. Se a adega é dual zone, use a zona fria para brancos e espumantes prontos para servir e a zona de guarda para os tintos." },
      { question: "Adega termoelétrica (Peltier) ou com compressor: qual é melhor?", answer: "A termoelétrica é silenciosa e funciona bem em ambientes amenos e garrafas de giro rápido. No calor do litoral norte de SC, a adega com compressor mantém a temperatura com mais folga, principalmente em áreas gourmet quentes e modelos de maior capacidade." },
      { question: "A adega pode ficar na área gourmet ou na varanda?", answer: "Pode, desde que não receba sol direto na porta de vidro e tenha ventilação ao redor das saídas de ar. Sol e calor externo forçam o sistema sem parar, aumentam o consumo e encurtam a vida útil. Embutida em marcenaria, a adega precisa das folgas de ventilação previstas no manual." },
      { question: "Vocês fazem manutenção e conserto de adega climatizada?", answer: "Sim. A Santa Catarina Refrigeração faz conserto e manutenção de adegas climatizadas com compressor e termoelétricas em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados." }
    ],
    contentHtml: `
      <p><img src="/images/blog/adega-climatizada-guia-completo.svg" alt="Técnico conferindo a temperatura de adega climatizada cheia de garrafas em área gourmet no litoral — Santa Catarina Refrigeração, Navegantes SC" width="1200" height="675" loading="lazy" style="width:100%;height:auto;border-radius:16px" /></p>
      <h2>Por que a adega climatizada existe</h2>
      <p>Geladeira comum é fria e seca demais para o vinho: a temperatura de 3–5 °C e a vibração do liga-desliga prejudicam a evolução da bebida, e a falta de umidade resseca a rolha. A adega climatizada foi feita para o oposto: frio moderado e estável, umidade controlada, pouca vibração e vidro com proteção contra a luz. Quem guarda garrafas por meses ou anos em Navegantes, Penha e Balneário Piçarras sente a diferença na taça — e quem ignora os ajustes perde vinho bom sem perceber.</p>
      <h2>Temperatura: guarda não é a mesma coisa que serviço</h2>
      <p>A faixa clássica de guarda é 12 °C a 14 °C, estável. Já a temperatura de serviço muda por estilo: espumantes a 6–8 °C, brancos leves a 8–10 °C, brancos encorpados e rosés a 10–12 °C e tintos a 16–18 °C. É para isso que serve a adega dual zone: uma zona mantém a guarda e a outra deixa a garrafa do dia pronta para abrir. Em adega de zona única, guarde tudo na faixa de guarda e tire a garrafa com antecedência (ou resfrie rápido) na hora de servir. Se a sua <a href="/adega-climatizada-esquentando-vinhos">adega está esquentando os vinhos</a>, temos um guia específico de diagnóstico para esse sintoma.</p>
      <h2>Umidade e rolha: o detalhe invisível</h2>
      <p>Entre 50% e 70% de umidade, a rolha de cortiça fica hidratada e veda a garrafa. Abaixo disso, a cortiça resseca, encolhe e deixa o oxigênio entrar — o vinho oxida e vira vinagre com o tempo. Acima disso, o risco é mofo nos rótulos e na própria rolha. Adegas com compressor controlam melhor esse equilíbrio; nas termoelétricas, um recipiente com água no interior ajuda em ambientes muito secos com ar-condicionado ligado o dia todo.</p>
      <h2>Onde instalar no litoral: maresia, sol e ventilação</h2>
      <p>Três erros dominam as chamadas que atendemos no litoral norte catarinense. Primeiro: porta de vidro recebendo sol direto na varanda ou na área gourmet — o vidro vira estufa e o sistema não vence o calor. Segundo: adega embutida sem folga de ventilação na marcenaria, abafando o condensador. Terceiro: maresia oxidando contatos e a serpentina externa em casas de praia que ficam fechadas fora da temporada. Sombra, ventilação ao redor e limpeza periódica do condensador resolvem a maior parte dos casos antes de virar defeito.</p>
      <h2>Organização e cuidados de rotina</h2>
      <p>Guarde as garrafas deitadas (rolha sempre úmida), evite abrir a porta a todo instante em dia de festa e não lote além da capacidade nominal: o ar frio precisa circular entre as garrafas. Limpe o interior com pano úmido e nada de produto perfumado — odor passa para a rolha. Uma vez por ano, vale a revisão preventiva com medição de temperatura real dentro da adega, porque o número do display nem sempre é a temperatura das garrafas.</p>
      <h2>Quando chamar a assistência técnica</h2>
      <p>Chame o técnico se a temperatura não baixa até a faixa ajustada, se há oscilação grande entre dia e noite, se forma gelo ou água acumulada no fundo, ou se o compressor trabalha sem parar. A Santa Catarina Refrigeração faz <a href="/conserto-de-adega">conserto de adega climatizada</a> em domicílio em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados.</p>
    `
  },
  {
    slug: "lava-e-seca-vazando-agua-causas",
    title: "Lava e seca vazando água: onde o vazamento nasce e o que fazer na hora",
    metaTitle: "Lava e Seca Vazando Água: Causas | SC Refrigeração",
    metaDescription: "Água embaixo da lava e seca, vazando pela porta, pelo filtro ou por trás? Localize a origem do vazamento, saiba o que conferir com segurança e quando chamar assistência em Navegantes e região.",
    category: "Diagnóstico & Dicas",
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    readTime: "6 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "O ponto onde a água aparece conta onde o problema está: porta, filtro, mangueiras ou bomba. Aprenda a ler o vazamento da lava e seca antes que ele vire dano no piso.",
    takeaways: [
      "Água na frente, embaixo da porta, quase sempre é borracha de vedação suja, ressecada ou rasgada — ou excesso de sabão fazendo espuma vazar.",
      "Vazamento ao escoar a água aponta para filtro da bomba solto/entupido, mangueira de drenagem furada ou bomba com vedação gasta.",
      "Água atrás da máquina costuma ser mangueira de entrada frouxa ou com a vedação da torneira vencida.",
      "Ao notar vazamento: feche o registro, tire da tomada e não rode outro ciclo até identificar a origem."
    ],
    faqs: [
      { question: "Por que a lava e seca vaza pela porta?", answer: "As causas mais comuns são a borracha de vedação (guarnição) com sujeira acumulada nas dobras, ressecada ou rasgada, e o excesso de sabão, que gera espuma demais e escapa pela porta. Limpar as dobras da borracha e dosar o sabão resolve os casos leves; borracha rasgada precisa de troca." },
      { question: "Vaza água só na hora de centrifugar: o que pode ser?", answer: "Vazamento que aparece na drenagem/centrifugação indica o caminho da saída de água: filtro da bomba mal rosqueado ou entupido, mangueira de drenagem furada ou solta, ou a própria bomba de drenagem com a vedação gasta. É também o quadro dos erros de drenagem que mostramos no guia de códigos de erro da lava e seca." },
      { question: "Posso continuar usando a lava e seca vazando um pouco?", answer: "Não é recomendado. Água em contato com a parte elétrica e com o motor é risco de curto e de dano maior, além de estragar piso e móveis da lavanderia. Feche o registro, desligue da tomada, seque o local e identifique a origem antes do próximo ciclo." },
      { question: "Vocês consertam lava e seca que está vazando?", answer: "Sim. A Santa Catarina Refrigeração faz conserto de lava e seca em domicílio em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados." }
    ],
    contentHtml: `
      <p><img src="/images/blog/lava-e-seca-vazando-agua-causas.svg" alt="Técnico inspecionando o filtro da bomba de lava e seca com água vazada no chão da lavanderia — Santa Catarina Refrigeração, Navegantes SC" width="1200" height="675" loading="lazy" style="width:100%;height:auto;border-radius:16px" /></p>
      <h2>Primeiro passo: pare a máquina e localize a água</h2>
      <p>Ao ver água no chão da lavanderia, feche o registro de entrada, desligue a lava e seca da tomada e seque ao redor. Depois observe: a água aparece na frente, embaixo da porta? Atrás da máquina? Só quando ela escoa ou centrifuga? Cada resposta aponta para um caminho diferente da água — enchimento, lavagem ou drenagem — e evita trocar peça no escuro.</p>
      <h2>Vazamento pela porta: borracha e espuma</h2>
      <p>A guarnição de borracha da porta acumula fiapos, moedas esquecidas e limo nas dobras, principalmente no clima úmido do litoral. Sujeira acumulada impede a vedação completa e a água escapa durante a lavagem. Limpe as dobras com pano úmido e confira se há rasgo ou ressecamento. A outra causa frequente é sabão demais (ou sabão comum em máquina que pede o de baixa espuma): a espuma sobe e vaza pela porta e pelo dispenser, parecendo defeito. Se a sua máquina também <a href="/blog/lava-e-seca-nao-seca-causas">não seca direito</a>, os dois sintomas podem ter a mesma raiz de manutenção atrasada.</p>
      <h2>Vazamento na drenagem: filtro, mangueira e bomba</h2>
      <p>Se a água surge quando a máquina escoa, o suspeito é o conjunto de drenagem: filtro da bomba (a portinhola na base frontal) mal rosqueado após a limpeza, entupido de fiapos, mangueira de saída furada ou com abraçadeira frouxa, e bomba de drenagem com vedação gasta. Limpar o filtro a cada poucos meses é manutenção básica — faça com a máquina desligada e um pano embaixo, porque sempre sai água residual. Os <a href="/blog/codigos-de-erro-lava-e-seca-lg-samsung">códigos de erro de drenagem (OE/5E)</a> costumam acompanhar esse quadro.</p>
      <h2>Água atrás da máquina: entrada e conexões</h2>
      <p>Poça atrás da lava e seca, mesmo com ela parada, aponta para a entrada de água: mangueira de admissão frouxa, vedação da rosca da torneira vencida ou mangueira ressecada. Em casas de praia de Navegantes, Penha e Balneário Piçarras que ficam fechadas, a borracha das conexões envelhece sem uso e o vazamento só aparece na primeira lavagem da temporada. Aperto e troca da vedação são simples, mas faça com o registro fechado.</p>
      <h2>O que conferir com segurança</h2>
      <p>Com a máquina desligada e o registro fechado, você pode: limpar as dobras da borracha da porta, limpar o filtro da bomba, conferir o aperto das mangueiras visíveis e revisar a dosagem do sabão. Não abra o gabinete, não mexa na bomba nem em chicotes elétricos com o piso molhado — esse é o limite seguro do faça-você-mesmo.</p>
      <h2>Quando chamar a assistência técnica</h2>
      <p>Chame o técnico se o vazamento continua após as conferências, se a borracha está rasgada, se há erro de drenagem no painel ou cheiro de queimado. A Santa Catarina Refrigeração faz <a href="/conserto-lava-e-seca-penha">conserto de lava e seca</a> em domicílio em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados.</p>
    `
  },
  {
    slug: "side-by-side-nao-gela-um-lado",
    title: "Side by Side não gela de um lado: por que só um compartimento perde o frio",
    metaTitle: "Side by Side Não Gela de Um Lado: Causas | SC Refrigeração",
    metaDescription: "Sua Side by Side gela o freezer mas não o refrigerador, ou o contrário? Entenda o papel do damper, do ventilador e do degelo e quando chamar assistência em Navegantes e região.",
    category: "Diagnóstico & Dicas",
    datePublished: "2026-12-17",
    dateModified: "2026-12-17",
    readTime: "6 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Na Side by Side, quem produz o frio é o freezer: o ar gelado passa para o lado do refrigerador por um duto controlado. Quando um lado perde temperatura, a causa quase sempre está nesse caminho do ar.",
    takeaways: [
      "Na maioria das Side by Side, só o freezer tem serpentina: o refrigerador recebe ar frio por um duto com damper.",
      "Gelo acumulado no fundo do freezer bloqueia a passagem de ar e o lado do refrigerador esquenta primeiro.",
      "Ventilador do evaporador parado ou damper travado deixam um lado sem circulação de ar frio.",
      "Borracha da porta do lado quente e excesso de potes encostados na saída de ar agravam o problema."
    ],
    faqs: [
      { question: "Por que a Side by Side gela o freezer mas não gela o refrigerador?", answer: "Porque o frio é produzido no freezer e o ar gelado chega ao refrigerador por um duto. Se esse duto está bloqueado por gelo, se o damper que regula a passagem travou fechado ou se o ventilador parou, o freezer continua gelando e o refrigerador perde temperatura." },
      { question: "Desligar a Side by Side por 24 horas resolve o gelo no duto?", answer: "Pode resolver temporariamente quando a causa é só gelo acumulado por porta mal fechada ou umidade excessiva. Se o gelo volta em poucos dias, há falha no sistema de degelo automático (sensor, resistência ou fusível) e o conserto precisa de diagnóstico técnico." },
      { question: "Lado do freezer da Side by Side não congela, mas o refrigerador gela: o que pode ser?", answer: "Nesse caso a suspeita muda: ventilador do condensador, sujeira na serpentina externa, borracha da porta do freezer ou início de perda de rendimento do compressor. Como o freezer exige a temperatura mais baixa, ele é o primeiro a mostrar perda de desempenho do sistema." },
      { question: "Vocês consertam Side by Side e French Door em domicílio?", answer: "Sim. A Santa Catarina Refrigeração faz conserto de Side by Side e French Door em domicílio em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados." }
    ],
    contentHtml: `
      <p><img src="/images/blog/side-by-side-nao-gela-um-lado.svg" alt="Técnico medindo a temperatura do freezer de geladeira Side by Side que não gela de um lado — Santa Catarina Refrigeração, Navegantes SC" width="1200" height="675" loading="lazy" style="width:100%;height:auto;border-radius:16px" /></p>
      <h2>Como a Side by Side distribui o frio</h2>
      <p>Diferente da geladeira duplex comum, a Side by Side e a French Door concentram a serpentina do evaporador no compartimento do freezer. Um ventilador empurra o ar gelado para o freezer e, por um duto lateral, para o refrigerador. Quem dosifica quanto ar frio passa para o lado do refrigerador é uma portinhola chamada damper, manual ou eletrônica conforme o modelo. Por isso, quando um lado perde o frio e o outro continua normal, o defeito raramente é o compressor: quase sempre está no caminho desse ar.</p>
      <h2>Gelo no fundo do freezer bloqueando o duto</h2>
      <p>É a causa mais comum. Quando o degelo automático falha — sensor, resistência ou fusível do kit de degelo — o gelo cresce sobre a serpentina e fecha a passagem de ar para o refrigerador. O sintoma clássico: freezer gelando bem (às vezes até demais, com gelo visível nas paredes e nos alimentos) e refrigerador morno, com bebidas que não gelam. É o mesmo mecanismo que explicamos no guia de <a href="/blog/geladeira-nao-gela-7-causas">geladeira que não gela</a>, concentrado em um lado só.</p>
      <h2>Ventilador do evaporador e damper</h2>
      <p>Se o ventilador que distribui o ar para, o frio fica preso no freezer. Sinal típico: silêncio anormal com a porta fechada e ruído que muda ao abrir e fechar a porta do freezer (em muitos modelos o ventilador desliga com a porta aberta). Já o damper travado fechado impede a passagem mesmo com o ventilador bom; travado aberto, congela alimentos no refrigerador. Os dois diagnósticos exigem medição e desmontagem parcial — não tente forçar a portinhola com objetos, ela quebra fácil.</p>
      <h2>Borracha, organização interna e maresia</h2>
      <p>No litoral de Navegantes, Penha e Balneário Piçarras, a maresia resseca a borracha das portas. Porta do refrigerador mal vedada deixa entrar ar quente e úmido sem parar: o lado esquenta e ainda forma mais gelo no freezer, alimentando o problema. Some a isso potes e garrafas encostados na saída de ar do duto e prateleiras lotadas bloqueando a circulação. Faça o teste da folha de papel na porta e reorganize o interior sem encostar nada nas saídas de ar antes de concluir que é defeito.</p>
      <h2>O que conferir com segurança</h2>
      <p>Confira se as duas portas fecham por completo, se nada bloqueia as saídas de ar internas, se o ajuste de temperatura não foi alterado por engano e se há gelo visível no fundo do freezer. Se houver gelo espesso, desligar da tomada por 24 horas com as portas abertas derrete o bloqueio e serve como teste: se o problema voltar em uma ou duas semanas, a falha é do degelo automático e precisa de técnico.</p>
      <h2>Quando chamar a assistência técnica</h2>
      <p>Chame o técnico se um lado continua morno após as conferências, se o gelo volta rápido, se o ventilador não gira ou faz ruído estranho, ou se o painel mostra código de erro. A Santa Catarina Refrigeração faz <a href="/conserto-de-side-by-side">conserto de Side by Side</a> em domicílio em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados.</p>
    `
  },
  {
    slug: "chopeira-nao-gela-o-que-fazer",
    title: "Chopeira não gela: causas mais comuns em bares, restaurantes e em casa",
    metaTitle: "Chopeira Não Gela: Causas e O Que Fazer | SC Refrigeração",
    metaDescription: "Chopeira saindo quente, com espuma demais ou sem gelar o barril? Veja as causas mais comuns, o que conferir com segurança e quando chamar assistência no litoral norte de SC.",
    category: "Refrigeração Comercial",
    datePublished: "2026-12-17",
    dateModified: "2026-12-17",
    readTime: "6 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Pré-resfriador sujo, banco de gelo derretido, termostato desregulado e condensador abafado embaixo do balcão: os motivos de a chopeira perder o ponto bem na alta temporada.",
    takeaways: [
      "Chopeira a gelo depende do banco de gelo formado no pré-resfriador: sem ele, o chope sai quente e espumando.",
      "Condensador sujo ou abafado embaixo do balcão é causa frequente em bares e quiosques de praia.",
      "Espuma excessiva nem sempre é defeito: pressão do CO2 e temperatura do barril também entram na conta.",
      "Na alta temporada, a manutenção preventiva antes do verão evita parar de vender no pico."
    ],
    faqs: [
      { question: "Por que a chopeira só espuma e o chope sai quente?", answer: "Espuma em excesso com chope quente costuma indicar temperatura alta no pré-resfriador (banco de gelo insuficiente ou sistema sem rendimento) ou barril armazenado quente. Pressão de CO2 fora do ajuste do estilo também gera espuma, mas não esquenta a bebida: se sai quente, a suspeita principal é refrigeração." },
      { question: "Quanto tempo a chopeira leva para gelar depois de ligada?", answer: "Depende do modelo e da temperatura ambiente, mas o banco de gelo do pré-resfriador leva horas para se formar por completo. Ligar a chopeira só na hora de abrir o bar, em pleno verão, quase sempre resulta nas primeiras tiragens quentes. O ideal é ligar com antecedência, conforme o manual do equipamento." },
      { question: "Posso limpar o condensador da chopeira sozinho?", answer: "A limpeza externa com pincel ou aspirador, com o equipamento desligado da tomada, é segura e ajuda muito, principalmente em quiosques com areia e maresia. Já abrir o compartimento do compressor, mexer em tubulação ou em gás refrigerante é serviço técnico." },
      { question: "Vocês atendem chopeira de bar e restaurante na temporada?", answer: "Sim. A Santa Catarina Refrigeração atende chopeiras residenciais e comerciais em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados." }
    ],
    contentHtml: `
      <p><img src="/images/blog/chopeira-nao-gela-o-que-fazer.svg" alt="Técnico fazendo manutenção na unidade de refrigeração de chopeira em bar de praia — Santa Catarina Refrigeração, Navegantes SC" width="1200" height="675" loading="lazy" style="width:100%;height:auto;border-radius:16px" /></p>
      <h2>Como a chopeira gela a bebida</h2>
      <p>Na chopeira elétrica mais comum em bares, restaurantes e áreas gourmet, o chope passa por uma serpentina mergulhada em água gelada dentro do pré-resfriador. O sistema de refrigeração forma um banco de gelo ao redor dessa serpentina, e é esse gelo que resfria a bebida no caminho até a torre. Se o banco de gelo não se forma ou derrete ao longo do dia, o chope sai cada vez mais quente — e a espuma aumenta junto.</p>
      <h2>Banco de gelo insuficiente e termostato</h2>
      <p>Termostato desregulado, sensor com defeito ou sistema com baixo rendimento fazem o pré-resfriador não formar gelo suficiente para a demanda. Em dias de casa cheia no verão de Navegantes, Penha e Balneário Piçarras, a tiragem contínua derrete o banco mais rápido do que ele se refaz, e o problema aparece justamente no horário de pico. Ligar o equipamento com antecedência e não armazenar o barril em local quente são parte da solução operacional.</p>
      <h2>Condensador sujo, abafado e maresia</h2>
      <p>O condensador da chopeira costuma ficar embaixo do balcão, em espaço apertado e quente. Poeira, gordura de cozinha, areia e maresia formam uma manta sobre a serpentina externa que impede a troca de calor: o compressor trabalha sem parar, o consumo sobe e a refrigeração cai. É a mesma lógica da <a href="/blog/manutencao-preventiva-camara-fria">manutenção preventiva em refrigeração comercial</a>: limpeza periódica evita a parada no pior momento.</p>
      <h2>Espuma demais: refrigeração ou regulagem?</h2>
      <p>Nem toda espuma é defeito da chopeira. Pressão do cilindro de CO2 fora do ponto, mangueiras longas demais expostas ao calor e barril guardado quente também enchem o copo de espuma. A diferença prática: problema de regulagem espuma desde a primeira tiragem com a bebida gelada; problema de refrigeração piora ao longo do dia, com o chope visivelmente mais quente. Se a sua é uma <a href="/blog/cervejeira-nao-gela-o-que-fazer">cervejeira que não gela</a>, o diagnóstico é outro e temos um guia específico para ela.</p>
      <h2>O que conferir com segurança</h2>
      <p>Verifique se o pré-resfriador está ligado com antecedência suficiente, se há gelo formado na água do reservatório (com o equipamento desligado para qualquer abertura), se o condensador está limpo e com espaço para ventilar, e se o barril fica em local fresco. Não ajuste a pressão do CO2 no escuro nem abra o circuito de gás: regulagem errada mascara o defeito real e pode danificar o equipamento.</p>
      <h2>Quando chamar a assistência técnica</h2>
      <p>Chame o técnico se a chopeira não forma banco de gelo, se o compressor não desliga nunca, se há ruído ou cheiro de queimado, ou se o chope continua quente mesmo com o equipamento ligado há horas. A Santa Catarina Refrigeração faz <a href="/chopeiras">conserto de chopeiras</a> em domicílio e no local do comércio em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados.</p>
    `
  },
  {
    slug: "geladeira-vazando-agua-causas",
    title: "Geladeira vazando água: causas mais comuns e o que fazer",
    metaTitle: "Geladeira Vazando Água: Causas e O Que Fazer | SC Refrigeração",
    metaDescription: "Geladeira vazando água por baixo, por dentro ou atrás? Veja as causas mais comuns, o que conferir com segurança e quando chamar assistência em Navegantes e região.",
    category: "Diagnóstico & Dicas",
    datePublished: "2026-12-15",
    dateModified: "2026-12-15",
    readTime: "6 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Dreno de degelo entupido, bandeja trincada, borracha gasta e gelo acumulado estão entre as causas mais frequentes de água no chão da cozinha. Saiba diferenciar cada uma pelo local do vazamento.",
    takeaways: [
      "Água dentro, no fundo do refrigerador, costuma indicar dreno de degelo entupido.",
      "Poça embaixo ou atrás da geladeira pode ser bandeja de evaporação trincada ou transbordando.",
      "Suor e gotas na porta apontam para borracha de vedação gasta, comum com a maresia do litoral.",
      "Se o vazamento vem acompanhado de perda de refrigeração, desligue e chame o técnico."
    ],
    faqs: [
      { question: "Geladeira vazando água por baixo é perigoso?", answer: "Água perto de tomada, fiação e do compressor é risco elétrico. Seque o chão, evite pisar descalço na poça e, se o vazamento for grande ou contínuo, desligue a geladeira da tomada até o diagnóstico. Vazamento pequeno e antigo também apodrece móveis e o piso." },
      { question: "Posso desentupir o dreno da geladeira sozinho?", answer: "Em alguns modelos o orifício do dreno fica visível no fundo do compartimento e pode ser limpo com cuidado, sem objetos pontiagudos. Se a água volta em poucos dias, o entupimento está mais fundo ou há gelo bloqueando o canal, e aí o serviço precisa de desmontagem técnica." },
      { question: "Por que forma água dentro da geladeira, embaixo das gavetas?", answer: "Na maioria dos casos é o dreno do degelo automático entupido: a água que deveria descer para a bandeja sobre o motor transborda para dentro. Também pode ser excesso de umidade por borracha gasta ou porta que não fecha por completo." },
      { question: "Vocês consertam geladeira vazando água em domicílio?", answer: "Sim. A Santa Catarina Refrigeração atende em domicílio em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados." }
    ],
    contentHtml: `
      <p><img src="/images/blog/geladeira-vazando-agua-causas.svg" alt="Técnico inspecionando geladeira vazando água no chão da cozinha — Santa Catarina Refrigeração, Navegantes SC" width="1200" height="675" loading="lazy" style="width:100%;height:auto;border-radius:16px" /></p>
      <h2>O local da água já entrega a causa provável</h2>
      <p>Antes de pensar em peça quebrada, observe onde a água aparece. Água acumulada dentro da geladeira, sob as gavetas de legumes, aponta para o dreno de degelo. Poça no chão, embaixo ou atrás do equipamento, aponta para a bandeja de evaporação. Gotas e suor na porta e nas laterais apontam para vedação. Cada caso tem conserto diferente, e confundir os três é o motivo de muita geladeira voltar a vazar depois de um reparo apressado.</p>
      <h2>Dreno de degelo entupido</h2>
      <p>Nas geladeiras Frost Free, a água do degelo automático desce por um canal até a bandeja sobre o compressor, onde evapora com o calor do motor. Restos de alimento, lodo e gelo podem bloquear esse canal. O resultado é água escorrendo para dentro do refrigerador e, em casos avançados, gelo acumulado no fundo do freezer bloqueando a circulação de ar — a geladeira passa a gelar mal embaixo, como explicamos no guia de <a href="/blog/geladeira-nao-gela-7-causas">geladeira que não gela</a>.</p>
      <h2>Bandeja de evaporação trincada ou transbordando</h2>
      <p>A bandeja que fica sobre o compressor pode trincar com o calor e o tempo, ou transbordar quando o degelo produz água demais, por exemplo com a porta abrindo toda hora em dias de festa. A água então escorre para o chão, geralmente atrás ou embaixo da geladeira, e muita gente confunde com vazamento de cano da cozinha.</p>
      <h2>Borracha de vedação gasta e maresia</h2>
      <p>No litoral de Navegantes, Penha e Balneário Piçarras, a maresia resseca a borracha de vedação. Com a porta mal vedada, entra ar quente e úmido sem parar: forma suor nas paredes internas, gotas escorrem, o motor trabalha mais e o consumo sobe. Faça o teste da folha de papel: feche a porta sobre uma folha e puxe; se sair sem resistência, a borracha não está vedando.</p>
      <h2>Gelo acumulado e falha no degelo automático</h2>
      <p>Quando o kit de degelo (sensor, resistência ou fusível) falha, o gelo toma conta da serpentina do freezer. Além de bloquear o ar frio, esse gelo derrete de uma vez quando o equipamento é desligado ou a energia cai, gerando uma enxurrada inesperada. Se a sua geladeira vazou depois de uma falta de luz, veja também o guia sobre <a href="/blog/geladeira-sem-energia-quanto-tempo-alimentos">geladeira sem energia</a>.</p>
      <h2>O que você pode conferir com segurança</h2>
      <p>Seque a água, confira se a porta fecha por completo sem potes encostando na borracha, verifique o nivelamento (geladeira inclinada para a frente faz a água escorrer para fora) e observe por um dia onde a água reaparece. Não use faca ou objeto pontiagudo para quebrar gelo: a tubulação de alumínio fura fácil e o prejuízo é grande.</p>
      <h2>Quando chamar a assistência técnica</h2>
      <p>Chame o técnico se o vazamento volta em poucos dias, se há gelo espesso no fundo do freezer, se a geladeira perdeu refrigeração ou se a água aparece perto de fiação e tomada. A Santa Catarina Refrigeração faz <a href="/conserto-de-geladeira">conserto de geladeira</a> em domicílio em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados.</p>
    `
  },
  {
    slug: "frigobar-nao-gela-o-que-fazer",
    title: "Frigobar não gela: o que conferir antes de chamar o técnico",
    metaTitle: "Frigobar Não Gela: Causas e O Que Fazer | SC Refrigeração",
    metaDescription: "Frigobar parou de gelar ou só refresca? Veja as causas mais comuns em pousadas, hotéis e casas de praia, o que conferir com segurança e quando chamar assistência.",
    category: "Diagnóstico & Dicas",
    datePublished: "2026-12-15",
    dateModified: "2026-12-15",
    readTime: "5 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Termostato, borracha ressecada pela maresia, ventilação abafada dentro do móvel e vazamento de gás: entenda por que o frigobar perde rendimento, principalmente na temporada de verão.",
    takeaways: [
      "Frigobar embutido sem respiro no móvel superaquece e gela pouco, mesmo sem defeito.",
      "Borracha ressecada pela maresia é causa frequente em pousadas e casas de praia.",
      "Gás de frigobar não acaba sozinho: se faltou, há vazamento para localizar e corrigir.",
      "Motor que estala e não parte pede desligar da tomada e chamar o técnico."
    ],
    faqs: [
      { question: "Frigobar precisa de espaço de ventilação ao redor?", answer: "Sim. O calor retirado de dentro precisa sair pela parte traseira e pelas laterais. Frigobar totalmente embutido em móvel fechado, sem respiro, trabalha forçado, gela pouco e pode queimar o compressor. Siga as distâncias do manual do modelo." },
      { question: "Qual a temperatura normal de um frigobar?", answer: "Depende do modelo e do ajuste do termostato, mas em geral o compartimento principal trabalha entre 2°C e 8°C. Bebidas colocadas quentes e em grande quantidade levam horas para gelar em um frigobar pequeno; reponha aos poucos." },
      { question: "Frigobar com gelo acumulado na parede interna é defeito?", answer: "Uma camada fina pode ser normal em modelos de degelo manual. Gelo espesso indica entrada de ar úmido pela borracha, porta mal fechada ou termostato que não desliga. Esse gelo isola a parede de troca de calor e o frigobar passa a gelar menos." },
      { question: "Vocês atendem frigobar de pousada e hotel?", answer: "Sim. A Santa Catarina Refrigeração atende frigobares residenciais e de pousadas e hotéis em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região, em domicílio, pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados." }
    ],
    contentHtml: `
      <p><img src="/images/blog/frigobar-nao-gela-o-que-fazer.svg" alt="Técnico verificando a borracha de frigobar que não gela em pousada — Santa Catarina Refrigeração, Navegantes SC" width="1200" height="675" loading="lazy" style="width:100%;height:auto;border-radius:16px" /></p>
      <h2>Primeiro, confira o básico</h2>
      <p>Verifique se o frigobar está ligado na tomada correta, se o disjuntor não desarmou e se o termostato não foi girado para o mínimo por engano — em pousada e casa de praia, hóspede e visita mexem no botão sem perceber. Confira também se a porta fecha por completo: garrafas altas na porta e prateleiras fora do lugar deixam uma fresta que acaba com a refrigeração de um equipamento pequeno.</p>
      <h2>Ventilação abafada: o erro mais comum na instalação</h2>
      <p>Frigobar embutido em móvel de quarto, área gourmet ou escritório precisa de respiro atrás e nas laterais para dissipar o calor do condensador. Sem esse respiro, o motor trabalha sem parar, o interior só refresca e o consumo sobe. Na temporada de verão do litoral catarinense, com o ambiente quente e o frigobar cheio de bebidas, esse problema aparece de uma vez.</p>
      <h2>Borracha de vedação e maresia</h2>
      <p>A borracha ressecada ou deformada deixa entrar ar quente e úmido, forma gelo na parede interna e faz o frigobar perder temperatura. Em Navegantes, Penha e Balneário Piçarras, a maresia acelera esse desgaste. Faça o teste da folha de papel na porta: se a folha sai sem resistência ao puxar, a vedação está comprometida.</p>
      <h2>Termostato, relé de partida e compressor</h2>
      <p>Se o frigobar não liga de jeito nenhum, as suspeitas são termostato, relé de partida e protetor térmico. Estalo repetitivo a cada poucos minutos, sem o motor partir, é sinal clássico de relé ou protetor: desligue da tomada para não danificar o compressor e chame a assistência. Oscilações de energia e raios de verão também queimam esses componentes.</p>
      <h2>E o gás do frigobar?</h2>
      <p>O gás refrigerante circula em circuito fechado e não se gasta com o tempo. Se o motor funciona direto e o frigobar não gela, pode haver vazamento em tubulação ou solda — situação parecida com a que explicamos no guia <a href="/blog/gas-da-geladeira-acabou-mitos-e-verdades">o gás da geladeira acabou?</a>. A correção é localizar e vedar o vazamento antes de qualquer recarga; só completar o gás resolve por poucos dias.</p>
      <h2>Quando chamar a assistência técnica</h2>
      <p>Chame o técnico se o motor estala e não parte, se há cheiro de queimado, se o disjuntor cai ao ligar, se forma gelo espesso rápido ou se a temperatura não baixa mesmo após as conferências básicas. A Santa Catarina Refrigeração faz <a href="/conserto-de-frigobar">conserto de frigobar</a> em domicílio em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados.</p>
    `
  },
  {
    slug: "freezer-horizontal-ou-vertical-qual-escolher",
    title: "Freezer horizontal ou vertical: qual escolher para casa, comércio e casa de praia",
    metaTitle: "Freezer Horizontal ou Vertical: Qual Escolher? | SC Refrigeração",
    metaDescription: "Freezer horizontal ou vertical? Compare capacidade, organização, consumo, degelo e uso no comércio e na casa de praia para escolher o modelo certo em Navegantes e região.",
    category: "Guia de Compra & Uso",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    readTime: "6 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Capacidade útil, organização, abertura da tampa, degelo e espaço ocupado: os critérios práticos que decidem entre freezer horizontal e vertical para residência, mercado, restaurante e casa de praia no litoral catarinense.",
    takeaways: [
      "Freezer horizontal guarda mais volume no mesmo preço e perde menos frio ao abrir, mas ocupa mais chão e dificulta achar itens no fundo.",
      "Freezer vertical organiza por prateleiras e gavetas e ocupa menos espaço de piso, ideal para cozinha e área de serviço apertadas.",
      "No comércio com abertura frequente, tampa de vidro e organização por cestos fazem mais diferença que o formato sozinho.",
      "Em casa de praia, pense no uso fora de temporada: borracha, maresia e degelo pesam tanto quanto a capacidade."
    ],
    faqs: [
      { question: "Freezer horizontal gasta menos energia que o vertical?", answer: "Em geral, o horizontal perde menos ar frio a cada abertura, porque o ar gelado fica retido no fundo da cuba. Mas o consumo real depende de capacidade, vedação da tampa, temperatura regulada e frequência de abertura. Compare a etiqueta de consumo dos modelos que você está avaliando, na mesma faixa de litros." },
      { question: "Qual freezer é melhor para mercado e restaurante?", answer: "Para exposição e venda, o horizontal com tampa de vidro é o mais usado, porque o cliente vê o produto sem abrir. Para estoque interno e organização por tipo de alimento, o vertical com prateleiras facilita a separação e a conferência rápida. Muitos comércios usam os dois: exposição no salão e estoque no fundo." },
      { question: "Freezer vertical frost free precisa de degelo manual?", answer: "Não. Modelos frost free fazem o degelo automático e não acumulam gelo nas paredes. Já freezers horizontais e verticais de degelo manual precisam ser desligados periodicamente para retirar a camada de gelo, que funciona como isolante e faz o equipamento gastar mais." },
      { question: "Vocês consertam freezer horizontal e vertical em domicílio?", answer: "Sim. A Santa Catarina Refrigeração atende freezers horizontais e verticais, residenciais e comerciais, em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região, pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados." }
    ],
    contentHtml: `
      <p><img src="/images/blog/freezer-horizontal-ou-vertical-qual-escolher.svg" alt="Freezer horizontal e freezer vertical abertos com alimentos congelados — Santa Catarina Refrigeração, Navegantes SC" width="1200" height="675" loading="lazy" style="width:100%;height:auto;border-radius:16px" /></p>
      <h2>A diferença prática entre os dois formatos</h2>
      <p>O freezer horizontal é uma cuba com tampa que abre para cima: o frio fica concentrado no fundo, a capacidade útil é grande e ele aceita peças inteiras e volumes irregulares. O freezer vertical abre como uma geladeira, com prateleiras e gavetas: você enxerga tudo de frente, mas o ar frio escapa a cada abertura de porta. Nenhum dos dois é melhor em tudo — a escolha certa depende de espaço, rotina de uso e tipo de alimento guardado.</p>
      <h2>Quando o freezer horizontal compensa mais</h2>
      <p>Escolha o horizontal se a prioridade é guardar muito volume: compras do mês, carnes para churrasco, peixes e frutos do mar da temporada, estoque de restaurante ou de mercado. Ele também é o formato clássico de exposição com tampa de vidro no comércio. Os pontos de atenção são o espaço de piso que ele ocupa, a dificuldade de alcançar itens no fundo da cuba e o degelo manual na maioria dos modelos — camada grossa de gelo nas paredes isola o frio e aumenta o consumo.</p>
      <h2>Quando o freezer vertical compensa mais</h2>
      <p>Escolha o vertical se o espaço de chão é curto e a organização manda: prateleiras e gavetas separam carnes, massas, sorvetes e marmitas, e ninguém precisa cavar a cuba para achar um pacote. Modelos frost free dispensam o degelo manual, o que ajuda muito em apartamento e casa de praia. Em compensação, a capacidade por litro costuma custar mais e cada abertura de porta troca o ar frio por ar quente da cozinha.</p>
      <h2>Casa de praia no litoral: maresia e fora de temporada</h2>
      <p>Em Navegantes, Penha, Balneário Piçarras e Balneário Camboriú, a maresia resseca borrachas de vedação e corrói grades e dobradiças. Se o freezer fica meses desligado fora de temporada, esvazie, faça o degelo, seque bem o interior e deixe a tampa ou porta entreaberta para não criar mofo. Ao religar na temporada, confira a vedação com o teste da folha de papel: feche a porta sobre uma folha e puxe — se sair sem resistência, a borracha não está vedando.</p>
      <h2>Capacidade: como não errar no tamanho</h2>
      <p>Pense no maior volume que você realmente guarda, não na média. Freezer grande demais e quase vazio trabalha forçado para manter o frio e gasta energia à toa; freezer pequeno demais fica superlotado, bloqueia a circulação de ar e congela mal. Deixe espaço entre os pacotes, não encoste alimentos nas paredes de troca de calor e evite guardar comida ainda quente.</p>
      <h2>Já tem freezer e ele não congela direito?</h2>
      <p>Antes de trocar de equipamento, vale diagnosticar: termostato desregulado, borracha gasta, condensador empoeirado, ventilador parado e vazamento de gás estão entre as causas mais comuns — veja nosso guia de <a href="/freezer-nao-congela">freezer que não congela</a>. A Santa Catarina Refrigeração faz <a href="/conserto-de-freezer">conserto de freezer horizontal e vertical</a> em domicílio em Navegantes e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados.</p>
    `
  },
  {
    slug: "geladeira-sem-energia-quanto-tempo-alimentos",
    title: "Faltou luz: quanto tempo a geladeira e o freezer seguram os alimentos",
    metaTitle: "Geladeira Sem Energia: Quanto Tempo os Alimentos Duram? | SC Refrigeração",
    metaDescription: "Acabou a energia? Saiba quanto tempo geladeira e freezer mantêm os alimentos seguros com a porta fechada, o que descartar e como proteger o equipamento na volta da luz.",
    category: "Diagnóstico & Dicas",
    datePublished: "2026-12-12",
    dateModified: "2026-12-12",
    readTime: "5 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Com a porta fechada, a geladeira segura o frio por algumas horas e o freezer cheio por muito mais. Veja os tempos de referência, os sinais de descarte e os cuidados com o compressor quando a energia volta.",
    takeaways: [
      "Com a porta fechada, a geladeira mantém os alimentos seguros por cerca de 4 horas sem energia.",
      "Freezer cheio e fechado segura a temperatura por cerca de 48 horas; meio cheio, cerca de 24 horas.",
      "Cada abertura de porta encurta esses prazos: durante a queda, só abra se for indispensável.",
      "Na volta da energia, espere alguns minutos antes de religar e confira se o motor partiu normalmente."
    ],
    faqs: [
      { question: "Posso abrir a geladeira durante a falta de energia?", answer: "Evite. Cada abertura troca o ar frio de dentro pelo ar quente do ambiente e encurta o tempo de conservação. Se precisar pegar algo, planeje antes, pegue tudo de uma vez e feche rápido. Os prazos de referência valem para a porta mantida fechada." },
      { question: "Alimento descongelou no freezer. Posso recongelar?", answer: "Se o alimento ainda está frio ao toque e com cristais de gelo, em geral pode ser recongelado ou cozinhado logo. Se descongelou por completo e ficou horas em temperatura ambiente, o seguro é descartar — principalmente carnes, peixes, laticínios e comida pronta. Na dúvida, não arrisque: cheiro e aparência nem sempre denunciam contaminação." },
      { question: "A energia voltou e a geladeira não liga. O que pode ser?", answer: "Confira tomada, disjuntor e se outros aparelhos ligaram. Oscilações e picos na volta da energia podem queimar relé de partida, protetor térmico ou placa eletrônica. Se o motor estala e não parte, desligue da tomada e chame a assistência para não danificar o compressor." },
      { question: "Vocês atendem geladeira que parou depois de queda de energia?", answer: "Sim. A Santa Catarina Refrigeração atende em domicílio em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados." }
    ],
    contentHtml: `
      <p><img src="/images/blog/geladeira-sem-energia-quanto-tempo-alimentos.svg" alt="Geladeira aberta durante falta de energia em cozinha ao entardecer — Santa Catarina Refrigeração, Navegantes SC" width="1200" height="675" loading="lazy" style="width:100%;height:auto;border-radius:16px" /></p>
      <h2>Os tempos de referência com a porta fechada</h2>
      <p>Sem energia e com a porta fechada, uma geladeira mantém os alimentos em temperatura segura por cerca de 4 horas. O freezer segura por bem mais tempo: cheio, cerca de 48 horas; meio cheio, cerca de 24 horas. Esses são valores de referência de segurança alimentar e caem rápido se a porta for aberta várias vezes ou se o ambiente estiver muito quente, como nas tardes de verão do litoral catarinense.</p>
      <h2>O que fazer durante a queda de energia</h2>
      <p>Mantenha geladeira e freezer fechados e resista à curiosidade de conferir a temperatura toda hora. Se a previsão de retorno for longa, agrupe os alimentos mais perecíveis, coloque gelo ou bolsas térmicas congeladas junto deles e, se possível, transfira carnes e laticínios para o freezer, que conserva o frio por mais tempo. Anote o horário em que a energia caiu para decidir depois o que ainda está seguro.</p>
      <h2>O que descartar quando a luz voltar</h2>
      <p>Alimentos perecíveis que ficaram mais de 2 horas acima de 4°C devem ser descartados: carnes, peixes, frango, leite e derivados, ovos cozidos, comida pronta e molhos abertos entram nessa lista. Congelados que ainda têm cristais de gelo e estão frios ao toque podem ser recongelados ou preparados na hora. Não prove para testar: contaminação nem sempre altera cheiro ou sabor.</p>
      <h2>Cuidados com o equipamento na volta da energia</h2>
      <p>A volta da luz costuma vir com oscilação de tensão, e é nesse momento que relés, placas eletrônicas e compressores sofrem. Se puder, desligue a geladeira da tomada durante a queda e religue alguns minutos depois que a energia estabilizar. Evite ligar e desligar repetidamente em intervalos curtos: o compressor precisa de pausa para equalizar a pressão antes de partir de novo.</p>
      <h2>Sinais de que a queda danificou a geladeira</h2>
      <p>Chame a assistência se, depois do retorno, o motor estala e não parte, o disjuntor cai ao ligar, há cheiro de queimado, o painel apita ou pisca sem parar, ou a geladeira liga mas não gela — veja também nosso guia de <a href="/blog/geladeira-nao-gela-7-causas">geladeira que não gela</a>. A Santa Catarina Refrigeração faz <a href="/conserto-de-geladeira">conserto de geladeira</a> em domicílio em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados.</p>
    `
  },
  {
    slug: "cervejeira-nao-gela-o-que-fazer",
    title: "Cervejeira não gela: o que fazer antes de chamar o técnico",
    metaTitle: "Cervejeira Não Gela: Causas e O Que Fazer | SC Refrigeração",
    metaDescription: "Cervejeira parou de gelar ou não atinge a temperatura ideal? Veja as causas mais comuns, o que conferir com segurança e quando chamar assistência em Navegantes e região.",
    category: "Diagnóstico & Dicas",
    datePublished: "2026-12-11",
    dateModified: "2026-12-11",
    readTime: "6 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Termostato, condensador sujo, ventilador, borracha e gás: entenda por que a cervejeira perde rendimento, principalmente no calor do litoral, e quais conferências você pode fazer sem abrir o equipamento.",
    takeaways: [
      "Cervejeira cheia demais ou com a porta abrindo toda hora perde temperatura e demora a recuperar.",
      "Condensador empoeirado é uma das causas mais frequentes de cervejeira que não gela no verão.",
      "Gás refrigerante não acaba sozinho: se faltou gás, existe vazamento para localizar e corrigir.",
      "Se o motor liga e desliga em ciclos curtos, desligue da tomada e chame o técnico para não queimar o compressor."
    ],
    faqs: [
      { question: "Qual a temperatura ideal de uma cervejeira?", answer: "Depende do modelo e do uso: cervejeiras residenciais costumam trabalhar entre -2°C e 4°C, e as comerciais de exposição geralmente entre 0°C e 4°C. Confira o manual do seu equipamento e evite regular no mínimo absoluto sem necessidade, pois isso força o compressor." },
      { question: "Posso colocar cerveja quente na cervejeira para gelar rápido?", answer: "Pode, mas em quantidade moderada. Encher a cervejeira de garrafas quentes de uma vez eleva a temperatura interna e exige horas de trabalho contínuo do motor. O ideal é repor aos poucos e manter parte do estoque já gelado." },
      { question: "A cervejeira faz gelo na parede interna. É normal?", answer: "Uma leve camada pode aparecer em modelos de degelo manual, mas gelo espesso indica entrada de ar úmido (borracha gasta ou porta mal fechada) ou falha no controle de temperatura. Gelo acumulado isola a serpentina e faz a cervejeira gelar menos." },
      { question: "Vocês atendem cervejeira comercial em bares e mercados?", answer: "Sim. A Santa Catarina Refrigeração atende cervejeiras residenciais e comerciais em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região, com atendimento em domicílio pelo WhatsApp (47) 99224-5172." }
    ],
    contentHtml: `
      <p><img src="/images/blog/cervejeira-nao-gela-o-que-fazer.svg" alt="Técnico consertando cervejeira que não gela — Santa Catarina Refrigeração, Navegantes SC" width="1200" height="675" loading="lazy" style="width:100%;height:auto;border-radius:16px" /></p>
      <h2>Primeiro, confira o básico (sem abrir o equipamento)</h2>
      <p>Antes de pensar em defeito, verifique se a cervejeira está ligada na tomada correta, se o disjuntor não desarmou e se o termostato ou controlador digital não foi alterado sem querer. Confira também se a porta fecha por completo: garrafas encostadas na borracha e prateleiras fora do trilho são causas simples e muito comuns de perda de temperatura em bares e casas de praia.</p>
      <h2>Condensador sujo: o vilão do verão no litoral</h2>
      <p>O condensador é a grade que troca calor com o ambiente. Em cozinhas, bares e áreas gourmet, ele acumula poeira e gordura e passa a trabalhar forçado: a cervejeira gela pouco, o motor não desliga e o consumo de energia sobe. A limpeza periódica dessa grade, sempre com o equipamento desligado da tomada, faz parte da manutenção preventiva e evita a queima do compressor.</p>
      <h2>Ventiladores, borracha e circulação de ar</h2>
      <p>Cervejeiras comerciais dependem de ventiladores internos e externos para circular o ar frio e resfriar o condensador. Se um ventilador para, a temperatura sobe mesmo com o motor funcionando. Já a borracha de vedação ressecada pela maresia deixa entrar ar quente e úmido, formando gelo na serpentina e água no fundo do equipamento.</p>
      <h2>Termostato, sensor e placa eletrônica</h2>
      <p>Quando o sensor de temperatura descalibra ou o termostato falha, a cervejeira pode desligar cedo demais (não gela) ou nunca desligar (congela as garrafas). Oscilações de energia e raios, comuns nas tempestades de verão em Santa Catarina, também danificam placas eletrônicas e controladores digitais.</p>
      <h2>E o gás? Cervejeira precisa de recarga?</h2>
      <p>O gás refrigerante circula em circuito fechado e não se gasta com o tempo. Se a cervejeira perdeu gás, há um vazamento em tubulação, solda ou válvula que precisa ser localizado, corrigido e só então feita a recarga na quantidade correta. Recarregar sem corrigir o vazamento resolve por poucos dias e sai mais caro.</p>
      <h2>Quando chamar a assistência técnica</h2>
      <p>Chame o técnico se o motor estala e não parte, se há cheiro de queimado, se o disjuntor cai ao ligar, se forma gelo espesso rapidamente ou se a temperatura não baixa mesmo após as conferências básicas. A Santa Catarina Refrigeração atende em domicílio em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados.</p>
    `
  },
  {
    slug: "geladeira-fazendo-barulho-causas",
    title: "Geladeira fazendo barulho: quais sons são normais e quais indicam defeito",
    metaTitle: "Geladeira Fazendo Barulho: Causas e Sinais de Defeito | SC Refrigeração",
    metaDescription: "Geladeira com barulho de estalo, vibração, zumbido ou água correndo? Saiba quais ruídos são normais, quais indicam defeito e quando chamar assistência em Navegantes e região.",
    category: "Diagnóstico & Dicas",
    datePublished: "2026-12-11",
    dateModified: "2026-12-11",
    readTime: "5 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Estalos, vibração, zumbido alto e barulho de água: aprenda a diferenciar os sons normais do funcionamento da geladeira dos ruídos que anunciam defeito no compressor, ventilador ou relé de partida.",
    takeaways: [
      "Estalos ocasionais e barulho de líquido circulando costumam ser normais em geladeiras Frost Free.",
      "Estalo repetitivo a cada poucos minutos, sem o motor partir, indica relé de partida ou protetor térmico.",
      "Vibração forte pode ser apenas nivelamento ou a geladeira encostada na parede ou no móvel.",
      "Barulho novo acompanhado de perda de refrigeração merece diagnóstico técnico rápido."
    ],
    faqs: [
      { question: "É normal a geladeira fazer estalos de vez em quando?", answer: "Sim. Estalos espaçados podem vir da dilatação dos plásticos internos com a mudança de temperatura e do acionamento do termostato. O sinal de alerta é o estalo repetitivo a cada 2 ou 3 minutos com o motor tentando partir e não conseguindo." },
      { question: "Por que a geladeira vibra e faz barulho no chão?", answer: "Na maioria dos casos é nivelamento: pés desregulados, piso irregular ou a parte traseira encostada na parede transmitem a vibração do compressor para o ambiente. Ajustar os pés frontais e deixar respiro atrás e nas laterais costuma resolver." },
      { question: "Barulho de água correndo dentro da geladeira é defeito?", answer: "Geralmente não. O som de líquido circulando é o gás refrigerante passando pela tubulação e o ruído de água pode ser o degelo automático escoando para a bandeja. Só investigue se houver vazamento de água para fora do equipamento." },
      { question: "Zumbido muito alto pode ser o ventilador?", answer: "Pode. Ventilador do freezer com gelo acumulado nas pás, rolamento gasto ou objeto encostando gera zumbido e até batidas ritmadas. Se o barulho aumenta ao abrir a porta do freezer, a suspeita é ainda maior." }
    ],
    contentHtml: `
      <p><img src="/images/blog/geladeira-fazendo-barulho-causas.svg" alt="Conserto de geladeira fazendo barulho — Santa Catarina Refrigeração, Navegantes SC" width="1200" height="675" loading="lazy" style="width:100%;height:auto;border-radius:16px" /></p>
      <h2>Sons normais de uma geladeira saudável</h2>
      <p>Toda geladeira faz algum ruído: o zumbido baixo do compressor trabalhando, o som de líquido circulando pela tubulação, estalos espaçados da dilatação dos plásticos e, nos modelos Frost Free, o ruído do ventilador e da água do degelo escoando. Esses sons aparecem e desaparecem ao longo do dia e não indicam defeito.</p>
      <h2>Estalo repetitivo: relé de partida e protetor térmico</h2>
      <p>Se você ouve um clique a cada poucos minutos e percebe que o motor não entra em funcionamento, o defeito costuma estar no relé de partida ou no protetor térmico do compressor. É um reparo geralmente rápido, mas insistir ligando e desligando pode danificar o compressor. Desligue da tomada e chame a assistência.</p>
      <h2>Vibração e tremedeira: nivelamento e encosto</h2>
      <p>Geladeira desnivelada vibra, anda sozinha e faz as garrafas tilintarem. Ajuste os pés niveladores, confira se nenhum objeto caiu atrás do equipamento e mantenha distância da parede para o calor do condensador sair. Se a vibração continua forte mesmo nivelada, pode haver desgaste nas borrachas de apoio do compressor.</p>
      <h2>Barulho no freezer: ventilador e gelo acumulado</h2>
      <p>Batidas ritmadas ou zumbido alto vindos do freezer indicam ventilador encostando em gelo acumulado, sinal de falha no sistema de degelo automático. Além do barulho, esse defeito faz a parte de baixo da geladeira parar de gelar em poucos dias, por isso merece atendimento rápido.</p>
      <h2>Quando o barulho pede técnico</h2>
      <p>Procure assistência se o ruído é novo e crescente, se vem acompanhado de perda de refrigeração, cheiro de queimado, queda de disjuntor ou motor que não desliga nunca. A Santa Catarina Refrigeração atende em domicílio em Navegantes, Penha, Balneário Piçarras, Itajaí, Balneário Camboriú e região pelo WhatsApp (47) 99224-5172, com garantia de 90 dias nos serviços executados.</p>
    `
  },
  {
    slug: "geladeira-nao-gela-7-causas",
    title: "Geladeira não gela: conheça as 7 causas mais comuns e o que fazer",
    metaTitle: "Geladeira Não Gela: 7 Causas Comuns e Como Resolver | Blog SC Refrigeração",
    metaDescription: "Sua geladeira parou de gelar? Descubra as 7 causas mais frequentes (sensor NTC, kit degelo, gás, termostato, borracha) e saiba quando chamar o técnico.",
    category: "Diagnóstico & Dicas",
    datePublished: "2026-06-10",
    dateModified: "2026-08-15",
    readTime: "6 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Entenda por que o freezer gela mas o refrigerador fica quente, quando o motor liga e desliga rápido e quais peças costumam falhar nos modelos Frost Free.",
    takeaways: [
      "Em 70% dos casos de refrigerador quente, o problema está no sistema de degelo automático e não no motor.",
      "Desligar da tomada por 24h é apenas um paliativo: se a resistência ou sensor estiver queimado, o gelo voltará em 3 dias.",
      "Borrachas gastas aumentam o consumo de energia em até 30% e sobrecarregam o compressor.",
      "Nunca tente retirar placas de gelo com facas pontiagudas para não furar a tubulação de alumínio."
    ],
    faqs: [
      {
        question: "Por que a geladeira gela o freezer mas não gela embaixo?",
        answer: "Em geladeiras Frost Free, isso acontece quando o kit de degelo (sensor, resistência ou fusível) queima. O gelo acumula no evaporador e tampa a passagem de ar frio para a parte de baixo."
      },
      {
        question: "Quanto tempo depois de ligar na tomada a geladeira atinge a temperatura ideal?",
        answer: "Um refrigerador recém-ligado leva de 4 a 6 horas para estabilizar a temperatura do freezer (-18°C) e de 2 a 4 horas para a parte inferior (+3°C a +5°C)."
      }
    ],
    contentHtml: `
      <h2>1. Falha no Kit de Degelo Automático (Frost Free)</h2>
      <p>O problema número um em geladeiras Frost Free modernas (Brastemp, Electrolux, Consul, Samsung e LG) ocorre quando o freezer funciona perfeitamente, mas a parte de baixo permanece quente. O sistema Frost Free realiza ciclos automáticos a cada 8 horas para derreter o gelo da serpentina. Quando o sensor NTC descalibra, o termo-fusível abre ou a resistência elétrica queima, o gelo acumula progressivamente até bloquear o duto de ar e o ventilador.</p>
      
      <h2>2. Borracha de Vedação (Gaxeta) Desgastada ou Ressecada</h2>
      <p>A maresia no litoral de Santa Catarina (como em Penha, Navegantes, Piçarras e Balneário Camboriú) acelera o ressecamento do PVC e a perda do poder magnético das borrachas. O ar quente e úmido de fora entra sem parar, provocando suor interno, poças de água e sobrecarregando o compressor.</p>

      <h2>3. Dreno de Degelo Entupido</h2>
      <p>A água resultante do degelo automático deve descer por um duto até a bandeja sobre o motor. Se restos de sujeira ou lodo bloquearem o dreno, a água transborda para o fundo do refrigerador e recongela no canal, impedindo o fluxo de ar refrigerado.</p>

      <h2>4. Defeito no Relé de Partida ou Protetor Térmico</h2>
      <p>Se o motor da geladeira emite um estalo (click) a cada 2 ou 3 minutos mas não começa a funcionar, o defeito geralmente está no relé PTC cerâmico ou no capacitor de partida. O reparo é rápido e dispensa a troca do compressor.</p>

      <h2>5. Micro-vazamento de Gás Refrigerante (R134a / R600a)</h2>
      <p>Ao contrário da crença popular, o gás da geladeira não 'vence' nem se gasta com o tempo. Ele só acaba se houver um furo ou trinca na tubulação de cobre ou alumínio. O sintoma é o motor funcionando continuamente sem gelar nem o freezer nem a parte inferior.</p>

      <h2>6. Termostato ou Sensor de Temperatura Descalibrado</h2>
      <p>Em modelos tradicionais com botão de regulagem, o termostato corta e aciona o motor. Se os contatos internos colarem ou o bulbo perder pressão de gás, a geladeira pode parar de gelar ou congelar tudo nas prateleiras.</p>

      <h2>7. Placa Eletrônica de Potência com Trilhas Queimadas</h2>
      <p>Descargas atmosféricas (raios) e oscilações na rede elétrica comuns durante tempestades de verão no litoral podem queimar varistores, capacitores e microcontroladores da placa de controle.</p>
    `
  },
  {
    slug: "consertar-ou-trocar-geladeira",
    title: "Consertar ou trocar a geladeira? Veja a regra dos 50% e quando compensa",
    metaTitle: "Consertar ou Trocar a Geladeira? Guia Completo | SC Refrigeração",
    metaDescription: "Dúvida se vale a pena consertar sua geladeira usada ou comprar uma nova? Conheça a regra dos 50%, vida útil média e análise de custo-benefício.",
    category: "Economia & Planejamento",
    datePublished: "2026-05-20",
    dateModified: "2026-08-10",
    readTime: "5 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Descubra critérios técnicos objetivos para decidir entre o reparo ou a compra de um refrigerador novo.",
    takeaways: [
      "Se o orçamento do conserto for menor que 40% a 50% do valor de uma nova equivalente, o conserto é financeiramente mais vantajoso.",
      "Geladeiras antigas com gabinete em perfeito estado costumam durar mais 5 a 10 anos após uma revisão de peças de desgaste.",
      "Modelos modernos Inverter custam entre R$ 4.000 e R$ 9.000, tornando a manutenção de placas e sensores extremamente rentável."
    ],
    faqs: [
      {
        question: "Qual a regra dos 50% para eletrodomésticos?",
        answer: "A regra diz que se o conserto custar menos de 50% do preço de um aparelho novo e a geladeira tiver menos de 8 a 10 anos de uso, o conserto é a escolha mais inteligente e econômica."
      }
    ],
    contentHtml: `
      <h2>A Análise Financeira: Conserto vs Nova Aquisição</h2>
      <p>Diante de uma geladeira que parou de funcionar, a primeira reação de muitas pessoas é pesquisar os preços de aparelhos novos em grandes varejistas. No entanto, os preços médios de refrigeradores duplex e Frost Free hoje variam entre R$ 2.800 e R$ 6.500, enquanto modelos Side by Side ultrapassam R$ 8.000.</p>
      
      <h2>Quando o Conserto é 100% Recomendado:</h2>
      <ul>
        <li><strong>Defeitos em periféricos:</strong> Sensores de degelo, termostatos, relés, ventiladores e borrachas custam tipicamente entre R$ 140 e R$ 380.</li>
        <li><strong>Aparelho com menos de 10 anos de uso:</strong> A estrutura térmica (isolamento em poliuretano) e serpentinas continuam com alta eficiência.</li>
        <li><strong>Geladeiras Inverter de alto padrão:</strong> A troca de uma placa eletrônica por uma fração pequena do preço restaura o aparelho para estado de zero km.</li>
      </ul>

      <h2>Quando a Troca Pode Ser Avaliada:</h2>
      <p>A compra de uma nova só se justifica quando o gabinete metálico estiver totalmente enferrujado por maresia extrema, com furos múltiplos no isolamento térmico interno que inviabilizem a estanqueidade.</p>
    `
  },
  {
    slug: "quanto-tempo-dura-uma-geladeira",
    title: "Quanto tempo dura uma geladeira moderna e como aumentar sua vida útil?",
    metaTitle: "Quanto Tempo Dura uma Geladeira? Dicas de Durabilidade | SC Refrigeração",
    metaDescription: "Descubra a vida útil real de geladeiras convencionais e Inverter. Dicas práticas de manutenção para fazer seu eletrodoméstico durar mais de 15 anos.",
    category: "Durabilidade & Cuidados",
    datePublished: "2026-04-15",
    dateModified: "2026-08-01",
    readTime: "5 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Saiba quanto tempo dura um compressor Embraco e como pequenos hábitos diários evitam a queima precoce do motor.",
    takeaways: [
      "A vida útil média de um bom refrigerador é de 10 a 16 anos com as manutenções corretas.",
      "Manter 10cm de distância da parede reduz a temperatura de trabalho do compressor e economiza energia.",
      "Limpar a poeira da serpentina traseira a cada 6 meses evita sobreaquecimento do motor."
    ],
    faqs: [
      {
        question: "Compressores Inverter duram mais que os tradicionais?",
        answer: "Sim! Como o compressor Inverter não sofre o impacto liga-e-desliga violento das partidas convencionais, seu desgaste mecânico é consideravelmente menor."
      }
    ],
    contentHtml: `
      <h2>A Durabilidade Média dos Refrigeradores no Brasil</h2>
      <p>Em média, uma geladeira de marcas consagradas como Brastemp, Electrolux, Consul, Samsung e LG tem expectativa de vida útil entre 10 e 15 anos. Com trocas periódicas de borrachas e limpeza de condensadores, muitos modelos chegam a operar perfeitamente por mais de duas décadas.</p>
      
      <h2>Fatores que Encurtam a Vida Útil da Geladeira:</h2>
      <ol>
        <li><strong>Falta de espaço para ventilação:</strong> Encostar o aparelho na parede ou embutir em nichos apertados sem circulação de ar superaquece o motor.</li>
        <li><strong>Colocar alimentos fervendo:</strong> Força o sistema de refrigeração a trabalhar no limite por horas seguidas.</li>
        <li><strong>Portas mal vedadas:</strong> Faz o motor trabalhar 24h sem desligar, acelerando a queima das bobinas elétricas.</li>
      </ol>
    `
  },
  {
    slug: "como-economizar-energia-geladeira",
    title: "Como economizar energia com a geladeira: 9 dicas práticas e comprovadas",
    metaTitle: "Como Economizar Energia com a Geladeira: 9 Dicas | SC Refrigeração",
    metaDescription: "A geladeira representa até 30% da conta de luz da sua casa. Veja 9 dicas práticas para reduzir o consumo de energia do refrigerador hoje mesmo.",
    category: "Economia & Energia",
    datePublished: "2026-03-25",
    dateModified: "2026-07-28",
    readTime: "6 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Reduza sua conta de energia da Celesc adotando pequenos ajustes na temperatura, vedação e organização interna dos alimentos.",
    takeaways: [
      "Ajustar a temperatura de acordo com a estação (verão/inverno) evita desperdício de eletricidade.",
      "Nunca use a grade traseira da geladeira para secar tênis ou panos de prato.",
      "Uma geladeira cheia de forma organizada consome menos que uma geladeira quase vazia, pois os alimentos frios ajudam a reter a temperatura."
    ],
    faqs: [
      {
        question: "Secar roupa atrás da geladeira gasta mais energia?",
        answer: "Sim! Cobrir o condensador traseiro impede a dissipação do calor, fazendo o compressor trabalhar sob pressão extrema e aumentando o consumo em até 40%."
      }
    ],
    contentHtml: `
      <h2>A Geladeira na Conta de Energia</h2>
      <p>Sendo um dos poucos eletrodomésticos que fica ligado 24 horas por dia, 365 dias por ano, a geladeira pode responder por 25% a 30% do total da fatura residencial de energia elétrica.</p>
      
      <h2>As 9 Dicas de Ouro dos Nossos Técnicos:</h2>
      <ul>
        <li>1. Faça o teste da folha de papel na borracha para checar a vedação.</li>
        <li>2. Não forre as prateleiras com plásticos ou toalhas que impeçam a circulação do ar frio.</li>
        <li>3. Deixe os alimentos quentes atingirem a temperatura ambiente antes de guardar.</li>
        <li>4. Mantenha pelo menos 10 cm de espaço livre nas laterais e fundo da geladeira.</li>
        <li>5. Ajuste o termostato para níveis moderados nos dias de temperatura amena.</li>
        <li>6. Evite abrir a porta repetidamente sem necessidade.</li>
        <li>7. Limpe a poeira e teias de aranha do motor e condensador semestralmente.</li>
        <li>8. Verifique se o dreno de degelo está livre de obstruções.</li>
        <li>9. Chame assistência técnica especializada se o motor não desligar em nenhum momento do dia.</li>
      </ul>
    `
  },
  {
    slug: "frost-free-vs-degelo-manual",
    title: "Frost Free vs Degelo Manual: qual escolher e como cuidar de cada tipo",
    metaTitle: "Frost Free vs Degelo Manual: Comparativo Completo | SC Refrigeração",
    metaDescription: "Entenda as diferenças reais de funcionamento, consumo de energia e custos de manutenção entre geladeiras Frost Free e degelo manual.",
    category: "Guia de Compra",
    datePublished: "2026-03-05",
    dateModified: "2026-07-15",
    readTime: "5 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Saiba qual sistema atende melhor seu perfil de uso e como ocorrem os defeitos em cada tecnologia.",
    takeaways: [
      "Frost Free oferece conforto total sem necessidade de descongelar o freezer manualmente.",
      "Refrigeradores manuais/Cycle Defrost consomem ligeiramente menos energia mas exigem paradas periódicas para limpeza.",
      "A manutenção do Frost Free exige técnicos equipados com instrumentos digitais de teste de sensores e resistências."
    ],
    faqs: [
      {
        question: "Por que a Frost Free resseca alguns alimentos destampados?",
        answer: "O ar dentro da Frost Free é seco e circula constantemente por ventilação forçada. Para evitar o ressecamento, guarde sempre frutas, verduras e sobras em recipientes fechados com tampa ou filme plástico."
      }
    ],
    contentHtml: `
      <h2>O Conceito do Sistema Frost Free</h2>
      <p>O termo Frost Free significa literalmente 'livre de gelo'. Nesses aparelhos, a formação de gelo ocorre exclusivamente em uma serpentina escondida atrás da parede plástica do freezer. Um ventilador distribui o ar resfriado para todos os compartimentos, e uma resistência automática queima o gelo periodicamente.</p>
    `
  },
  {
    slug: "erros-comuns-geladeira-nova",
    title: "Erros mais comuns ao instalar e ligar uma geladeira nova pela primeira vez",
    metaTitle: "Erros ao Ligar Geladeira Nova: O que Não Fazer | SC Refrigeração",
    metaDescription: "Comprou geladeira nova? Descubra por que você não deve ligar na tomada imediatamente após o transporte e como fazer a primeira instalação com segurança.",
    category: "Instalação & Cuidados",
    datePublished: "2026-02-18",
    dateModified: "2026-07-02",
    readTime: "4 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Evite a queima imediata do motor ou perda de garantia de fábrica seguindo estas orientações essenciais de primeira instalação.",
    takeaways: [
      "Aguarde de 2 a 6 horas após o transporte antes de ligar a geladeira na tomada para o óleo do compressor retornar à base.",
      "Nunca use adaptadores T (benjamins) ou extensões finas na tomada da geladeira.",
      "Deixe a geladeira funcionando vazia por pelo menos 4 horas antes de abastecer com alimentos."
    ],
    faqs: [
      {
        question: "O que acontece se ligar a geladeira logo após o transporte?",
        answer: "Se a geladeira foi inclinada ou transportada deitada, o óleo lubrificante entra na tubulação de gás. Ligar de imediato pode causar calço hidráulico no pistão e queimar o compressor."
      }
    ],
    contentHtml: `
      <h2>O Repouso Obrigatório Pós-Transporte</h2>
      <p>O compressor da geladeira contém cerca de 250ml a 350ml de óleo sintético especial que lubrifica os pistões internos. Durante o transporte em caminhões e subida de escadas, esse óleo migra para as tubulações de refrigeração. O tempo de repouso permite que a gravidade drene todo o óleo de volta para a carcaça do motor.</p>
    `
  },
  {
    slug: "gas-da-geladeira-acabou-mitos-e-verdades",
    title: "O gás da geladeira acabou? Conheça os mitos, verdades e quando realmente vaza",
    metaTitle: "Gás da Geladeira Acabou? Mitos e Verdades | SC Refrigeração",
    metaDescription: "O gás da geladeira gasta com o tempo? Descubra a verdade científica sobre o circuito selado e como identificar vazamentos reais de refrigerante.",
    category: "Refrigeração & Técnica",
    datePublished: "2026-01-20",
    dateModified: "2026-06-25",
    readTime: "5 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Desmistificando um dos maiores boatos da refrigeração e explicando como funciona o teste de pressurização com nitrogênio.",
    takeaways: [
      "O gás refrigerante opera em circuito 100% hermético e selado: ele NÃO acaba nem vence com o tempo.",
      "Se o gás sumiu, OBRIGATORIAMENTE existe um ponto de vazamento na tubulação que precisa ser soldado.",
      "Recarregar gás sem consertar o vazamento é jogar dinheiro fora, pois o fluido vazará novamente em poucos dias."
    ],
    faqs: [
      {
        question: "Quanto tempo dura uma carga de gás na geladeira?",
        answer: "A carga de gás original dura a vida inteira do refrigerador (15 a 20+ anos), a menos que ocorra uma perfuração mecânica ou corrosão por maresia nas tubulações."
      }
    ],
    contentHtml: `
      <h2>O Circuito Hermético Selado</h2>
      <p>Ao contrário do botijão de cozinha ou do combustível do carro, o gás da geladeira (R134a ou R600a ecológico) não é consumido durante o funcionamento. Ele circula em um ciclo contínuo de compressão, condensação, expansão e evaporação em circuito fechado soldado de fábrica.</p>
    `
  },
  {
    slug: "manutencao-preventiva-camara-fria",
    title: "Manutenção preventiva em câmaras frias comerciais: guia completo e PMOC",
    metaTitle: "Manutenção Preventiva em Câmara Fria Comercial | SC Refrigeração",
    metaDescription: "Garanta a conformidade sanitária da sua empresa e evite perda de mercadorias perecíveis com manutenção preventiva periódica em câmaras frigoríficas.",
    category: "Comercial & B2B",
    datePublished: "2026-01-10",
    dateModified: "2026-06-18",
    readTime: "7 min de leitura",
    author: "Equipe de Engenharia e Refrigeração Comercial SC",
    excerpt: "Plano de manutenção preventiva para supermercados, peixarias, frigoríficos, hotéis e restaurantes do Litoral Catarinense.",
    takeaways: [
      "A manutenção preventiva em câmaras frias reduz em até 40% o risco de paradas emergenciais.",
      "Limpeza mensal de condensadores evita picos de pressão de descarga e queima de compressores caros.",
      "A calibração de controladores digitais Full Gauge assegura temperaturas exatas exigidas pela Anvisa."
    ],
    faqs: [
      {
        question: "Com que frequência uma câmara fria comercial deve passar por manutenção?",
        answer: "Recomenda-se revisão mensal para verificação de pressões, teste de degelo e limpeza química das aletas, além de inspeção trimestral completa das válvulas de expansão."
      }
    ],
    contentHtml: `
      <h2>A Importância Crítica da Continuidade Térmica no Comércio</h2>
      <p>Em peixarias de Navegantes e Itajaí, restaurantes de Balneário Camboriú e hotéis de Penha, uma falha na câmara frigorífica pode acarretar perdas financeiras de dezenas de milhares de reais em poucas horas de calor. O plano de manutenção preventiva assegura o monitoramento de pressões, consumo de corrente e ciclos de degelo programados.</p>
    `
  },
  {
    slug: "lava-e-seca-nao-seca-causas",
    title: "Lava e Seca não seca as roupas: 6 causas mais comuns e como resolver",
    metaTitle: "Lava e Seca Não Seca as Roupas? 6 Causas e Conserto | SC Refrigeração",
    metaDescription: "Roupas saindo molhadas ou úmidas da lava e seca? Duto entupido, termostato aberto ou resistência queimada? Saiba o que fazer com garantia 90 dias.",
    category: "Lava e Seca",
    datePublished: "2025-12-05",
    dateModified: "2026-06-10",
    readTime: "6 min de leitura",
    author: "Especialistas em Lava e Seca SC Refrigeração",
    excerpt: "Entenda por que sua lava e seca LG, Samsung ou Electrolux não aquece ou demora horas para secar as roupas.",
    takeaways: [
      "O entupimento do duto de secagem por fiapos e pelos compactados é o vilão número 1 da secagem ineficiente.",
      "A capacidade de secagem é sempre cerca de metade da capacidade de lavagem da máquina (ex: lava 11kg / seca 6kg).",
      "As lava e seca necessitam de fornecimento de água fria durante a secagem para condensar a umidade."
    ],
    faqs: [
      {
        question: "Por que a lava e seca precisa de torneira aberta na secagem?",
        answer: "O sistema de condensação resfria a câmara do duto com água fria para que o vapor de água da roupa se torne líquido e saia pelo esgoto. Sem água, a condensação não ocorre e a roupa permanece úmida."
      }
    ],
    contentHtml: `
      <h2>O Funcionamento da Secagem por Condensação</h2>
      <p>Ao contrário dos secadores tradicionais americanos que expelem o ar quente por um duto para fora da casa, as máquinas Lava e Seca modernas brasileiras funcionam em circuito fechado por condensação de vapor. Um ventilador sopra ar quente aquecido por resistência sobre as roupas em rotação, e a água fria condensa a umidade retirada dos tecidos.</p>
    `
  },
  {
    slug: "como-escolher-assistencia-tecnica-refrigeracao",
    title: "Como escolher uma assistência técnica confiável em Santa Catarina",
    metaTitle: "Como Escolher Assistência Técnica de Refrigeração em SC | Dicas Seguras",
    metaDescription: "Evite golpes e serviços mal feitos: saiba o que exigir de uma assistência técnica de geladeiras, como garantia por escrito, peças originais e endereço real.",
    category: "Segurança & Consumidor",
    datePublished: "2025-11-15",
    dateModified: "2026-05-25",
    readTime: "5 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Checklist indispensável para contratar serviços de refrigeração residencial e comercial sem cair em armadilhas.",
    takeaways: [
      "Exija sempre ordem de serviço formal com CNPJ, endereço fixo e telefone real do prestador.",
      "Desconfie de orçamentos por telefone sem que o técnico tenha inspecionado o aparelho com instrumentos de teste.",
      "A garantia legal mínima por lei é de 90 dias para serviços e peças instaladas."
    ],
    faqs: [
      {
        question: "A assistência deve dar garantia por escrito?",
        answer: "Sim! Toda empresa séria emite ordem de serviço física ou digital com descrição das peças trocadas e o prazo legal de 90 dias de garantia."
      }
    ],
    contentHtml: `
      <h2>Cuidados Essenciais na Contratação de Técnicos em Domicílio</h2>
      <p>A entrada de um profissional em sua residência exige confiança, identificação clara e compromisso técnico. Em Santa Catarina Refrigeração, todos os nossos técnicos são devidamente uniformizados, utilizam equipamentos de medição certificados e fornecem orçamento prévio e recibo formal com 90 dias de garantia em todos os serviços prestados.</p>
    `
  },
  {
    slug: "geladeira-casa-de-praia-cuidados-fora-de-temporada",
    title: "Geladeira em casa de praia: cuidados essenciais contra maresia e fora de temporada",
    metaTitle: "Geladeira em Casa de Praia: Cuidados Contra Maresia | SC Refrigeração",
    metaDescription: "Vai fechar a casa de praia até a próxima temporada de verão? Saiba se deve deixar a geladeira ligada ou desligada e como proteger contra a maresia.",
    category: "Casa de Praia & Litoral",
    datePublished: "2025-10-20",
    dateModified: "2026-05-10",
    readTime: "6 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Dicas fundamentais para proprietários de imóveis em Penha, Piçarras, Gravatá, Itapema e Balneário Camboriú.",
    takeaways: [
      "Se for deixar a geladeira desligada por meses, deixe as portas entreabertas para evitar mofo e odores irreversíveis.",
      "Passe uma fina camada de cera automotiva na lataria externa para proteger a pintura contra a maresia do litoral.",
      "Desconecte da tomada durante os meses de baixa temporada para evitar queima por tempestades elétricas."
    ],
    faqs: [
      {
        question: "É melhor deixar a geladeira da casa de praia ligada no mínimo ou desligada?",
        answer: "Se o imóvel ficar fechado por mais de 30 dias consecutivos sem uso, o mais seguro é desligar da tomada, secar todo o interior com pano macio e deixar as portas presas entreabertas com um calço de borracha."
      }
    ],
    contentHtml: `
      <h2>O Efeito da Maresia nos Eletrodomésticos Litorâneos</h2>
      <p>A brisa marinha carrega micropartículas de sal e umidade constante que atacam as dobradiças, chapas metálicas, relés elétricos e placas de controle dos refrigeradores instalados nas cidades de Penha, Piçarras, Navegantes, Itajaí, Balneário Camboriú e Itapema. Adotar procedimentos corretos de encerramento da temporada protege seu patrimônio por muitos anos.</p>
    `
  },
  {
    slug: "codigos-de-erro-lava-e-seca-lg-samsung",
    title: "Guia definitivo de códigos de erro Lava e Seca LG e Samsung: o que cada um significa",
    metaTitle: "Códigos de Erro Lava e Seca LG e Samsung: Tabela Completa | SC Refrigeração",
    metaDescription: "Tabela completa de códigos de erro de Lava e Seca LG (OE, dE, LE, UE, tE, FE) e Samsung (5E, 4E, dE, UE, HE, 3E). Causas e soluções explicadas.",
    category: "Lava e Seca & Códigos",
    datePublished: "2025-09-12",
    dateModified: "2026-05-02",
    readTime: "7 min de leitura",
    author: "Especialistas em Lava e Seca SC Refrigeração",
    excerpt: "Consulte rapidamente o significado daquele código misterioso piscando no visor digital da sua lavadora e saiba como agir.",
    takeaways: [
      "Erros OE / 5E indicam problemas de drenagem de água (bomba ou filtro entupido).",
      "Erros dE / dC apontam falha no sensor da trava da porta ou escotilha aberta.",
      "Erros LE / 3E sinalizam sobrecarga no motor Direct Drive ou sensor Hall avariado.",
      "Erros UE / Ub representam desbalanceamento do peso de roupas durante a centrifugação."
    ],
    faqs: [
      {
        question: "Como resetar o código de erro da Lava e Seca LG ou Samsung?",
        answer: "Retire o plugue da tomada por 10 minutos. Em seguida, pressione e segure o botão Ligar/Desligar por 5 segundos com ela fora da tomada para descarregar os capacitores. Ligue novamente na tomada e inicie um ciclo de teste."
      }
    ],
    contentHtml: `
      <h2>Tabela Rápida de Códigos de Erro LG:</h2>
      <ul>
        <li><strong>OE:</strong> Falha de drenagem de água (bomba ou filtro).</li>
        <li><strong>dE / dE1 / dE2:</strong> Erro de porta destravada ou trinco quebrado.</li>
        <li><strong>UE:</strong> Cesto desbalanceado na centrifugação.</li>
        <li><strong>LE:</strong> Motor Direct Drive travado ou sobrecarregado.</li>
        <li><strong>tE:</strong> Termistor de temperatura da água ou secagem em curto.</li>
        <li><strong>FE:</strong> Transbordamento de água (válvula de entrada travada aberta).</li>
      </ul>

      <h2>Tabela Rápida de Códigos de Erro Samsung:</h2>
      <ul>
        <li><strong>5E / 5C:</strong> Falha na drenagem de água.</li>
        <li><strong>4E / 4C:</strong> Falha no fornecimento de água da torneira.</li>
        <li><strong>dE / dC:</strong> Erro na trava da porta.</li>
        <li><strong>Ub / UE:</strong> Carga de roupas desbalanceada.</li>
        <li><strong>3E:</strong> Erro no motor inversor ou placa de potência.</li>
        <li><strong>HE / HC:</strong> Falha no aquecedor de água ou secagem.</li>
      </ul>
    `
  },
  {
    slug: "camara-fria-nao-gela-causas",
    title: "Câmara fria não gela: conheça as possíveis causas e como agir rapidamente",
    metaTitle: "Câmara Fria Não Gela: Principais Causas e Soluções | SC Refrigeração",
    metaDescription: "Sua câmara frigorífica perdeu rendimento ou parou de congelar? Veja as causas comuns (pressão, válvulas, sujeira no condensador, gás) e solucione com urgência.",
    category: "Câmaras Frias B2B",
    datePublished: "2026-08-01",
    dateModified: "2026-08-20",
    readTime: "7 min de leitura",
    author: "Engenharia de Refrigeração Comercial SC",
    excerpt: "Identifique rapidamente por que a câmara fria do seu supermercado, peixaria ou restaurante em SC não está atingindo a temperatura desejada.",
    takeaways: [
      "Acúmulo de sujeira nas aletas do condensador é responsável por mais de 50% dos casos de perda de rendimento em câmaras frias.",
      "Falha no ciclo de degelo automático gera bloqueio de gelo no evaporador e impede o fluxo de ar.",
      "Vazamentos de gás refrigerante devem ser detectados com nitrogênio sob pressão para evitar queimas do compressor."
    ],
    faqs: [
      {
        question: "O que fazer imediatamente quando a câmara fria para de gelar?",
        answer: "Mantenha as portas estritamente fechadas para conservar o frio residual, verifique se o disjuntor do quadro elétrico não caiu e chame imediatamente assistência técnica especializada."
      }
    ],
    contentHtml: `
      <h2>1. Sujeira no Condensador Externo</h2>
      <p>Em áreas comerciais e praianas do Litoral Catarinense (Penha, Navegantes, Itajaí, Balneário Camboriú), a poeira e o salitre acumulados nas aletas de alumínio do condensador travam a troca térmica. Isso eleva a pressão de descarga do compressor, fazendo o protetor de alta pressão armar e desligar o sistema.</p>
      <h2>2. Congelamento do Evaporador (Bloqueio por Gelo)</h2>
      <p>Se as resistências elétricas ou o sistema de degelo por gás quente falharem, o gelo envolve totalmente o evaporador. O ar dos forçadores não consegue atravessar a colmeia e a temperatura da câmara sobe.</p>
      <h2>3. Desregulagem da Válvula de Expansão Termostática</h2>
      <p>A válvula de expansão dosifica o fluido refrigerante que entra no evaporador. Se houver descalibração do bulbo ou entupimento por umidade/sujeira no elemento filtrante, o fluxo de gás cai drásticamente.</p>
    `
  },
  {
    slug: "quando-fazer-manutencao-preventiva-camara-fria",
    title: "Quando fazer manutenção preventiva em câmara fria? Periodicidade e Checklist",
    metaTitle: "Quando Fazer Manutenção Preventiva em Câmara Fria? | SC Refrigeração",
    metaDescription: "Saiba a frequência exata recomendada para revisão preventiva em câmaras frias comerciais e evite a perda imprevista de estoques perecíveis.",
    category: "Câmaras Frias B2B",
    datePublished: "2026-07-25",
    dateModified: "2026-08-18",
    readTime: "6 min de leitura",
    author: "Engenharia de Refrigeração Comercial SC",
    excerpt: "Conheça o cronograma de manutenção mensal, trimestral e anual exigido por normas sanitárias para câmaras de congelados e resfriados.",
    takeaways: [
      "A inspeção mensal dos filtros e condensadores previne até 80% das quebras na alta temporada.",
      "O teste de isolamento elétrico das bobinas do compressor evita curto-circuitos repentinos.",
      "Mantenha o livro de registro do PMOC atualizado para fiscalizações da Vigilância Sanitária."
    ],
    faqs: [
      {
        question: "Qual o intervalo ideal para revisão de câmaras frias em restaurantes e peixarias?",
        answer: "O plano mensal é o mais indicado para estabelecimentos comerciais com uso intensivo, garantindo higienização de forçadores e aferição de carga de gás."
      }
    ],
    contentHtml: `
      <h2>A Periodicidade Certa para Cada Tipo de Operação</h2>
      <p>Para câmaras frigoríficas operando em supermercados, indústrias de pescados e distribuição de alimentos, a manutenção preventiva mensal é essential para garantir a segurança alimentar e evitar paradas que causam prejuízos milionários.</p>
    `
  },
  {
    slug: "maquina-de-gelo-nao-produz-gelo",
    title: "Máquina de gelo não produz gelo: 5 causas frequentes e como reparar",
    metaTitle: "Máquina de Gelo Não Faz Gelo: 5 Causas e Reparo | SC Refrigeração",
    metaDescription: "Sua máquina de gelo comercial liga mas não produz cubos ou escamas? Entenda problemas na entrada de água, gás, sensores e sonda de colheita.",
    category: "Equipamentos Comerciais",
    datePublished: "2026-07-10",
    dateModified: "2026-08-15",
    readTime: "6 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Saiba o que checar na sua máquina de gelo Macom, Everest, Scotsman ou Manitowoc quando o ciclo de congelamento falha.",
    takeaways: [
      "Filtros de água entupidos cortam o fluxo para a bandeja de evaporação e paralisam a máquina.",
      "Calcificação nas placas de evaporador impede o descarte automático dos cubos de gelo.",
      "Falha na válvula de gás quente impede a soltura do gelo pronto no ciclo de colheita."
    ],
    faqs: [
      {
        question: "Por que os cubos de gelo saem finos e ocos?",
        answer: "Cubos ocos ou finos costumam indicar baixa carga de gás refrigerante, condensador extremamente sujo ou baixa vazão de água na entrada."
      }
    ],
    contentHtml: `
      <h2>1. Falha na Válvula Solenóide de Entrada de Água ou Filtro Entupido</h2>
      <p>Sem vazão suficiente de água potável, a máquina interrompe o ciclo por segurança. A substituição periódica dos elementos filtrantes de carvão ativado é indispensável.</p>
      <h2>2. Acúmulo de Calcário na Placa do Evaporador</h2>
      <p>A água mineralizada deposita sais na placa evaporadora. Essa incrustação isola o frio e impede que a lâmina de água congelada deslize para a gaveta no momento do ciclo de desmolde.</p>
    `
  },
  {
    slug: "manutencao-maquina-de-gelo-comercial",
    title: "Manutenção de máquina de gelo comercial: higienização e prevenção",
    metaTitle: "Manutenção de Máquina de Gelo Comercial em SC | SC Refrigeração",
    metaDescription: "Manutenção técnica profissional e desinfecção de máquinas de gelo comerciais para hotéis, bares, peixarias e restaurantes em Santa Catarina.",
    category: "Equipamentos Comerciais",
    datePublished: "2026-06-28",
    dateModified: "2026-08-12",
    readTime: "5 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Procedimento passo a passo para sanitarização e manutenção mecânica em produtoras de gelo comerciais.",
    takeaways: [
      "A higienização do reservatório e bicos injetores deve ocorrer trimestralmente para evitar biofilme de bactérias.",
      "Troca dos filtros de água a cada 6 meses mantém o gelo transparente e sem sabor alterado.",
      "Revisão da bomba de circulação de água evita a queima mecânica por travamento."
    ],
    faqs: [
      {
        question: "Qual produto usar para limpar o reservatório da máquina de gelo?",
        answer: "Devem ser utilizados desincrustantes e sanificantes de grau alimentício aprovados pela Anvisa, que removem incrustações minerais sem deixar resíduos tóxicos."
      }
    ],
    contentHtml: `
      <h2>Sanitarização Exigida pela Anvisa para Produção de Gelo</h2>
      <p>O gelo é um alimento e seu reservatório requer rigoroso controle sanitário. Bares, peixarias e hotéis de SC devem realizar limpezas químicas periódicas para evitar a formação de limo e algas nos dutos de recirculação.</p>
    `
  },
  {
    slug: "problemas-comuns-refrigeracao-comercial",
    title: "Os 7 problemas mais comuns em equipamentos de refrigeração comercial",
    metaTitle: "Problemas Comuns em Refrigeração Comercial | SC Refrigeração",
    metaDescription: "Conheça os defeitos mais frequentes em balcões expositores, cervejeiras, ilhas de congelados e geladeiras comerciais em estabelecimentos de SC.",
    category: "Refrigeração Comercial",
    datePublished: "2026-06-15",
    dateModified: "2026-08-05",
    readTime: "6 min de leitura",
    author: "Engenharia de Refrigeração Comercial SC",
    excerpt: "Descubra como evitar os defeitos mais caros em sistemas comerciais de refrigeração.",
    takeaways: [
      "Excesso de carga de produtos bloqueia as saídas de ar dos balcões expositores.",
      "Vedações e gaxetas danificadas geram infiltração contínua de ar úmido.",
      "Desregulagem de termostatos digitais provoca ciclos intermináveis do compressor."
    ],
    faqs: [
      {
        question: "Por que a cervejeira do bar não atinge a temperatura negativa ideal?",
        answer: "Isso ocorre por falta de ventilação no condensador traseiro, respiro de ar bloqueado por garrafas mal dispostas ou vazamento sutil de gás no microcanal."
      }
    ],
    contentHtml: `
      <h2>1. Bloqueio da Circulação de Ar por Alocação Incorreta de Produtos</h2>
      <p>Forçar mercadorias além do limite do balcão tampa a grelha de insuflamento de ar frio, gerando zonas quentes nas prateleiras superiores e sobrecarregando os compressores.</p>
    `
  },
  {
    slug: "diferenca-refrigeracao-comercial-e-industrial",
    title: "Diferenças entre refrigeração comercial e industrial: capacidade e componentes",
    metaTitle: "Refrigeração Comercial vs Industrial: Entenda as Diferenças | SC Refrigeração",
    metaDescription: "Entenda os conceitos técnicos que diferenciam a refrigeração comercial (balcões, câmaras médias) da refrigeração industrial (amônia, rack de compressores).",
    category: "Conceitos Técnicos",
    datePublished: "2026-05-30",
    dateModified: "2026-07-20",
    readTime: "6 min de leitura",
    author: "Engenharia de Refrigeração Comercial SC",
    excerpt: "Guia explicativo sobre compressores semi-herméticos, rosca, amônia (R717) e CO2 para sistemas comerciais e industriais.",
    takeaways: [
      "A refrigeração comercial foca no varejo, restaurantes e conservação de curto/médio prazo em MTR (Média Temperatura).",
      "A refrigeração industrial atende abatedouros, túneis de congelamento rápido e processamento em grande escala.",
      "Sistemas industriais costumam utilizar tubulações de aço com amônia ou sistemas de central de compressores em paralelo."
    ],
    faqs: [
      {
        question: "Qual tipo de fluído refrigerante é mais comum na refrigeração comercial?",
        answer: "A refrigeração comercial utiliza predominantemente R404A, R134a, R452A e R290 (propano ecológico), enquanto a industrial emprega R717 (Amônia) e CO2."
      }
    ],
    contentHtml: `
      <h2>Arquitetura de Refrigeração Comercial vs Industrial</h2>
      <p>Enquanto a refrigeração comercial atende supermercados, padarias e peixarias com unidades condensadoras fracionadas (1 HP a 15 HP), a refrigeração industrial utiliza centrais frigoríficas e racks de grande porte para túneis de congelamento contínuo.</p>
    `
  },
  {
    slug: "manutencao-preventiva-vs-corretiva-refrigeracao",
    title: "Manutenção preventiva vs corretiva em refrigeração: qual economiza mais?",
    metaTitle: "Manutenção Preventiva x Corretiva em Refrigeração | SC Refrigeração",
    metaDescription: "Descubra o impacto financeiro de esperar o equipamento quebrar (corretiva) versus investir em revisões periódicas planejadas (preventiva).",
    category: "Gestão & Economia B2B",
    datePublished: "2026-05-12",
    dateModified: "2026-07-10",
    readTime: "5 min de leitura",
    author: "Engenharia de Refrigeração Comercial SC",
    excerpt: "Comparativo prático de custos, tempo de paralisação e durabilidade dos compressores.",
    takeaways: [
      "A manutenção corretiva emergencial custa em média 3x a 5x mais que o plano preventivo regular.",
      "Equipamentos bem regulados consomem até 25% menos energia elétrica no final do mês.",
      "A prevenção evita perdas irrecuperáveis de alimentos durante finais de semana e feriados."
    ],
    faqs: [
      {
        question: "Como calcular o retorno sobre o investimento (ROI) da manutenção preventiva?",
        answer: "O ROI é calculated somando a economia de energia mensal + custos evitado de peças graves + o valor dos estoques mantidos sem perda por quebra."
      }
    ],
    contentHtml: `
      <h2>O Verdadeiro Custo da Quebra Inesperada</h2>
      <p>Esperar o compressor travar em pleno domingo de verão significa pagar taxas emergenciais, enfrentar descarte de insumos e perder clientes. O contrato preventivo elimina esse risco de surpresa desagradável.</p>
    `
  },
  {
    slug: "como-evitar-parada-equipamentos-refrigeracao",
    title: "Como evitar a parada repentina de equipamentos de refrigeração no verão",
    metaTitle: "Como Evitar Parada de Equipamentos de Refrigeração no Verão | SC Refrigeração",
    metaDescription: "Dicas de engenharia para preparar geladeiras comerciais, câmaras frias e chopeiras para os picos de calor do verão catarinense.",
    category: "Prevenção & Verão",
    datePublished: "2026-04-28",
    dateModified: "2026-06-30",
    readTime: "6 min de leitura",
    author: "Engenharia de Refrigeração Comercial SC",
    excerpt: "Prepare seu comércio para os meses de maior movimento em Penha, Piçarras, BC e Litoral Norte de SC.",
    takeaways: [
      "No verão, as temperaturas ambientes elevadas exigem condensadores perfeitamente limpos e desobstruídos.",
      "Verifique as proteções elétricas contra picos de tensão comuns em tempestades tropicais.",
      "Tenha um canal de suporte técnico com atendimento priorizado no mesmo dia."
    ],
    faqs: [
      {
        question: "Por que os equipamentos de refrigeração quebram mais entre Dezembro e Março?",
        answer: "A combinação de alta temperatura ambiente + umidade elevada do ar + uso intensivo e portas abrindo constantemente exige capacidade máxima do compressor, expondo falhas pré-existentes de manutenção."
      }
    ],
    contentHtml: `
      <h2>Preparação Antecipada do Parque de Refrigeração</h2>
      <p>No Litoral Catarinense, a população das cidades litorâneas triplica na temporada. Fazer a revisão do sistema de refrigeração em Outubro/Novembro garante que seu negócio fature 100% no verão sem sustos mecânicos.</p>
    `
  },
  {
    slug: "quando-chamar-assistencia-tecnica-refrigeracao",
    title: "Quando chamar a assistência técnica de refrigeração? 8 sinais de alerta",
    metaTitle: "Quando Chamar Assistência Técnica de Refrigeração? 8 Sinais | SC Refrigeração",
    metaDescription: "Aprenda a reconhecer barulhos estranhos, acúmulo de água, estalos ou estufamento de alimentos antes que o equipamento pare totalmente de funcionar.",
    category: "Diagnóstico Rápido",
    datePublished: "2026-04-10",
    dateModified: "2026-06-20",
    readTime: "5 min de leitura",
    author: "Equipe Técnica Santa Catarina Refrigeração",
    excerpt: "Saiba identificar pequenos indícios de falha e acione o suporte técnico a tempo de salvar peças valiosas.",
    takeaways: [
      "Barulho de estalo constante (click) a cada 2 minutos indica relé de partida ou protetor térmico desarmando.",
      "Poça de água no chão ou dentro das gavetas indica dreno entupido ou travamento do degelo.",
      "Gelo acumulado no fundo da placa traseira sinaliza falta de gás ou vedações danificadas."
    ],
    faqs: [
      {
        question: "É normal a geladeira esquentar bastante nas laterais?",
        answer: "Em geladeiras modernas com condensador embutido nas paredes laterais, é normal que esquentem. Porém, se ficarem fervendo a ponto de não conseguir encostar a mão, limpe o motor e verifique se as laterais têm respiro suficiente."
      }
    ],
    contentHtml: `
      <h2>Os 8 Sinais de Alerta que Exigem Atendimento Profissional</h2>
      <ol>
        <li>1. Motor funcionando de forma ininterrupta sem desligar no termostato.</li>
        <li>2. Estalo 'click' repetitivo com o compressor tentando partir sem sucesso.</li>
        <li>3. Formação de placa de gelo espessa em apenas um canto da serpentina.</li>
        <li>4. Vazamento contínuo de água sob o móvel ou na base do equipamento.</li>
        <li>5. Alimentos estragando rápido mesmo com a regulagem no máximo.</li>
        <li>6. Ruído forte de vibração metálica ao ligar ou desligar o compressor.</li>
        <li>7. Disjuntor da residência ou comércio caindo ao ligar o aparelho.</li>
        <li>8. Visor digital exibindo código de erro ou alarme sonoro ativado.</li>
      </ol>
    `
  }
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  const clean = slug.toLowerCase().replace(/^\/+|\/+$/g, '').replace(/^blog\//, '');
  return BLOG_POSTS.find(p => p.slug === clean);
}
