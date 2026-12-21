// Contas do zoom do gráfico aberto. A vista só muda de escala e de posição, nunca gira:
// cada setor fica sempre no mesmo ângulo, porque é o ângulo da oscilação do pêndulo que importa.

export type Vista = { escala: number; x: number; y: number }
export type Ponto = { x: number; y: number }

export const VISTA_INTEIRA: Vista = { escala: 1, x: 0, y: 0 }
export const ESCALA_DO_TOQUE = 2.5
export const ESCALA_MAXIMA = 6
// Abaixo disto, ao soltar os dedos, a vista volta ao gráfico inteiro.
const QUASE_INTEIRA = 1.05

/** Mantém a escala entre 1 e o máximo e não deixa aparecer espaço vazio além das bordas da área. */
export function limitar(v: Vista, largura: number, altura: number): Vista {
  const escala = Math.min(ESCALA_MAXIMA, Math.max(1, v.escala))
  const x = Math.min(0, Math.max(largura * (1 - escala), v.x))
  const y = Math.min(0, Math.max(altura * (1 - escala), v.y))
  return { escala, x, y }
}

/** Ponto do gráfico (sem zoom) que está sob um ponto da tela. */
export function pontoDoGrafico(v: Vista, tela: Ponto): Ponto {
  return { x: (tela.x - v.x) / v.escala, y: (tela.y - v.y) / v.escala }
}

/** Amplia trazendo o ponto tocado para o centro da área (até onde as bordas deixam). */
export function ampliarNoPonto(v: Vista, tela: Ponto, largura: number, altura: number, escala = ESCALA_DO_TOQUE): Vista {
  const p = pontoDoGrafico(v, tela)
  return limitar({ escala, x: largura / 2 - escala * p.x, y: altura / 2 - escala * p.y }, largura, altura)
}

/**
 * Pinça: a escala acompanha a distância entre os dedos, e o ponto do gráfico que estava
 * entre os dedos no começo continua entre eles (o que também permite arrastar com dois dedos).
 */
export function pinca(
  inicio: Vista,
  meioInicial: Ponto,
  distanciaInicial: number,
  meio: Ponto,
  distancia: number,
  largura: number,
  altura: number,
): Vista {
  const escala = inicio.escala * (distancia / Math.max(1, distanciaInicial))
  const p = pontoDoGrafico(inicio, meioInicial)
  return limitar({ escala, x: meio.x - escala * p.x, y: meio.y - escala * p.y }, largura, altura)
}

/** Arrasta a vista ampliada com um dedo. */
export function arrastar(inicio: Vista, dx: number, dy: number, largura: number, altura: number): Vista {
  return limitar({ ...inicio, x: inicio.x + dx, y: inicio.y + dy }, largura, altura)
}

/** Amplia ou reduz em volta de um ponto (roda do mouse ou trackpad). */
export function ampliarEmVolta(v: Vista, tela: Ponto, fator: number, largura: number, altura: number): Vista {
  const escala = v.escala * fator
  const p = pontoDoGrafico(v, tela)
  return soltar(limitar({ escala, x: tela.x - escala * p.x, y: tela.y - escala * p.y }, largura, altura))
}

/** Ao soltar os dedos: se ficou quase no tamanho inteiro, volta ao gráfico inteiro. */
export function soltar(v: Vista): Vista {
  return v.escala < QUASE_INTEIRA ? VISTA_INTEIRA : v
}

export const ampliada = (v: Vista) => v.escala > 1

/** Transformação CSS da vista: só translação e escala, sem rotação. */
export function transformacao(v: Vista) {
  return `translate(${v.x}px, ${v.y}px) scale(${v.escala})`
}

export function distanciaEntre(a: Ponto, b: Ponto) {
  return Math.hypot(a.x - b.x, a.y - b.y)
}

export function meioEntre(a: Ponto, b: Ponto): Ponto {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
}
