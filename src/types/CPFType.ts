// ============================================================
//  Branded type — garante que só CPFs validados circulem
// ============================================================

/** Representa um CPF já validado (formato "000.000.000-00" ou "00000000000") */
export type CPF = string & { readonly __brand: 'CPF' }

// ============================================================
//  Helpers internos
// ============================================================

/** Remove caracteres não numéricos */
const stripMask = (value: string): string => value.replace(/\D/g, '')

/** Aplica máscara: "000.000.000-00" */
const applyMask = (digits: string): string =>
  digits.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, '$1.$2.$3-$4')

/** Valida os dois dígitos verificadores */
const hasValidCheckDigits = (digits: string): boolean => {
  if (digits.length !== 11) return false

  // Sequências iguais são inválidas (ex.: "111.111.111-11")
  if (/^(\d)\1{10}$/.test(digits)) return false

  const calcDigit = (slice: string, weights: number[]): number => {
    const sum = slice
      .split('')
      .reduce((acc, d, i) => acc + Number(d) * weights[i], 0)
    const remainder = (sum * 10) % 11
    return remainder === 10 ? 0 : remainder
  }

  const firstWeights = [10, 9, 8, 7, 6, 5, 4, 3, 2]
  const secondWeights = [11, 10, 9, 8, 7, 6, 5, 4, 3, 2]

  const d1 = calcDigit(digits.slice(0, 9), firstWeights)
  const d2 = calcDigit(digits.slice(0, 10), secondWeights)

  return d1 === Number(digits[9]) && d2 === Number(digits[10])
}

// ============================================================
//  API pública
// ============================================================

/**
 * Verifica se a string é um CPF válido.
 * Aceita com ou sem máscara.
 */
export function isCPF(value: string): value is CPF {
  return hasValidCheckDigits(stripMask(value))
}

/**
 * Converte uma string para o tipo `CPF`.
 * Lança um erro se o CPF for inválido.
 *
 * @example
 * const cpf = parseCPF("529.982.247-25"); // CPF
 * const cpf = parseCPF("52998224725");     // CPF (sem máscara)
 */
export function parseCPF(value: string): CPF {
  if (!isCPF(value)) {
    throw new Error(`CPF inválido: "${value}"`)
  }
  return value as CPF
}

/**
 * Tenta converter sem lançar exceção.
 * Retorna `null` se inválido.
 */
export function tryParseCPF(value: string): CPF | null {
  return isCPF(value) ? (value as CPF) : null
}

/**
 * Retorna o CPF formatado com máscara ("000.000.000-00").
 * Aceita CPF com ou sem máscara.
 */
export function formatCPF(cpf: CPF): string {
  return applyMask(stripMask(cpf))
}

/**
 * Retorna o CPF sem máscara (somente dígitos).
 */
export function unformatCPF(cpf: CPF): string {
  return stripMask(cpf)
}
