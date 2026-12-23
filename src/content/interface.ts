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
    exemplo: string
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
    titulo: 'Sobre',
    exemplo: 'Conteúdo de exemplo. O texto sobre o Oscila ainda vai ser adicionado.',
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
    titulo: 'About',
    exemplo: 'Sample content. The text about Oscila will be added later.',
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
    titulo: 'Acerca de',
    exemplo: 'Contenido de ejemplo. El texto sobre Oscila se añadirá más adelante.',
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
