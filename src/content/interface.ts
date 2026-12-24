// Textos da interface (menus, botões e avisos) em cada idioma.
// Os textos de consagração, treino e gráficos ficam nos seus próprios arquivos em src/content.
import { useIdioma, type Idioma } from '../lib/idioma'
import type { Movimento } from '../lib/instrumentos'

export type Interface = {
  menu: { rotulo: string; inicio: string; consagrar: string; treinar: string; graficos: string; sobre: string }
  idioma: string
  inicio: { boasVindas: string; avisoTitulo: string; avisoTexto: string }
  sobre: {
    titulo: string
    secoes: { titulo: string; paragrafos: string[]; itens?: string[]; final?: string }[]
    fonte: string
    instalarTitulo: string
    instalarTexto: string
    semInternet: string
    privacidade: string
    versao: (v: string) => string
  }
  progresso: (prefixo: string, atual: number, total: number) => string
  passo: string
  pedido: string
  voltar: string
  voltarAoInicio: string
  consagrar: {
    concluidaEm: (data: string) => string
    voceConcluiu: (data: string) => string
    reverPassos: string
    irParaTreino: string
    concluir: string
    proximo: string
  }
  treinar: {
    suaConvencao: (sim: string, nao: string) => string
    ultimoTreino: (acertos: number, total: number, data: string) => string
    calibrarDeNovo: string
    praticar: string
    comecar: string
    voceMarcou: (movimento: string, resposta: string) => string
    mudou: string
    serepetiu: string
    tentarDeNovo: string
    simE: string
    naoE: string
    voceAcertou: (acertos: number, total: number) => [string, string]
    pedidoFeito: (resposta: string, movimento: string) => string
    voceViu: (movimento: string) => string
    praticarDeNovo: string
    sim: string
    nao: string
  }
  grafico: {
    naoEncontrado: string
    verGraficos: string
    telaCheia: string
    salvarPng: string
    salvarPdf: string
    imprimir: string
    fechar: string
    erroAoSalvar: string
    verInteiro: string
  }
  anuncio: string
  editor: {
    criar: string
    editar: string
    botaoEditar: string
    meusGraficos: string
    graficosDoOscila: string
    introducao: string
    previa: string
    nome: string
    opcoes: string
    opcao: (n: number) => string
    corDaOpcao: (n: number) => string
    subir: (n: number) => string
    mover: (n: number) => string
    comoMover: string
    moveu: (n: number, total: number) => string
    tirar: (n: number) => string
    usarCores: string
    acrescentar: string
    salvar: string
    cancelar: string
    excluir: string
    confirmarExclusao: (titulo: string) => string
    faltaNome: string
    faltamOpcoes: string
    erroAoGuardar: string
    soNoAparelho: string
  }
  movimento: string
  movimentoDoDiagrama: (nome: string) => string
  alvo: string
  movimentos: Record<Movimento, string>
}

const pt: Interface = {
  menu: { rotulo: 'Menu principal', inicio: 'Início', consagrar: 'Consagrar', treinar: 'Treinar', graficos: 'Gráficos', sobre: 'Sobre' },
  idioma: 'Idioma',
  inicio: {
    boasVindas: 'Boas-vindas. Respire com calma: vamos aprender juntos, um passo de cada vez.',
    avisoTitulo: 'Antes de começar',
    avisoTexto:
      'Recomendamos ligar o modo avião durante as sessões, para que notificações e chamadas não interrompam o seu momento.',
  },
  sobre: {
    titulo: 'Sobre o Oscila',
    secoes: [
      {
        titulo: 'O que é a radiestesia',
        paragrafos: [
          'Radiestesia é a arte de desenvolver a própria sensibilidade para perceber o que costuma passar despercebido. Quem a pratica usa um instrumento, como o pêndulo ou as varinhas, para dar forma visível a essa percepção sutil.',
          'É um campo de estudo e de prática, com história, método e ética. Pede respeito, dedicação e tempo.',
        ],
      },
      {
        titulo: 'Uma prática com história',
        paragrafos: [
          'Muito antes de ter esse nome, a prática já existia com a varinha em forma de forquilha, usada na procura de água e de minérios. Em 1556, Georgius Agricola descreveu o seu uso entre os mineiros no livro De re metallica.',
          'A palavra “radiestesia” surgiu na França, por volta de 1930, e é atribuída ao abade Alexis Bouly. Ela une o latim, na ideia de raio ou radiação, ao grego, na ideia de sensibilidade. Na mesma época, o abade Alexis Mermet ficou conhecido pelo seu trabalho e pelos seus escritos, e o pêndulo ganhou espaço ao lado da varinha.',
        ],
      },
      {
        titulo: 'O que é um pêndulo',
        paragrafos: [
          'Um pêndulo é um peso na ponta de um fio. Pode ser de cristal, madeira ou metal: até uma chave pendurada num cordão funciona.',
          'Sua força está na simplicidade. Ele amplia os pequenos movimentos da mão, tão leves que quase não os sentimos, e os transforma em um balanço que os olhos conseguem ver.',
        ],
      },
      {
        titulo: 'Uma conversa com você',
        paragrafos: [
          'Trabalhar com o pêndulo é falar consigo mesmo. Na visão da radiestesia, sabemos muito mais do que pensamos saber: a mente desperta faz a pergunta, e uma parte mais profunda e intuitiva, que alguns chamam de criança interior, responde movendo a mão com sutileza.',
          'O pêndulo é como um telefone entre essas duas partes de você.',
        ],
      },
      {
        titulo: 'A linguagem do pêndulo',
        paragrafos: [
          'Toda conversa precisa de uma língua em comum. Aqui, ela se chama convenção: o significado que cada movimento tem para você.',
          'O pêndulo pode ir e vir na vertical, na horizontal ou na diagonal, girar para um lado ou para o outro, ou desenhar um oito. Um desses movimentos será o seu “sim” e outro, o seu “não”. A convenção é pessoal: se a de outra pessoa for diferente, as duas estão certas.',
        ],
      },
      {
        titulo: 'Como perguntar',
        paragrafos: [
          'A clareza da resposta começa na clareza da pergunta.',
        ],
        itens: [
          'Acalme a mente antes de começar e segure o pêndulo com leveza.',
          'Para uma pergunta, uma resposta. Se ela tiver duas partes, divida em duas perguntas.',
          'Concentre-se na pergunta, e não na resposta que gostaria de receber.',
          'Observe a sua intenção. Pergunte com respeito, para aprender, evoluir ou ajudar.',
          'Se o pêndulo hesitar, descanse e refaça a pergunta de outro jeito.',
        ],
      },
      {
        titulo: 'Os gráficos',
        paragrafos: [
          'Com o sim e o não, a conversa avança uma pergunta de cada vez: é o método chamado de “mental puro”. Na radiestesia oscilatória, os gráficos, também chamados de pranchas, abrem um leque de respostas: você segura o pêndulo sobre o centro, faz a pergunta e observa para qual setor ele oscila.',
          'Nesse momento, vale a convenção do gráfico, e não a sua.',
        ],
      },
      {
        titulo: 'Estudar com seriedade',
        paragrafos: [
          'O pêndulo é simples de segurar, mas aprender a usá-lo bem leva tempo. Quem estuda a fundo cultiva alguns hábitos:',
        ],
        itens: [
          'repete a experiência para verificar se a resposta se mantém;',
          'reconhece quando está agitado ou desejando uma resposta, e deixa para depois;',
          'na dúvida, pergunta se a questão foi mal formulada;',
          'respeita os limites da prática e a privacidade das outras pessoas.',
        ],
      },
      {
        titulo: 'A proposta do Oscila',
        paragrafos: [
          'O Oscila nasceu para acompanhar os seus primeiros passos, com calma e sem complicação. Nele você:',
        ],
        itens: [
          'consagra o seu pêndulo, em um momento de cuidado e intenção;',
          'descobre o seu sim e o seu não e treina até reconhecê-los com tranquilidade;',
          'usa os gráficos direto na tela do celular, deitado sobre a mesa.',
        ],
        final: 'A sensibilidade cresce com a prática. Vá no seu ritmo, com curiosidade e leveza.',
      },
      {
        titulo: 'Um cuidado',
        paragrafos: [
          'O pêndulo é um convite à escuta e à reflexão. Suas respostas são pessoais, podem mudar e não são garantia de nada. Para decisões importantes, como as de saúde, direito ou finanças, procure sempre um profissional.',
        ],
      },
    ],
    fonte: 'Texto baseado no Pequeno Manual do Pêndulo, de Julien Lejamble, na tradução de Maria Fernanda Coelho e edição de subtil.net, sob a licença CC BY-SA 4.0. Este texto segue a mesma licença.',
    instalarTitulo: 'Instalar no celular',
    instalarTexto:
      'No Android, abra o menu do navegador e toque em “Instalar app” ou “Adicionar à tela inicial”. No iPhone, abra no Safari, toque em Compartilhar e depois em “Adicionar à Tela de Início”.',
    semInternet: 'Depois de aberto uma vez, o Oscila funciona sem internet, inclusive no modo avião.',
    privacidade: 'Política de privacidade',
    versao: (v) => `Versão ${v}`,
  },
  progresso: (prefixo, atual, total) => `${prefixo} ${atual} de ${total}`,
  passo: 'Passo',
  pedido: 'Pedido',
  voltar: 'Voltar',
  voltarAoInicio: 'Voltar ao início',
  consagrar: {
    concluidaEm: (data) => `Concluída em ${data}.`,
    voceConcluiu: (data) => `Você concluiu a consagração em ${data}. Pode refazer quando quiser.`,
    reverPassos: 'Rever os passos',
    irParaTreino: 'Ir para o treino',
    concluir: 'Concluir',
    proximo: 'Próximo',
  },
  treinar: {
    suaConvencao: (sim, nao) => `Sua convenção: sim é ${sim}, não é ${nao}.`,
    ultimoTreino: (acertos, total, data) => `Último treino: ${acertos} de ${total} em ${data}.`,
    calibrarDeNovo: 'Calibrar de novo',
    praticar: 'Praticar',
    comecar: 'Começar',
    voceMarcou: (movimento, resposta) => `Você marcou ${movimento} para o ${resposta}.`,
    mudou: 'Mudou',
    serepetiu: 'Sim, se repetiu',
    tentarDeNovo: 'Tentar de novo',
    simE: 'Sim é',
    naoE: 'Não é',
    voceAcertou: (_acertos, total) => ['Você acertou', `de ${total}.`],
    pedidoFeito: (resposta, movimento) => `Pedido: ${resposta} (${movimento})`,
    voceViu: (movimento) => `Você viu: ${movimento}.`,
    praticarDeNovo: 'Praticar de novo',
    sim: 'sim',
    nao: 'não',
  },
  grafico: {
    naoEncontrado: 'Este gráfico não foi encontrado.',
    verGraficos: 'Ver os gráficos',
    telaCheia: 'Tela cheia',
    salvarPng: 'Salvar PNG',
    salvarPdf: 'Salvar PDF',
    imprimir: 'Imprimir',
    fechar: 'Fechar',
    erroAoSalvar: 'Não foi possível salvar. Tente de novo.',
    verInteiro: 'Ver inteiro',
  },
  anuncio: 'Anúncio',
  editor: {
    criar: 'Criar gráfico',
    editar: 'Editar gráfico',
    botaoEditar: 'Editar',
    meusGraficos: 'Meus gráficos',
    graficosDoOscila: 'Gráficos do Oscila',
    introducao: 'Dê um nome ao gráfico e escreva as opções. Elas aparecem da esquerda para a direita.',
    previa: 'Seu gráfico',
    nome: 'Nome do gráfico',
    opcoes: 'Opções',
    opcao: (n) => `Opção ${n}`,
    corDaOpcao: (n) => `Cor da opção ${n}`,
    subir: (n) => `Subir a opção ${n}`,
    mover: (n) => `Mudar a ordem da opção ${n}`,
    comoMover: 'Arraste, ou use as setas para cima e para baixo do teclado.',
    moveu: (n, total) => `Opção na posição ${n} de ${total}.`,
    tirar: (n) => `Tirar a opção ${n}`,
    usarCores: 'Usar cores',
    acrescentar: 'Acrescentar opção',
    salvar: 'Salvar',
    cancelar: 'Cancelar',
    excluir: 'Excluir gráfico',
    confirmarExclusao: (titulo) => `Excluir o gráfico “${titulo}”? Não dá para desfazer.`,
    faltaNome: 'Dê um nome ao gráfico.',
    faltamOpcoes: 'Escreva pelo menos duas opções.',
    erroAoGuardar: 'Não foi possível guardar neste aparelho. Tente de novo.',
    soNoAparelho: 'Os seus gráficos ficam só neste aparelho.',
  },
  movimento: 'Movimento',
  movimentoDoDiagrama: (nome) => `Movimento ${nome}`,
  alvo: 'Alvo com uma cruz no centro',
  movimentos: {
    vertical: 'Vertical',
    horizontal: 'Horizontal',
    'diagonal-direita': 'Diagonal direita',
    'diagonal-esquerda': 'Diagonal esquerda',
    horario: 'Giro horário',
    antihorario: 'Giro anti-horário',
    infinito: 'Infinito',
    nenhum: 'Nenhum movimento',
  },
}

const en: Interface = {
  menu: { rotulo: 'Main menu', inicio: 'Home', consagrar: 'Consecrate', treinar: 'Practice', graficos: 'Charts', sobre: 'About' },
  idioma: 'Language',
  inicio: {
    boasVindas: 'Welcome. Breathe calmly: we will learn together, one step at a time.',
    avisoTitulo: 'Before you begin',
    avisoTexto:
      'We recommend turning on airplane mode during your sessions, so that notifications and calls do not interrupt your moment.',
  },
  sobre: {
    titulo: 'About Oscila',
    secoes: [
      {
        titulo: 'What dowsing is',
        paragrafos: [
          'Dowsing is the art of developing your own sensitivity to notice what usually goes unnoticed. Those who practice it use an instrument, such as a pendulum or rods, to give visible form to this subtle perception.',
          'It is a field of study and practice, with its own history, method and ethics. It asks for respect, dedication and time.',
        ],
      },
      {
        titulo: 'A practice with a history',
        paragrafos: [
          'Long before it had its modern name, the practice already existed with the forked rod, used in the search for water and ores. In 1556, Georgius Agricola described its use among miners in the book De re metallica.',
          'The word “radiesthesia”, the name given to dowsing with the pendulum, appeared in France around 1930 and is attributed to the abbé Alexis Bouly. It joins Latin, for the idea of ray or radiation, with Greek, for the idea of sensitivity. In the same period, the abbé Alexis Mermet became known for his work and writings, and the pendulum gained ground beside the rod.',
        ],
      },
      {
        titulo: 'What a pendulum is',
        paragrafos: [
          'A pendulum is a weight at the end of a cord. It can be made of crystal, wood or metal: even a key hanging from a string will do.',
          'Its strength lies in its simplicity. It amplifies the small movements of the hand, so light that we barely feel them, and turns them into a swing that the eyes can see.',
        ],
      },
      {
        titulo: 'A conversation with yourself',
        paragrafos: [
          'Working with the pendulum is talking to yourself. In the view of dowsing, we know much more than we think we know: the waking mind asks the question, and a deeper, intuitive part, which some call the inner child, answers by subtly moving the hand.',
          'The pendulum is like a telephone between these two parts of you.',
        ],
      },
      {
        titulo: 'The language of the pendulum',
        paragrafos: [
          'Every conversation needs a shared language. Here, it is called a convention: the meaning each movement has for you.',
          'The pendulum may swing vertically, horizontally or diagonally, circle one way or the other, or draw a figure eight. One of these movements will be your “yes” and another your “no”. The convention is personal: if someone else’s is different, both are right.',
        ],
      },
      {
        titulo: 'How to ask',
        paragrafos: [
          'A clear answer begins with a clear question.',
        ],
        itens: [
          'Calm your mind before you begin and hold the pendulum lightly.',
          'One question, one answer. If it has two parts, split it into two questions.',
          'Focus on the question, not on the answer you would like to receive.',
          'Notice your intention. Ask with respect, to learn, to grow or to help.',
          'If the pendulum hesitates, rest and ask the question in another way.',
        ],
      },
      {
        titulo: 'The charts',
        paragrafos: [
          'With yes and no, the conversation moves forward one question at a time: this is the method known as “pure mental”. In oscillatory dowsing, charts open up a range of answers: you hold the pendulum over the center, ask your question and watch which sector it swings toward.',
          'At that moment, the chart’s convention applies, not your own.',
        ],
      },
      {
        titulo: 'Studying with care',
        paragrafos: [
          'The pendulum is simple to hold, but learning to use it well takes time. Those who study it in depth cultivate a few habits:',
        ],
        itens: [
          'they repeat the experience to check whether the answer holds;',
          'they recognize when they are restless or wishing for an answer, and leave it for later;',
          'when in doubt, they ask whether the question was badly worded;',
          'they respect the limits of the practice and the privacy of other people.',
        ],
      },
      {
        titulo: 'What Oscila offers',
        paragrafos: [
          'Oscila was created to accompany your first steps, calmly and simply. With it, you:',
        ],
        itens: [
          'consecrate your pendulum, in a moment of care and intention;',
          'discover your yes and your no and practice until you recognize them with ease;',
          'use the charts right on your phone screen, lying flat on the table.',
        ],
        final: 'Sensitivity grows with practice. Go at your own pace, with curiosity and lightness.',
      },
      {
        titulo: 'A word of care',
        paragrafos: [
          'The pendulum is an invitation to listen and reflect. Its answers are personal, may change and are not a guarantee of anything. For important decisions, such as those about health, law or finance, always turn to a professional.',
        ],
      },
    ],
    fonte: 'Text based on the Pequeno Manual do Pêndulo (Little Pendulum Manual) by Julien Lejamble, in the Portuguese translation by Maria Fernanda Coelho, published by subtil.net under the CC BY-SA 4.0 license. This text is under the same license.',
    instalarTitulo: 'Install on your phone',
    instalarTexto:
      'On Android, open the browser menu and tap “Install app” or “Add to Home screen”. On iPhone, open it in Safari, tap Share and then “Add to Home Screen”.',
    semInternet: 'Once opened, Oscila works without internet, even in airplane mode.',
    privacidade: 'Privacy policy',
    versao: (v) => `Version ${v}`,
  },
  progresso: (prefixo, atual, total) => `${prefixo} ${atual} of ${total}`,
  passo: 'Step',
  pedido: 'Request',
  voltar: 'Back',
  voltarAoInicio: 'Back to start',
  consagrar: {
    concluidaEm: (data) => `Completed on ${data}.`,
    voceConcluiu: (data) => `You completed the consecration on ${data}. You can do it again whenever you like.`,
    reverPassos: 'Review the steps',
    irParaTreino: 'Go to practice',
    concluir: 'Finish',
    proximo: 'Next',
  },
  treinar: {
    suaConvencao: (sim, nao) => `Your convention: yes is ${sim}, no is ${nao}.`,
    ultimoTreino: (acertos, total, data) => `Last practice: ${acertos} of ${total} on ${data}.`,
    calibrarDeNovo: 'Calibrate again',
    praticar: 'Practice',
    comecar: 'Start',
    voceMarcou: (movimento, resposta) => `You marked ${movimento} for ${resposta}.`,
    mudou: 'It changed',
    serepetiu: 'Yes, it repeated',
    tentarDeNovo: 'Try again',
    simE: 'Yes is',
    naoE: 'No is',
    voceAcertou: (_acertos, total) => ['You got', `out of ${total} right.`],
    pedidoFeito: (resposta, movimento) => `Request: ${resposta} (${movimento})`,
    voceViu: (movimento) => `You saw: ${movimento}.`,
    praticarDeNovo: 'Practice again',
    sim: 'yes',
    nao: 'no',
  },
  grafico: {
    naoEncontrado: 'This chart was not found.',
    verGraficos: 'See the charts',
    telaCheia: 'Full screen',
    salvarPng: 'Save PNG',
    salvarPdf: 'Save PDF',
    imprimir: 'Print',
    fechar: 'Close',
    erroAoSalvar: 'Could not save. Please try again.',
    verInteiro: 'See whole chart',
  },
  anuncio: 'Advertisement',
  editor: {
    criar: 'Create chart',
    editar: 'Edit chart',
    botaoEditar: 'Edit',
    meusGraficos: 'My charts',
    graficosDoOscila: 'Oscila charts',
    introducao: 'Name your chart and write the options. They appear from left to right.',
    previa: 'Your chart',
    nome: 'Chart name',
    opcoes: 'Options',
    opcao: (n) => `Option ${n}`,
    corDaOpcao: (n) => `Color of option ${n}`,
    subir: (n) => `Move option ${n} up`,
    mover: (n) => `Reorder option ${n}`,
    comoMover: 'Drag, or use the up and down arrow keys.',
    moveu: (n, total) => `Option in position ${n} of ${total}.`,
    tirar: (n) => `Remove option ${n}`,
    usarCores: 'Use colors',
    acrescentar: 'Add option',
    salvar: 'Save',
    cancelar: 'Cancel',
    excluir: 'Delete chart',
    confirmarExclusao: (titulo) => `Delete the chart “${titulo}”? This cannot be undone.`,
    faltaNome: 'Give your chart a name.',
    faltamOpcoes: 'Write at least two options.',
    erroAoGuardar: 'Could not save on this device. Please try again.',
    soNoAparelho: 'Your charts stay only on this device.',
  },
  movimento: 'Movement',
  movimentoDoDiagrama: (nome) => `${nome} movement`,
  alvo: 'Target with a cross in the center',
  movimentos: {
    vertical: 'Vertical',
    horizontal: 'Horizontal',
    'diagonal-direita': 'Right diagonal',
    'diagonal-esquerda': 'Left diagonal',
    horario: 'Clockwise circle',
    antihorario: 'Counterclockwise circle',
    infinito: 'Infinity',
    nenhum: 'No movement',
  },
}

const es: Interface = {
  menu: { rotulo: 'Menú principal', inicio: 'Inicio', consagrar: 'Consagrar', treinar: 'Practicar', graficos: 'Gráficos', sobre: 'Acerca de' },
  idioma: 'Idioma',
  inicio: {
    boasVindas: 'Bienvenida. Respira con calma: vamos a aprender juntos, paso a paso.',
    avisoTitulo: 'Antes de empezar',
    avisoTexto:
      'Recomendamos activar el modo avión durante las sesiones, para que las notificaciones y las llamadas no interrumpan tu momento.',
  },
  sobre: {
    titulo: 'Acerca de Oscila',
    secoes: [
      {
        titulo: 'Qué es la radiestesia',
        paragrafos: [
          'La radiestesia es el arte de desarrollar la propia sensibilidad para percibir lo que suele pasar desapercibido. Quien la practica usa un instrumento, como el péndulo o las varillas, para dar forma visible a esa percepción sutil.',
          'Es un campo de estudio y de práctica, con historia, método y ética. Pide respeto, dedicación y tiempo.',
        ],
      },
      {
        titulo: 'Una práctica con historia',
        paragrafos: [
          'Mucho antes de tener ese nombre, la práctica ya existía con la varilla en forma de horquilla, usada en la búsqueda de agua y de minerales. En 1556, Georgius Agricola describió su uso entre los mineros en el libro De re metallica.',
          'La palabra “radiestesia” surgió en Francia, alrededor de 1930, y se atribuye al abate Alexis Bouly. Une el latín, en la idea de rayo o radiación, con el griego, en la idea de sensibilidad. En la misma época, el abate Alexis Mermet se dio a conocer por su trabajo y sus escritos, y el péndulo ganó espacio junto a la varilla.',
        ],
      },
      {
        titulo: 'Qué es un péndulo',
        paragrafos: [
          'Un péndulo es un peso en la punta de un hilo. Puede ser de cristal, madera o metal: hasta una llave colgada de un cordón funciona.',
          'Su fuerza está en la sencillez. Amplía los pequeños movimientos de la mano, tan leves que casi no los sentimos, y los transforma en un vaivén que los ojos pueden ver.',
        ],
      },
      {
        titulo: 'Una conversación contigo',
        paragrafos: [
          'Trabajar con el péndulo es hablar con uno mismo. En la visión de la radiestesia, sabemos mucho más de lo que creemos saber: la mente despierta hace la pregunta, y una parte más profunda e intuitiva, que algunos llaman niño interior, responde moviendo la mano con sutileza.',
          'El péndulo es como un teléfono entre esas dos partes de ti.',
        ],
      },
      {
        titulo: 'El lenguaje del péndulo',
        paragrafos: [
          'Toda conversación necesita una lengua en común. Aquí se llama convención: el significado que cada movimiento tiene para ti.',
          'El péndulo puede ir y venir en vertical, en horizontal o en diagonal, girar hacia un lado o hacia el otro, o dibujar un ocho. Uno de esos movimientos será tu “sí” y otro, tu “no”. La convención es personal: si la de otra persona es diferente, las dos son correctas.',
        ],
      },
      {
        titulo: 'Cómo preguntar',
        paragrafos: [
          'La claridad de la respuesta empieza en la claridad de la pregunta.',
        ],
        itens: [
          'Calma la mente antes de empezar y sostén el péndulo con suavidad.',
          'Para una pregunta, una respuesta. Si tiene dos partes, divídela en dos preguntas.',
          'Concéntrate en la pregunta, y no en la respuesta que te gustaría recibir.',
          'Observa tu intención. Pregunta con respeto, para aprender, evolucionar o ayudar.',
          'Si el péndulo duda, descansa y formula la pregunta de otra manera.',
        ],
      },
      {
        titulo: 'Los gráficos',
        paragrafos: [
          'Con el sí y el no, la conversación avanza pregunta a pregunta: es el método llamado “mental puro”. En la radiestesia oscilatoria, los gráficos, también llamados plantillas, abren un abanico de respuestas: sostienes el péndulo sobre el centro, haces la pregunta y observas hacia qué sector oscila.',
          'En ese momento vale la convención del gráfico, y no la tuya.',
        ],
      },
      {
        titulo: 'Estudiar con seriedad',
        paragrafos: [
          'El péndulo es sencillo de sostener, pero aprender a usarlo bien lleva tiempo. Quien lo estudia a fondo cultiva algunos hábitos:',
        ],
        itens: [
          'repite la experiencia para comprobar si la respuesta se mantiene;',
          'reconoce cuándo está agitado o deseando una respuesta, y lo deja para después;',
          'ante la duda, pregunta si la cuestión estaba mal formulada;',
          'respeta los límites de la práctica y la privacidad de las demás personas.',
        ],
      },
      {
        titulo: 'La propuesta de Oscila',
        paragrafos: [
          'Oscila nació para acompañar tus primeros pasos, con calma y sin complicaciones. Con Oscila:',
        ],
        itens: [
          'consagras tu péndulo, en un momento de cuidado e intención;',
          'descubres tu sí y tu no y practicas hasta reconocerlos con tranquilidad;',
          'usas los gráficos directamente en la pantalla del móvil, acostado sobre la mesa.',
        ],
        final: 'La sensibilidad crece con la práctica. Ve a tu ritmo, con curiosidad y ligereza.',
      },
      {
        titulo: 'Un cuidado',
        paragrafos: [
          'El péndulo es una invitación a la escucha y a la reflexión. Sus respuestas son personales, pueden cambiar y no son garantía de nada. Para decisiones importantes, como las de salud, derecho o finanzas, acude siempre a un profesional.',
        ],
      },
    ],
    fonte: 'Texto basado en el Pequeno Manual do Pêndulo (Pequeño manual del péndulo), de Julien Lejamble, en la traducción al portugués de Maria Fernanda Coelho y edición de subtil.net, bajo la licencia CC BY-SA 4.0. Este texto sigue la misma licencia.',
    instalarTitulo: 'Instalar en el móvil',
    instalarTexto:
      'En Android, abre el menú del navegador y toca “Instalar aplicación” o “Añadir a pantalla de inicio”. En iPhone, ábrelo en Safari, toca Compartir y luego “Añadir a pantalla de inicio”.',
    semInternet: 'Después de abrirlo una vez, Oscila funciona sin internet, incluso en modo avión.',
    privacidade: 'Política de privacidad',
    versao: (v) => `Versión ${v}`,
  },
  progresso: (prefixo, atual, total) => `${prefixo} ${atual} de ${total}`,
  passo: 'Paso',
  pedido: 'Petición',
  voltar: 'Volver',
  voltarAoInicio: 'Volver al inicio',
  consagrar: {
    concluidaEm: (data) => `Completada el ${data}.`,
    voceConcluiu: (data) => `Completaste la consagración el ${data}. Puedes repetirla cuando quieras.`,
    reverPassos: 'Repasar los pasos',
    irParaTreino: 'Ir a la práctica',
    concluir: 'Terminar',
    proximo: 'Siguiente',
  },
  treinar: {
    suaConvencao: (sim, nao) => `Tu convención: sí es ${sim}, no es ${nao}.`,
    ultimoTreino: (acertos, total, data) => `Última práctica: ${acertos} de ${total} el ${data}.`,
    calibrarDeNovo: 'Calibrar de nuevo',
    praticar: 'Practicar',
    comecar: 'Empezar',
    voceMarcou: (movimento, resposta) => `Marcaste ${movimento} para el ${resposta}.`,
    mudou: 'Cambió',
    serepetiu: 'Sí, se repitió',
    tentarDeNovo: 'Intentar de nuevo',
    simE: 'Sí es',
    naoE: 'No es',
    voceAcertou: (_acertos, total) => ['Acertaste', `de ${total}.`],
    pedidoFeito: (resposta, movimento) => `Petición: ${resposta} (${movimento})`,
    voceViu: (movimento) => `Viste: ${movimento}.`,
    praticarDeNovo: 'Practicar de nuevo',
    sim: 'sí',
    nao: 'no',
  },
  grafico: {
    naoEncontrado: 'No se encontró este gráfico.',
    verGraficos: 'Ver los gráficos',
    telaCheia: 'Pantalla completa',
    salvarPng: 'Guardar PNG',
    salvarPdf: 'Guardar PDF',
    imprimir: 'Imprimir',
    fechar: 'Cerrar',
    erroAoSalvar: 'No se pudo guardar. Inténtalo de nuevo.',
    verInteiro: 'Ver completo',
  },
  anuncio: 'Anuncio',
  editor: {
    criar: 'Crear gráfico',
    editar: 'Editar gráfico',
    botaoEditar: 'Editar',
    meusGraficos: 'Mis gráficos',
    graficosDoOscila: 'Gráficos de Oscila',
    introducao: 'Ponle un nombre al gráfico y escribe las opciones. Aparecen de izquierda a derecha.',
    previa: 'Tu gráfico',
    nome: 'Nombre del gráfico',
    opcoes: 'Opciones',
    opcao: (n) => `Opción ${n}`,
    corDaOpcao: (n) => `Color de la opción ${n}`,
    subir: (n) => `Subir la opción ${n}`,
    mover: (n) => `Cambiar el orden de la opción ${n}`,
    comoMover: 'Arrastra, o usa las flechas arriba y abajo del teclado.',
    moveu: (n, total) => `Opción en la posición ${n} de ${total}.`,
    tirar: (n) => `Quitar la opción ${n}`,
    usarCores: 'Usar colores',
    acrescentar: 'Añadir opción',
    salvar: 'Guardar',
    cancelar: 'Cancelar',
    excluir: 'Eliminar gráfico',
    confirmarExclusao: (titulo) => `¿Eliminar el gráfico “${titulo}”? No se puede deshacer.`,
    faltaNome: 'Ponle un nombre al gráfico.',
    faltamOpcoes: 'Escribe al menos dos opciones.',
    erroAoGuardar: 'No se pudo guardar en este dispositivo. Inténtalo de nuevo.',
    soNoAparelho: 'Tus gráficos se quedan solo en este dispositivo.',
  },
  movimento: 'Movimiento',
  movimentoDoDiagrama: (nome) => `Movimiento ${nome}`,
  alvo: 'Diana con una cruz en el centro',
  movimentos: {
    vertical: 'Vertical',
    horizontal: 'Horizontal',
    'diagonal-direita': 'Diagonal derecha',
    'diagonal-esquerda': 'Diagonal izquierda',
    horario: 'Giro horario',
    antihorario: 'Giro antihorario',
    infinito: 'Infinito',
    nenhum: 'Ningún movimiento',
  },
}

export const interfaces: Record<Idioma, Interface> = { pt, en, es }

export function useTextos() {
  return interfaces[useIdioma().idioma]
}
