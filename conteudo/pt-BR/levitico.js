/* Levítico: estudo ilustrado, capítulo por capítulo.
 * Textos: recontos livres em linguagem simples (não são tradução bíblica).
 * Texto bíblico de referência: Bíblia Livre (BLIVRE), via biblia/blivre/. Nomes e grafias seguem a BLIVRE.
 * Formato: ver conteudo/pt-BR/genesis.js e a skill .claude/skills/escrever-capitulos.
 */
(function () {
  const PELE = { a: '#f1c9a0', b: '#d9a67a', c: '#b97d53', d: '#8d5a3a' };
  const T = {
    moises:   { cor: '#6a5a8a', pele: PELE.c, cabelo: '#9a9a9a', barba: '#bdbdbd', cajado: true },
    arao:     { cor: '#2c4f9a', pele: PELE.c, cabelo: '#9a9a9a', barba: '#bdbdbd', peitoral: true },
    araoLinho:{ cor: '#f6f2e6', pele: PELE.c, cabelo: '#9a9a9a', barba: '#bdbdbd' }, // vestes de linho (Lv 16:4)
    sacerdote:{ cor: '#f2eee6', pele: PELE.c, barba: '#3a2a1e' },
    h1: { cor: '#7a6a4a', pele: PELE.c, barba: true },
    h2: { cor: '#4a6a5a', pele: PELE.b, barba: true },
    h3: { cor: '#8a4a5a', pele: PELE.c, veu: '#c8a0a0' },
    h4: { cor: '#5a5a7a', pele: PELE.b, barba: true },
    h5: { cor: '#9a7a4a', pele: PELE.c, veu: '#d8c08a' },
  };
  const p = (quem, x, y, extra = {}) => ({ t: 'pessoa', x, y, ...T[quem], ...extra });
  const fala = (texto, x, y, extra = {}) => ({ t: 'fala', texto, x, y, ...extra });
  const luz = (x = 400, y = -30, extra = {}) => ({ t: 'luz', x, y, anim: 'brilhar', ...extra });
  const rotulo = (texto) => ({ t: 'rotulo', texto, x: 20, y: 20 });
  const povo = (x0, y, n = 5, extra = {}) => Array.from({ length: n }, (_, i) => p(['h1', 'h2', 'h3', 'h4', 'h5'][i % 5], x0 + i * 46, y + (i % 2) * 6, { s: .8, ...extra }));
  const bode = (x, y, extra = {}) => ({ t: 'ovelha', x, y, cor: '#5a4a3a', chifres: true, ...extra });

  const C = {};

  C[1] = {
    titulo: 'O holocausto: uma oferta inteira a Deus',
    personagens: ['Moisés', 'Os sacerdotes, filhos de Arão'],
    cenas: [
      { ref: '1:1-9', texto: 'Do tabernáculo, Deus chamou Moisés e começou a ensinar como o povo poderia se aproximar dele com ofertas. A primeira era o holocausto: um animal sem defeito, oferecido inteiro sobre o altar. Quem trazia a oferta punha a mão sobre a cabeça do animal, como quem diz: “ele está no meu lugar”.',
        cena: { fundo: 'deserto', el: [{ t: 'tabernaculo', x: 520, y: 400, s: .7 }, { t: 'altar', x: 300, y: 395, s: 1.2 }, { t: 'vaca', x: 170, y: 400 }, p('h1', 90, 395, { bracos: 'frente' }), p('sacerdote', 400, 395, { espelho: true }), rotulo('Holocausto')] } },
      { ref: '1:10-17', texto: 'Também era possível oferecer uma ovelha, um cabrito ou, para quem tinha menos recursos, rolinhas e pombinhos. Ninguém ficava de fora: até o mais pobre podia trazer sua oferta, e Deus a recebia com o mesmo agrado.',
        cena: { fundo: 'deserto', el: [{ t: 'altar', x: 400, y: 395 }, { t: 'ovelha', x: 250, y: 402 }, { t: 'pomba', x: 560, y: 360, anim: 'flutuar' }, { t: 'pomba', x: 610, y: 380, s: .8 }, p('h3', 660, 395, { espelho: true, bracos: 'frente' }), p('h2', 160, 395)] } },
    ],
    licao: 'Deus abriu um caminho para o povo se aproximar dele, e esse caminho era acessível a ricos e pobres. O animal oferecido no lugar da pessoa aponta para Jesus, que se entregou por nós.',
    pergunta: 'O que significa entregar algo “inteiro” a Deus hoje?',
    versiculo: '1:4',
  };

  C[2] = {
    titulo: 'A oferta de cereais',
    personagens: ['Os sacerdotes', 'O povo de Israel'],
    cenas: [
      { ref: '2:1-16', texto: 'Outra forma de agradecer a Deus era a oferta de cereais: farinha fina com azeite e incenso, ou pães assados sem fermento. Uma parte era queimada no altar e o resto ficava para os sacerdotes. Toda oferta levava sal, “o sal da aliança”, lembrando que o compromisso entre Deus e o povo não se estraga.',
        cena: { fundo: 'dia', el: [{ t: 'altar', x: 480, y: 395 }, { t: 'trigo', x: 140, y: 400, n: 9 }, p('h5', 280, 395, { bracos: 'frente' }), { t: 'cesto', x: 360, y: 400 }, p('sacerdote', 600, 395, { espelho: true }), rotulo('Farinha, azeite e sal')] } },
    ],
    licao: 'O fruto do trabalho de cada dia também pode ser oferecido a Deus com gratidão. O sal lembra que a aliança de Deus é duradoura.',
    pergunta: 'De que forma você pode agradecer a Deus com o fruto do seu trabalho?',
    versiculo: '2:13',
  };

  C[3] = {
    titulo: 'O sacrifício de paz',
    personagens: ['Os sacerdotes', 'O povo de Israel'],
    cenas: [
      { ref: '3:1-17', texto: 'O sacrifício pacífico celebrava a paz e a comunhão com Deus. Uma parte do animal era queimada no altar, e o restante era comido numa refeição alegre. Mas havia uma regra para sempre: ninguém devia comer a gordura nem o sangue.',
        cena: { fundo: 'por-do-sol', el: [{ t: 'altar', x: 600, y: 395 }, { t: 'mesa', x: 330, y: 405, s: 1.1 }, ...povo(150, 398, 5, { bracos: 'cima' }), rotulo('Comunhão e paz')] } },
    ],
    licao: 'Estar em paz com Deus é motivo de festa. A comunhão com ele é celebrada em comunidade, ao redor da mesa.',
    pergunta: 'Como celebrar a paz com Deus junto com outras pessoas?',
    versiculo: '3:5',
  };

  C[4] = {
    titulo: 'A oferta pelo pecado sem intenção',
    personagens: ['O sacerdote ungido', 'A congregação', 'Um líder', 'Uma pessoa do povo'],
    cenas: [
      { ref: '4:1-21', texto: 'E quando alguém pecava sem querer? Deus ensinou a oferta pelo pecado. Se o erro fosse do sumo sacerdote ou de todo o povo, oferecia-se um novilho, e o sangue era aspergido sete vezes diante do véu do santuário.',
        cena: { fundo: 'interior', el: [p('arao', 340, 395, { bracos: 'frente' }), { t: 'vaca', x: 520, y: 400, espelho: true }, { t: 'candelabro', x: 160, y: 395, s: .7 }, rotulo('Pecado sem intenção')] } },
      { ref: '4:22-35', texto: 'Se o erro fosse de um líder, ele oferecia um bode; se fosse de uma pessoa comum, uma cabra ou uma ovelha. Assim o sacerdote fazia a expiação, e a pessoa era perdoada.',
        cena: { fundo: 'deserto', el: [{ t: 'altar', x: 420, y: 395 }, bode(270, 402), p('h4', 160, 395, { coroa: true, bracos: 'frente' }), p('h3', 600, 395, { espelho: true }), { t: 'ovelha', x: 680, y: 405, espelho: true }, fala('Perdoado!', 470, 240)] } },
    ],
    licao: 'Até os erros cometidos sem querer têm consequências e precisam de perdão, e Deus providenciou esse perdão para todos, do líder ao mais simples.',
    pergunta: 'Por que é importante reconhecer até os erros que cometemos sem intenção?',
    versiculo: '4:35',
  };

  C[5] = {
    titulo: 'Confessar e reparar',
    personagens: ['O sacerdote', 'O povo de Israel'],
    cenas: [
      { ref: '5:1-13', texto: 'Quem se calava diante de uma injustiça que viu, fazia um juramento impensado ou percebia que tinha ficado impuro precisava confessar o erro. A oferta se adaptava ao bolso: uma ovelha, duas rolinhas ou até um pouco de farinha para quem era muito pobre.',
        cena: { fundo: 'dia', el: [p('h2', 300, 395, { pose: 'ajoelhado', bracos: 'orando' }), p('sacerdote', 430, 395, { espelho: true, bracos: 'frente' }), { t: 'pomba', x: 520, y: 370 }, { t: 'cesto', x: 590, y: 405 }, rotulo('Confessar')] } },
      { ref: '5:14-19', texto: 'Quando alguém tomava para si, mesmo sem perceber, algo consagrado a Deus, devia oferecer um carneiro e devolver o valor, acrescentando mais um quinto.',
        cena: { fundo: 'dia', el: [{ t: 'ovelha', x: 300, y: 402, chifres: true }, { t: 'moedas', x: 400, y: 405 }, p('h1', 200, 395, { bracos: 'frente' }), p('sacerdote', 520, 395, { espelho: true }), rotulo('Devolver + 1/5')] } },
    ],
    licao: 'O perdão de Deus caminha junto com a sinceridade: confessar o erro e, quando possível, reparar o prejuízo.',
    pergunta: 'Há algo que você precisa confessar ou reparar?',
    versiculo: '5:5',
  };

  C[6] = {
    titulo: 'Devolver ao próximo e o fogo que não se apaga',
    personagens: ['Arão e seus filhos', 'O povo de Israel'],
    cenas: [
      { ref: '6:1-7', texto: 'Quem enganasse o próximo, roubasse, ficasse com algo achado ou mentisse sob juramento devia devolver tudo, acrescentar um quinto e só então trazer sua oferta. Prejudicar o próximo também é pecar contra Deus.',
        cena: { fundo: 'dia', el: [p('h4', 290, 395, { bracos: 'frente' }), { t: 'saco', x: 380, y: 405, moedas: true }, p('h2', 480, 395, { espelho: true, bracos: 'aberto' }), rotulo('Devolver ao próximo')] } },
      { ref: '6:8-30', texto: 'Deus deu instruções aos sacerdotes: o fogo do altar devia ficar aceso continuamente e nunca se apagar. Eles também receberam orientações sobre como tratar as ofertas e o que lhes cabia comer, em lugar santo.',
        cena: { fundo: 'noite', el: [{ t: 'estrelas', x: 0, y: 0, n: 30, h: 160 }, { t: 'altar', x: 400, y: 395, s: 1.3 }, p('sacerdote', 260, 395, { bracos: 'frente' }), rotulo('O fogo nunca se apaga')] } },
    ],
    licao: 'Não dá para estar bem com Deus enquanto se prejudica o próximo. E o fogo sempre aceso lembra uma devoção constante, não só de vez em quando.',
    pergunta: 'Que “fogo” na sua vida com Deus precisa ser alimentado todos os dias?',
    versiculo: '6:13',
  };

  C[7] = {
    titulo: 'Gratidão, culpa e comunhão',
    personagens: ['Os sacerdotes', 'O povo de Israel'],
    cenas: [
      { ref: '7:1-21', texto: 'Deus completou as regras das ofertas pela culpa e das ofertas de paz. Uma delas era a oferta de gratidão, com pães, que devia ser comida no mesmo dia. Quem estivesse impuro não podia comer das coisas santas.',
        cena: { fundo: 'dia', el: [{ t: 'mesa', x: 400, y: 405, s: 1.2 }, ...povo(200, 398, 4, { bracos: 'cima' }), { t: 'altar', x: 660, y: 395, s: .8 }, rotulo('Oferta de gratidão')] } },
      { ref: '7:22-38', texto: 'Ficou reforçado: não comer gordura nem sangue. Uma parte das ofertas de paz, o peito e a coxa, pertencia aos sacerdotes. E o capítulo termina resumindo todas as leis das ofertas dadas a Moisés no monte Sinai.',
        cena: { fundo: 'montanha', el: [p('moises', 300, 398, { bracos: 'aberto' }), p('arao', 400, 398), p('sacerdote', 480, 398, { s: .9 }), rotulo('Leis das ofertas')] } },
    ],
    licao: 'Agradecer também é uma forma de adorar. Deus quer ofertas de gratidão, não só de pedido de perdão.',
    pergunta: 'Pelo que você é grato a Deus hoje?',
    versiculo: '7:12',
  };

  C[8] = {
    titulo: 'A consagração de Arão e seus filhos',
    personagens: ['Moisés', 'Arão', 'Os filhos de Arão', 'A congregação'],
    cenas: [
      { ref: '8:1-13', texto: 'Diante de todo o povo, reunido à porta do tabernáculo, Moisés lavou Arão e seus filhos com água. Vestiu Arão com as roupas sagradas, colocou o peitoral, o turbante e a placa de ouro. Depois derramou o azeite da unção sobre a cabeça dele, consagrando-o.',
        cena: { fundo: 'deserto', el: [{ t: 'tabernaculo', x: 560, y: 400, s: .7 }, p('moises', 260, 395, { bracos: 'cima', cajado: false }), p('arao', 340, 395, { pose: 'ajoelhado', bracos: 'orando' }), ...povo(40, 400, 2, { s: .7 }), luz(340, -40, { opacidade: .5 }), rotulo('Unção de Arão')] } },
      { ref: '8:14-36', texto: 'Foram oferecidos um novilho e dois carneiros. Moisés colocou um pouco de sangue na orelha direita, no polegar da mão direita e no dedão do pé direito de Arão e de seus filhos: o ouvir, o fazer e o andar dedicados a Deus. Durante sete dias eles ficaram à porta do tabernáculo.',
        cena: { fundo: 'deserto', el: [{ t: 'altar', x: 520, y: 395 }, p('arao', 300, 395), p('sacerdote', 380, 395, { s: .9 }), p('sacerdote', 440, 398, { s: .85 }), { t: 'ovelha', x: 630, y: 402, chifres: true, espelho: true }, rotulo('Ouvir, fazer e andar')] } },
    ],
    licao: 'Servir a Deus envolve a pessoa inteira: o que ouvimos, o que fazemos e por onde andamos.',
    pergunta: 'O que significa ter os ouvidos, as mãos e os pés dedicados a Deus?',
    versiculo: '8:12',
  };

  C[9] = {
    titulo: 'O fogo que veio de Deus',
    personagens: ['Moisés', 'Arão', 'Os anciãos de Israel', 'O povo'],
    cenas: [
      { ref: '9:1-21', texto: 'No oitavo dia, Arão começou seu serviço como sumo sacerdote. Primeiro ofereceu sacrifícios por si mesmo e depois pelo povo, exatamente como Deus tinha mandado. Moisés disse: “Façam isso, e a glória do SENHOR aparecerá a vocês.”',
        cena: { fundo: 'deserto', el: [{ t: 'altar', x: 400, y: 395, fogo: false }, p('arao', 290, 395, { bracos: 'frente' }), bode(520, 402), ...povo(580, 400, 3, { s: .75 }), rotulo('O oitavo dia')] } },
      { ref: '9:22-24', texto: 'Arão levantou as mãos e abençoou o povo. Moisés e Arão entraram no tabernáculo e, ao sair, abençoaram o povo de novo. Então a glória do SENHOR apareceu: saiu fogo de diante de Deus e consumiu a oferta sobre o altar. O povo gritou de alegria e se prostrou com o rosto no chão.',
        cena: { fundo: 'deserto', el: [luz(400, 120, { r: 420 }), { t: 'altar', x: 400, y: 395, s: 1.3 }, { t: 'fogo', x: 400, y: 330, s: 1.6 }, p('arao', 250, 395, { bracos: 'cima' }), ...povo(500, 400, 5, { pose: 'ajoelhado', bracos: 'cima' })] } },
    ],
    licao: 'Quando tudo foi feito como Deus pediu, a presença dele se manifestou. A resposta do povo foi alegria e adoração.',
    pergunta: 'Como você reage quando percebe a presença de Deus?',
    versiculo: '9:24',
  };

  C[10] = {
    titulo: 'Nadabe e Abiú',
    personagens: ['Nadabe', 'Abiú', 'Arão', 'Moisés', 'Eleazar', 'Itamar'],
    cenas: [
      { ref: '10:1-7', texto: 'Logo depois, Nadabe e Abiú, filhos de Arão, ofereceram diante do SENHOR um “fogo estranho”, que ele não tinha mandado. Saiu fogo de diante do SENHOR, e eles morreram. Moisés disse: “Deus será tratado como santo por quem se aproxima dele.” E Arão ficou em silêncio.',
        cena: { fundo: 'noite', el: [{ t: 'estrelas', x: 0, y: 0, n: 20, h: 140 }, { t: 'tabernaculo', x: 560, y: 400, s: .7 }, p('arao', 280, 395, { triste: true, bracos: 'rosto' }), p('moises', 180, 395, { bracos: 'frente' }), fala('Deus é santo.', 120, 240)] } },
      { ref: '10:8-20', texto: 'Deus disse aos sacerdotes que não bebessem vinho nem bebida forte antes de entrar no tabernáculo, para saberem distinguir o santo do comum e ensinar o povo. Moisés também se preocupou com uma oferta que tinha sido queimada em vez de comida, mas aceitou a explicação sincera de Arão naquele dia de luto.',
        cena: { fundo: 'interior', el: [p('moises', 300, 395, { bracos: 'aberto' }), p('arao', 420, 395, { espelho: true, triste: true }), p('sacerdote', 520, 398, { s: .85, espelho: true }), p('sacerdote', 590, 400, { s: .8, espelho: true }), rotulo('Distinguir o santo do comum')] } },
    ],
    licao: 'A adoração a Deus não é inventada do nosso jeito. Deus é santo e merece ser tratado com reverência e obediência.',
    pergunta: 'O que significa tratar Deus como santo no culto e na vida?',
    versiculo: '10:3',
  };

  C[11] = {
    titulo: 'Animais puros e impuros',
    personagens: ['Moisés', 'Arão', 'O povo de Israel'],
    cenas: [
      { ref: '11:1-23', veja: ['marcos 7:19'], texto: 'Deus deu ao povo uma lista do que podia ser comido. Entre os animais da terra, os que ruminam e têm o casco dividido, como o boi e a ovelha. Na água, os que têm barbatanas e escamas. Algumas aves e alguns insetos, como certos gafanhotos, também eram permitidos.',
        cena: { fundo: 'dia', el: [{ t: 'vaca', x: 160, y: 400 }, { t: 'ovelha', x: 280, y: 405 }, { t: 'agua', x: 380, y: 400, h: 50 }, { t: 'peixe', x: 520, y: 425, anim: 'nadar' }, { t: 'gafanhoto', x: 660, y: 330 }, rotulo('Puro e impuro')] } },
      { ref: '11:24-47', veja: ['1pedro 1:15-16'], texto: 'Tocar em animais mortos deixava a pessoa impura até a tarde, e ela precisava se lavar. O motivo de tudo era um só: “Eu sou o SENHOR, que tirei vocês do Egito. Sejam santos, porque eu sou santo.”',
        cena: { fundo: 'por-do-sol', el: [p('h2', 320, 395, { bracos: 'frente' }), { t: 'poco', x: 460, y: 400, s: .7 }, luz(400, -40, { opacidade: .5 }), fala('Sejam santos,\nporque eu sou santo.', 470, 200)] } },
    ],
    licao: 'Até a mesa do dia a dia lembrava Israel de que era um povo separado para Deus. No Novo Testamento, Jesus declarou puros todos os alimentos, mas o chamado continua: sejam santos.',
    pergunta: 'Como a santidade pode aparecer nas escolhas simples do dia a dia?',
    versiculo: '11:45',
  };

  C[12] = {
    titulo: 'Depois do nascimento de um bebê',
    personagens: ['Uma mãe', 'O sacerdote'],
    cenas: [
      { ref: '12:1-8', veja: ['lucas 2:24'], texto: 'Depois de dar à luz, a mãe passava por um tempo de purificação. Se o bebê fosse menino, ele era circuncidado no oitavo dia. Ao fim desse tempo, a mãe levava ao sacerdote um cordeiro e uma rolinha; se fosse pobre, bastavam duas rolinhas ou dois pombinhos.',
        cena: { fundo: 'dia', el: [p('h5', 330, 395), { t: 'bebe', x: 370, y: 335 }, { t: 'pomba', x: 440, y: 380 }, { t: 'pomba', x: 470, y: 392, s: .8 }, p('sacerdote', 560, 395, { espelho: true, bracos: 'frente' }), { t: 'tabernaculo', x: 140, y: 405, s: .4 }] } },
    ],
    licao: 'Deus se importava com as mães e com as famílias mais pobres. Muitos séculos depois, Maria e José ofereceram exatamente as duas aves dos pobres quando apresentaram o menino Jesus.',
    pergunta: 'O que a oferta das famílias pobres revela sobre o coração de Deus?',
    versiculo: '12:8',
  };

  C[13] = {
    titulo: 'Doenças de pele e o mofo',
    personagens: ['O sacerdote', 'Uma pessoa doente'],
    cenas: [
      { ref: '13:1-46', veja: ['marcos 1:40-42'], texto: 'O sacerdote examinava manchas e feridas na pele. Às vezes a pessoa ficava isolada por sete dias para observação. Se fosse lepra, ela precisava morar fora do acampamento e avisar quem se aproximasse: “Impuro! Impuro!” Era uma forma de proteger a comunidade, mas também um tempo de muita solidão.',
        cena: { fundo: 'deserto', el: [p('h1', 280, 395, { triste: true, veu: '#a09080', cor: '#8a7a6a' }), p('sacerdote', 400, 395, { espelho: true, bracos: 'frente' }), { t: 'tenda', x: 640, y: 390, cor: '#8a7a6a', s: .8 }, fala('Impuro! Impuro!', 120, 240)] } },
      { ref: '13:47-59', texto: 'Havia também regras para manchas de mofo em roupas e tecidos: o sacerdote examinava, lavava e, se a mancha se espalhasse, a peça era queimada.',
        cena: { fundo: 'interior', el: [{ t: 'tunica', x: 400, y: 400, s: .9 }, p('sacerdote', 260, 395, { bracos: 'frente' }), rotulo('Mofo em tecidos')] } },
    ],
    licao: 'A Lei cuidava da saúde de todos. Nos Evangelhos, Jesus fez o que ninguém fazia: tocou em leprosos e os curou.',
    pergunta: 'Quem vive “fora do acampamento” hoje, isolado e esquecido? Como podemos nos aproximar?',
    versiculo: '13:46',
  };

  C[14] = {
    titulo: 'A purificação de quem foi curado',
    personagens: ['O sacerdote', 'A pessoa curada'],
    cenas: [
      { ref: '14:1-32', texto: 'Quando alguém era curado, o sacerdote ia até ele, fora do acampamento. Uma ave era sacrificada e outra, molhada no sangue, era solta no campo, como sinal da liberdade de quem voltava ao convívio. Depois vinham ofertas no tabernáculo, adaptadas ao que a pessoa podia pagar.',
        cena: { fundo: 'dia', el: [p('sacerdote', 300, 395, { bracos: 'cima' }), p('h1', 420, 395, { espelho: true, bracos: 'cima' }), { t: 'pomba', x: 520, y: 220, anim: 'voar', s: 1.2 }, { t: 'colina', x: 650, y: 410, w: 200, h: 40 }, rotulo('Livre para voltar')] } },
      { ref: '14:33-57', texto: 'Na terra prometida, se aparecesse mofo nas paredes de uma casa, o sacerdote mandava raspar e trocar as pedras. Se o mofo voltasse, a casa era demolida. Se não voltasse, a casa era declarada limpa.',
        cena: { fundo: 'dia', el: [{ t: 'casa', x: 400, y: 395 }, { t: 'pedras', x: 540, y: 405, s: .5 }, p('sacerdote', 250, 395, { bracos: 'frente' }), rotulo('Casa limpa')] } },
    ],
    licao: 'A cura era seguida de restauração: a pessoa voltava à comunidade e à adoração. Deus não quer só curar, mas trazer de volta.',
    pergunta: 'Como uma comunidade pode acolher de volta quem esteve afastado?',
    versiculo: '14:7',
  };

  C[15] = {
    titulo: 'Corpo, cuidado e pureza',
    personagens: ['O povo de Israel', 'O sacerdote'],
    cenas: [
      { ref: '15:1-33', texto: 'Deus deu orientações sobre secreções e fluxos naturais do corpo de homens e mulheres. Nesses casos, a pessoa ficava impura por um tempo, devia lavar o corpo e as roupas e, em alguns casos, oferecer duas rolinhas. Eram regras de higiene e de respeito ao lugar onde Deus habitava.',
        cena: { fundo: 'dia', el: [{ t: 'poco', x: 300, y: 400 }, p('h3', 420, 395, { bracos: 'frente' }), { t: 'tunica', x: 540, y: 395, s: .6 }, { t: 'tenda', x: 680, y: 390, s: .8 }, rotulo('Lavar e purificar')] } },
    ],
    licao: 'Deus se importa com o corpo e com a vida comum, não só com o culto. O Evangelho conta que uma mulher com um fluxo de sangue que durava doze anos foi curada ao tocar em Jesus.',
    pergunta: 'O que significa honrar a Deus também com o nosso corpo?',
    versiculo: '15:31',
  };

  C[16] = {
    titulo: 'O Dia da Expiação',
    personagens: ['Arão', 'O povo de Israel'],
    cenas: [
      { ref: '16:1-19', texto: 'Depois da morte de Nadabe e Abiú, Deus explicou como o sumo sacerdote poderia entrar no Santo dos Santos: só uma vez por ano. Arão se vestia de linho simples, levava incenso, cuja nuvem cobria a arca, e aspergia sangue sobre o propiciatório, primeiro pelos próprios pecados e depois pelos do povo.',
        cena: { fundo: 'interior', el: [{ t: 'arca-alianca', x: 540, y: 395, s: 1.3 }, { t: 'nuvem', x: 540, y: 250, cor: '#e8e4d8', s: .8, anim: 'flutuar' }, p('araoLinho', 330, 395, { bracos: 'frente' }), rotulo('Uma vez por ano')] } },
      { ref: '16:20-34', veja: ['hebreus 9:11-12', 'salmos 103:12'], texto: 'Havia dois bodes. Um era oferecido a Deus. Sobre o outro, Arão colocava as duas mãos e confessava todos os pecados do povo; depois esse bode era levado para o deserto, carregando simbolicamente as culpas para longe. No décimo dia do sétimo mês, todo ano, o povo era purificado de todos os seus pecados.',
        cena: { fundo: 'deserto', el: [{ t: 'sol', x: 680, y: 80 }, bode(400, 400, { anim: 'andar' }), p('araoLinho', 260, 395, { bracos: 'frente' }), p('h1', 520, 395, { espelho: true, cajado: true, anim: 'andar' }), rotulo('O bode para o deserto')] } },
    ],
    licao: 'O Dia da Expiação mostrava o perdão completo: pecados cobertos e levados para longe. A carta aos Hebreus diz que Jesus, o sumo sacerdote perfeito, entrou de uma vez por todas com o próprio sangue.',
    pergunta: 'O que sente ao saber que Deus leva os nossos pecados para longe?',
    versiculo: '16:30',
  };

  C[17] = {
    titulo: 'A vida está no sangue',
    personagens: ['Moisés', 'O povo de Israel'],
    cenas: [
      { ref: '17:1-16', veja: ['1pedro 1:18-19'], texto: 'Os sacrifícios deviam ser oferecidos só no tabernáculo, e não em qualquer lugar, para que o povo não os oferecesse a ídolos. E ninguém, nem israelita nem estrangeiro, podia comer sangue, “porque a vida da carne está no sangue”, e Deus o tinha dado para fazer expiação no altar.',
        cena: { fundo: 'deserto', el: [{ t: 'tabernaculo', x: 480, y: 400, s: .8 }, p('moises', 200, 395, { bracos: 'frente' }), p('h2', 290, 395, { espelho: true }), rotulo('A vida está no sangue')] } },
    ],
    licao: 'A vida pertence a Deus. Por isso o sangue era tratado com tanto respeito, e o Novo Testamento diz que fomos resgatados pelo precioso sangue de Cristo.',
    pergunta: 'Por que a Bíblia liga o perdão ao valor da vida?',
    versiculo: '17:11',
  };

  C[18] = {
    titulo: 'Diferente dos outros povos',
    personagens: ['Moisés', 'O povo de Israel'],
    cenas: [
      { ref: '18:1-30', texto: 'Deus disse: “Não façam como se faz no Egito, de onde vocês saíram, nem como em Canaã, para onde vou levá-los.” E deu leis sobre a vida sexual e familiar: proibiu relações entre parentes próximos, o adultério, relações sexuais entre homens, relações com animais e o sacrifício de crianças ao deus Moloque. Quem obedecesse aos seus mandamentos viveria por eles.',
        cena: { fundo: 'dia', el: [p('moises', 400, 395, { bracos: 'aberto' }), ...povo(120, 398, 5), { t: 'colina', x: 680, y: 410, w: 160, h: 40, cor: '#5a7a4a' }, luz(400, -40, { opacidade: .4 }), rotulo('Um povo diferente')] } },
    ],
    licao: 'Deus chamou Israel a viver de modo diferente das culturas ao redor, protegendo a família e os mais vulneráveis, como as crianças sacrificadas a Moloque.',
    pergunta: 'Em que áreas a fé nos chama a viver de forma diferente da cultura ao nosso redor?',
    versiculo: '18:5',
  };

  C[19] = {
    titulo: '“Ame o seu próximo como a si mesmo”',
    personagens: ['Moisés', 'O povo de Israel', 'O estrangeiro', 'O pobre'],
    cenas: [
      { ref: '19:1-18', veja: ['mateus 22:39'], texto: 'Deus disse: “Sejam santos, porque eu sou santo.” E mostrou como isso aparece na vida: honrar pai e mãe; deixar os cantos da plantação e as uvas caídas para os pobres e estrangeiros; pagar o trabalhador no mesmo dia; não zombar do surdo nem pôr tropeço diante do cego. E o centro de tudo: “Não se vingue nem guarde rancor, mas ame o seu próximo como a si mesmo.”',
        cena: { fundo: 'dia', el: [{ t: 'trigo', x: 200, y: 400, n: 11 }, p('h3', 330, 395, { bracos: 'frente', cor: '#8a7a6a', veu: '#a09080' }), p('h1', 470, 395, { espelho: true, bracos: 'aberto' }), { t: 'coracao', x: 400, y: 240, anim: 'pulsar' }, rotulo('Ame o seu próximo')] } },
      { ref: '19:19-37', texto: 'Outras orientações seguiam: não praticar feitiçaria; levantar-se diante dos idosos e honrá-los; tratar o estrangeiro como um nativo e amá-lo como a si mesmo, “porque vocês foram estrangeiros no Egito”; e usar balanças e medidas honestas no comércio.',
        cena: { fundo: 'dia', el: [{ t: 'balanca', x: 560, y: 400 }, p('h1', 260, 395, { velho: true, bracos: 'frente' }), p('h2', 350, 395, { espelho: true, pose: 'ajoelhado' }), p('h4', 680, 395, { espelho: true, cor: '#8a5a3a' }), rotulo('Balanças justas')] } },
    ],
    licao: 'Santidade não é só ritual: é amor prático. Jesus disse que “ame o seu próximo como a si mesmo” é o segundo maior mandamento, e ele vem daqui, de Levítico 19.',
    pergunta: 'Qual dessas atitudes de Levítico 19 você mais precisa praticar esta semana?',
    versiculo: '19:18',
  };

  C[20] = {
    titulo: 'A gravidade do pecado',
    personagens: ['Moisés', 'O povo de Israel'],
    cenas: [
      { ref: '20:1-27', texto: 'Deus estabeleceu punições duras, muitas vezes a morte, para pecados graves: sacrificar filhos a Moloque, consultar médiuns e feiticeiros, amaldiçoar pai e mãe e várias faltas sexuais já citadas no capítulo 18. E repetiu o chamado: “Sejam santos para mim, porque eu, o SENHOR, sou santo, e separei vocês dos outros povos para serem meus.”',
        cena: { fundo: 'por-do-sol', el: [p('moises', 400, 395, { bracos: 'aberto' }), ...povo(140, 400, 4, { triste: true }), luz(400, -40, { opacidade: .5 }), rotulo('Separados para Deus')] } },
    ],
    licao: 'Levítico mostra que o pecado é sério porque destrói a vida e a comunidade. O Novo Testamento acrescenta: Cristo carregou sobre si o castigo, e o chamado à santidade continua.',
    pergunta: 'Por que é importante não tratar o pecado com leveza?',
    versiculo: '20:26',
  };

  C[21] = {
    titulo: 'A santidade dos sacerdotes',
    personagens: ['Arão', 'Os sacerdotes'],
    cenas: [
      { ref: '21:1-24', texto: 'Os sacerdotes tinham regras especiais: cuidados com o luto, com o casamento e com a aparência, porque representavam Deus diante do povo. O sumo sacerdote tinha ainda mais exigências. Quem tivesse algum defeito físico não oferecia no altar, mas continuava comendo das coisas santas como membro da família sacerdotal.',
        cena: { fundo: 'interior', el: [p('arao', 400, 395, { bracos: 'aberto' }), p('sacerdote', 270, 398, { s: .9 }), p('sacerdote', 530, 398, { s: .9, espelho: true }), { t: 'candelabro', x: 660, y: 395, s: .6 }, rotulo('Sacerdotes santos')] } },
    ],
    licao: 'Quem serve a Deus diante dos outros tem uma responsabilidade maior. Ao mesmo tempo, ninguém da família sacerdotal ficava sem o sustento das coisas santas.',
    pergunta: 'Que cuidado especial é esperado de quem serve a Deus publicamente?',
    versiculo: '21:8',
  };

  C[22] = {
    titulo: 'Ofertas sem defeito',
    personagens: ['Os sacerdotes', 'O povo de Israel'],
    cenas: [
      { ref: '22:1-33', texto: 'Os sacerdotes deviam tratar as ofertas santas com respeito e não comê-las quando estivessem impuros. E as ofertas do povo tinham de ser animais sem defeito: oferecer a Deus um animal doente ou machucado seria desonrá-lo. Deus lembrou: “Eu sou o SENHOR, que santifico vocês e os tirei do Egito.”',
        cena: { fundo: 'dia', el: [{ t: 'ovelha', x: 360, y: 405, anim: 'surgir' }, { t: 'altar', x: 520, y: 395 }, p('h2', 240, 395, { bracos: 'frente' }), p('sacerdote', 640, 395, { espelho: true }), rotulo('Sem defeito')] } },
    ],
    licao: 'Deus merece o melhor, não as sobras. O que oferecemos a ele revela o valor que damos a ele.',
    pergunta: 'Você tem dado a Deus o melhor ou as sobras do seu tempo e da sua vida?',
    versiculo: '22:31-32',
  };

  C[23] = {
    titulo: 'As festas do SENHOR',
    personagens: ['Moisés', 'O povo de Israel'],
    cenas: [
      { ref: '23:1-14', texto: 'Deus marcou no calendário encontros santos com seu povo. Toda semana havia o sábado, o dia de descanso. Na primavera vinham a Páscoa e a festa dos Pães sem Fermento, por sete dias, e a oferta do primeiro feixe da colheita.',
        cena: { fundo: 'dia', el: [{ t: 'feixe', x: 300, y: 400 }, p('sacerdote', 400, 395, { bracos: 'cima' }), ...povo(500, 400, 4, { bracos: 'cima' }), { t: 'trigo', x: 140, y: 405, n: 7 }, rotulo('Sábado · Páscoa · Primícias')] } },
      { ref: '23:15-25', texto: 'Cinquenta dias depois vinha a festa das Semanas, com pães novos da colheita. Na colheita, os cantos da plantação deviam ficar para o pobre e o estrangeiro. No primeiro dia do sétimo mês, as trombetas soavam numa reunião santa.',
        cena: { fundo: 'dia', el: [{ t: 'cesto', x: 300, y: 400 }, { t: 'trombeta', x: 480, y: 360, s: 1.3 }, p('h1', 400, 395, { bracos: 'cima' }), p('h3', 600, 395, { espelho: true }), { t: 'trigo', x: 680, y: 405, n: 5 }, rotulo('50 dias · Trombetas')] } },
      { ref: '23:26-44', texto: 'No décimo dia do sétimo mês era o Dia da Expiação, de arrependimento e descanso total. Cinco dias depois começava a alegre festa das Cabanas: durante sete dias, o povo morava em cabanas feitas de galhos, para lembrar que Deus os fez morar em tendas quando os tirou do Egito.',
        cena: { fundo: 'por-do-sol', el: [{ t: 'cabana', x: 260, y: 395 }, { t: 'cabana', x: 520, y: 395, s: .9 }, { t: 'palmeira', x: 700, y: 385 }, ...povo(340, 400, 3, { bracos: 'cima' }), rotulo('Festa das Cabanas')] } },
    ],
    licao: 'Deus colocou a alegria, o descanso e a memória do que ele fez no calendário do povo. A fé também se vive em festa e em comunidade.',
    pergunta: 'Que datas ou hábitos ajudam você a lembrar o que Deus já fez?',
    versiculo: '23:43',
  };

  C[24] = {
    titulo: 'A luz, o pão e o respeito ao Nome',
    personagens: ['Moisés', 'Arão', 'O filho de Selomite', 'Selomite'],
    cenas: [
      { ref: '24:1-9', texto: 'O povo devia trazer azeite puro para que as lâmpadas do candelabro ficassem acesas diante do SENHOR, da tarde até a manhã. Toda semana, no sábado, doze pães eram colocados sobre a mesa de ouro, em duas fileiras de seis, um para cada tribo.',
        cena: { fundo: 'interior', el: [{ t: 'candelabro', x: 250, y: 395 }, { t: 'mesa', x: 540, y: 405 }, p('arao', 400, 395, { bracos: 'frente' }), rotulo('12 pães · luz contínua')] } },
      { ref: '24:10-23', texto: 'Durante uma briga no acampamento, o filho de Selomite, uma israelita da tribo de Dã, com um egípcio, amaldiçoou o nome de Deus. Ele foi preso até que o SENHOR mostrasse o que fazer. Deus disse que a mesma lei valeria para o israelita e para o estrangeiro: blasfemar contra Deus e tirar a vida de alguém eram faltas gravíssimas, e os danos deviam ser reparados na mesma medida. O homem foi levado para fora do acampamento e apedrejado.',
        cena: { fundo: 'deserto', el: [p('moises', 300, 395, { bracos: 'aberto' }), p('h4', 460, 395, { espelho: true, triste: true }), ...povo(560, 400, 3, { s: .75 }), rotulo('Uma só lei para todos')] } },
    ],
    licao: 'A luz e o pão contínuos lembram que Deus cuida do seu povo todos os dias. E o nome de Deus merece respeito, com uma só lei para nativos e estrangeiros.',
    pergunta: 'Como honramos o nome de Deus com as nossas palavras?',
    versiculo: '24:22',
  };

  C[25] = {
    titulo: 'O ano do Jubileu',
    personagens: ['Moisés', 'O povo de Israel'],
    cenas: [
      { ref: '25:1-7', texto: 'Na terra prometida, a cada sete anos a terra teria seu próprio descanso: ninguém plantaria nem colheria. O que nascesse sozinho seria alimento para todos, inclusive servos, estrangeiros e animais.',
        cena: { fundo: 'dia', el: [{ t: 'trigo', x: 220, y: 400, n: 9 }, { t: 'videira', x: 420, y: 400 }, { t: 'ovelha', x: 560, y: 405 }, p('h2', 660, 395, { espelho: true }), rotulo('O sétimo ano')] } },
      { ref: '25:8-34', veja: ['lucas 4:18-19'], texto: 'Depois de sete vezes sete anos vinha o quinquagésimo, o ano do Jubileu. No Dia da Expiação a trombeta soava por toda a terra anunciando liberdade, e cada família voltava para a terra que tinha sido vendida. Deus explicou: “A terra é minha; vocês são como estrangeiros e hóspedes comigo.”',
        cena: { fundo: 'aurora', el: [{ t: 'trombeta', x: 330, y: 350, s: 1.5, anim: 'pulsar' }, p('sacerdote', 250, 395, { bracos: 'cima' }), ...povo(420, 398, 5, { bracos: 'cima', anim: 'andar' }), { t: 'casa', x: 700, y: 400, s: .7 }, rotulo('Jubileu: liberdade!')] } },
      { ref: '25:35-55', texto: 'Se um israelita empobrecesse, os outros deviam ajudá-lo, emprestando sem cobrar juros. Mesmo que precisasse trabalhar para outro, não seria tratado como escravo e sairia livre no Jubileu, com sua família, porque todos pertenciam a Deus, que os tinha libertado do Egito.',
        cena: { fundo: 'dia', el: [p('h1', 330, 395, { bracos: 'aberto' }), p('h4', 450, 395, { espelho: true, triste: true }), { t: 'saco', x: 390, y: 405 }, { t: 'coracao', x: 390, y: 250, anim: 'pulsar' }, rotulo('Sem juros para o pobre')] } },
    ],
    licao: 'O Jubileu impedia que a pobreza passasse de geração em geração e lembrava que tudo pertence a Deus. Jesus começou seu ministério anunciando “o ano aceitável do Senhor”: a liberdade que Deus oferece.',
    pergunta: 'Como seria aplicar o espírito do Jubileu, de liberdade e recomeço, nas nossas relações?',
    versiculo: '25:10',
  };

  C[26] = {
    titulo: 'Bênçãos e consequências',
    personagens: ['Deus', 'O povo de Israel'],
    cenas: [
      { ref: '26:1-13', veja: ['2corintios 6:16'], texto: 'Deus prometeu: se o povo obedecesse, viria chuva no tempo certo, colheitas fartas, paz na terra e segurança. “Andarei no meio de vocês; serei o seu Deus e vocês serão o meu povo. Eu quebrei o jugo da escravidão e fiz vocês andarem de cabeça erguida.”',
        cena: { fundo: 'dia', el: [{ t: 'nuvem', x: 200, y: 90 }, { t: 'chuva', x: 120, y: 110, w: 200, h: 120, n: 25 }, { t: 'trigo', x: 340, y: 400, n: 11 }, { t: 'arvore', x: 560, y: 365, fruto: '#e0453a' }, ...povo(600, 402, 3, { bracos: 'cima', s: .7 }), luz(400, -40, { opacidade: .4 }), rotulo('Bênçãos')] } },
      { ref: '26:14-39', texto: 'Mas, se o povo desprezasse a aliança, viriam consequências cada vez mais duras: doenças, derrotas, seca, fome terrível, cidades destruídas e, por fim, o exílio em terras estrangeiras. A própria terra teria então os descansos que o povo não respeitou.',
        cena: { fundo: 'tempestade', el: [{ t: 'cidade', x: 450, y: 375, w: 400, cor: '#4a4040' }, { t: 'trigo', x: 200, y: 400, n: 7, seco: true }, ...povo(100, 400, 3, { triste: true, anim: 'andar', espelho: true }), rotulo('Consequências')] } },
      { ref: '26:40-46', texto: 'Mesmo assim, havia esperança: se o povo confessasse seus pecados e se humilhasse, Deus se lembraria da sua aliança com Jacó, Isaque e Abraão. “Mesmo na terra dos inimigos, não os rejeitarei.”',
        cena: { fundo: 'aurora', el: [luz(400, -30), ...povo(240, 400, 5, { pose: 'ajoelhado', bracos: 'orando' }), fala('Lembrarei da\nminha aliança.', 470, 170)] } },
    ],
    licao: 'Deus leva a aliança a sério: a obediência traz vida e a rebeldia traz dor. Mas a última palavra é de misericórdia para quem se arrepende.',
    pergunta: 'Onde você enxerga a fidelidade de Deus mesmo depois de erros?',
    versiculo: '26:12',
  };

  C[27] = {
    titulo: 'Votos e dízimos',
    personagens: ['Moisés', 'O povo de Israel'],
    cenas: [
      { ref: '27:1-34', texto: 'O livro termina com regras para quem fazia promessas a Deus, consagrando pessoas, animais, casas ou terras, e como resgatá-las pagando um valor. Também lembra que o dízimo, a décima parte das colheitas e dos rebanhos, pertence ao SENHOR. Assim terminam os mandamentos dados a Moisés no monte Sinai.',
        cena: { fundo: 'montanha', el: [{ t: 'trigo', x: 220, y: 400, n: 9 }, { t: 'ovelha', x: 360, y: 405 }, { t: 'saco', x: 440, y: 405 }, p('moises', 580, 398, { espelho: true, bracos: 'aberto' }), rotulo('O dízimo é do SENHOR')] } },
    ],
    licao: 'Promessas feitas a Deus devem ser levadas a sério, e reconhecer com o dízimo que tudo vem dele é um ato de confiança e gratidão.',
    pergunta: 'Que promessas você já fez a Deus? Como tem cumprido?',
    versiculo: '27:30',
  };

  CONTEUDO.registrar('levitico', {
    autor: 'Tradição: Moisés',
    epoca: 'No monte Sinai, no primeiro ano após a saída do Egito',
    tema: 'Como um povo pecador pode viver na presença de um Deus santo: “Sejam santos, porque eu sou santo.”',
    introducao: 'Levítico continua no monte Sinai, logo depois de o tabernáculo ser erguido. Deus ensina como o povo pode se aproximar dele: as ofertas, o trabalho dos sacerdotes, o Dia da Expiação, as festas e as leis de santidade, incluindo o famoso “ame o seu próximo como a si mesmo”. O tema que atravessa todo o livro é a santidade: Deus é santo e chama seu povo a ser santo.',
    capa: { fundo: 'deserto', el: [{ t: 'tabernaculo', x: 400, y: 400 }, luz(400, 120, { r: 420 }), p('arao', 160, 400, { bracos: 'cima' })] },
    partes: [
      { titulo: 'As ofertas', de: 1, ate: 7 },
      { titulo: 'Os sacerdotes', de: 8, ate: 10 },
      { titulo: 'Puro e impuro', de: 11, ate: 15 },
      { titulo: 'O Dia da Expiação', de: 16, ate: 17 },
      { titulo: 'Leis de santidade', de: 18, ate: 22 },
      { titulo: 'Festas, Jubileu e aliança', de: 23, ate: 27 },
    ],
    capitulos: C,
  }, 'pt-BR');
})();
