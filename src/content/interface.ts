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
    secoes: { titulo: string; paragrafos: string[] }[]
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
          'A radiestesia é uma prática antiga, conhecida pelo uso de varinhas e pêndulos na procura de água e de outras coisas escondidas. Com o tempo, muitas pessoas passaram a usá-la também como um caminho de escuta interior e autoconhecimento.',
          'Para quem pratica, o instrumento torna visível uma percepção sutil, difícil de notar no dia a dia.',
        ],
      },
      {
        titulo: 'Como funciona o pêndulo',
        paragrafos: [
          'O pêndulo é um pequeno peso preso a um fio. Você o segura com leveza, acalma a mente, faz um pedido ou uma pergunta e observa o movimento: ele pode ir e vir ou girar.',
          'Cada pessoa descobre qual movimento é o seu “sim” e qual é o seu “não”. Com essa convenção, o pêndulo também pode ser usado sobre gráficos, em que cada setor é uma resposta possível.',
        ],
      },
      {
        titulo: 'A proposta do Oscila',
        paragrafos: [
          'O Oscila acompanha quem está começando, com calma e um passo de cada vez. Aqui você consagra o seu pêndulo, descobre e treina o sim e o não e usa os gráficos na tela do celular.',
          'Não há pressa nem jeito perfeito de começar. Pratique no seu ritmo e observe o que faz sentido para você.',
        ],
      },
      {
        titulo: 'Um cuidado',
        paragrafos: [
          'O Oscila é um convite à prática e à reflexão. As respostas do pêndulo não são garantia de nada e não substituem a orientação de profissionais, como os de saúde, direito ou finanças.',
        ],
      },
    ],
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
          'Dowsing is an old practice, known for the use of rods and pendulums in the search for water and other hidden things. Over time, many people also came to use it as a path of inner listening and self-knowledge.',
          'For those who practice it, the instrument makes visible a subtle perception that is hard to notice in everyday life.',
        ],
      },
      {
        titulo: 'How the pendulum works',
        paragrafos: [
          'A pendulum is a small weight hanging from a cord. You hold it lightly, calm your mind, make a request or ask a question, and watch the movement: it may swing back and forth or turn in circles.',
          'Each person discovers which movement is their “yes” and which is their “no”. With this convention, the pendulum can also be used over charts, where each sector is a possible answer.',
        ],
      },
      {
        titulo: 'What Oscila offers',
        paragrafos: [
          'Oscila accompanies those who are just starting out, calmly and one step at a time. Here you consecrate your pendulum, discover and practice your yes and no, and use the charts on your phone screen.',
          'There is no hurry and no perfect way to begin. Practice at your own pace and notice what makes sense to you.',
        ],
      },
      {
        titulo: 'A word of care',
        paragrafos: [
          'Oscila is an invitation to practice and reflect. The pendulum’s answers are not a guarantee of anything and do not replace the guidance of professionals, such as those in health, law or finance.',
        ],
      },
    ],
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
          'La radiestesia es una práctica antigua, conocida por el uso de varillas y péndulos en la búsqueda de agua y de otras cosas ocultas. Con el tiempo, muchas personas empezaron a usarla también como un camino de escucha interior y autoconocimiento.',
          'Para quienes la practican, el instrumento hace visible una percepción sutil, difícil de notar en el día a día.',
        ],
      },
      {
        titulo: 'Cómo funciona el péndulo',
        paragrafos: [
          'El péndulo es un pequeño peso sujeto a un hilo. Lo sostienes con suavidad, calmas la mente, haces una petición o una pregunta y observas el movimiento: puede ir y venir o girar.',
          'Cada persona descubre qué movimiento es su “sí” y cuál es su “no”. Con esa convención, el péndulo también se puede usar sobre gráficos, en los que cada sector es una respuesta posible.',
        ],
      },
      {
        titulo: 'La propuesta de Oscila',
        paragrafos: [
          'Oscila acompaña a quienes están empezando, con calma y paso a paso. Aquí consagras tu péndulo, descubres y practicas el sí y el no, y usas los gráficos en la pantalla del móvil.',
          'No hay prisa ni una forma perfecta de empezar. Practica a tu ritmo y observa lo que tiene sentido para ti.',
        ],
      },
      {
        titulo: 'Un cuidado',
        paragrafos: [
          'Oscila es una invitación a la práctica y a la reflexión. Las respuestas del péndulo no son garantía de nada y no sustituyen la orientación de profesionales, como los de salud, derecho o finanzas.',
        ],
      },
    ],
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
