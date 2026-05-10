export const WIN_MESSAGES = [
  'No sos ningún boludle!',
  "Gardel so' vo'? bien ahí, boludle!",
  "Messi estaría orgulloso, vamo' boludle!",
]
export const GAME_COPIED_MESSAGE = 'Partida de juego copiada'
export const NOT_ENOUGH_LETTERS_MESSAGE =
  'Cantidad de letras insuficiente, boludle'
export const WORD_NOT_FOUND_MESSAGE = 'La palabra no existe, boludle'
export const HARD_MODE_DESCRIPTION =
  'Any revealed hints must be used in subsequent guesses'
export const HIGH_CONTRAST_MODE_DESCRIPTION = 'For improved color vision'
export const CORRECT_WORD_MESSAGE = (solution: string) =>
  `la palabra era ${solution}, boludle`
export const WRONG_SPOT_MESSAGE = (letter: string, pos: number) =>
  `debés usar ${letter} en la posición ${pos}`
export const NOT_CONTAINED_MESSAGE = (letter: string) =>
  `la palabra debe contener ${letter}`
export const ENTER_TEXT = 'Enviar'
export const DELETE_TEXT = 'Eliminar'
export const STATISTICS_TITLE = 'Estadísticas individuales'
export const GUESS_DISTRIBUTION_TEXT = 'Distribución de aciertos'
export const NEW_WORD_TEXT = 'Próximo boludle en'
export const SHARE_TEXT = 'Compartir'
export const TOTAL_TRIES_TEXT = 'Total de jugadas'
export const SUCCESS_RATE_TEXT = 'Aciertos'
export const CURRENT_STREAK_TEXT = 'Racha actual'
export const BEST_STREAK_TEXT = 'Mejor racha'
