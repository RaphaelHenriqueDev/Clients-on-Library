// ============================================================
//  Branded type — garante que só CEPs validados circulem
// ============================================================

/** Representa um CEP já validado (formato "00000-000" ou "00000000") */
export type CEP = string & { readonly __brand: 'CEP' }

// ============================================================
//  Tipos de retorno da API ViaCEP
// ============================================================

export interface CEPInfo {
  cep: CEP
  logradouro: string
  complemento: string
  bairro: string
  localidade: string
  uf: string
  ibge: string
  gia: string
  ddd: string
  siafi: string
}

export interface CEPError {
  cep: string
  error: string
}

export type CEPResult =
  | { ok: true; data: CEPInfo }
  | { ok: false; error: string }

// ============================================================
//  Helpers internos
// ============================================================

/** Remove caracteres não numéricos */
const stripMask = (value: string): string => value.replace(/\D/g, '')

/** Aplica máscara: "00000-000" */
const applyMask = (digits: string): string =>
  digits.replace(/^(\d{5})(\d{3})$/, '$1-$2')

/** Valida formato básico: exatamente 8 dígitos, não todos iguais */
const hasValidFormat = (digits: string): boolean => {
  if (digits.length !== 8) return false
  if (digits === '00000000') return false
  return true
}

// ============================================================
//  Validação local (formato)
// ============================================================

/**
 * Verifica se a string tem formato de CEP válido (8 dígitos).
 * Não consulta nenhuma API — apenas valida a estrutura.
 */
export function isCEP(value: string): value is CEP {
  return hasValidFormat(stripMask(value))
}

/**
 * Converte para o tipo `CEP` ou lança erro se formato inválido.
 */
export function parseCEP(value: string): CEP {
  if (!isCEP(value)) {
    throw new Error(`CEP com formato inválido: "${value}"`)
  }
  return value as CEP
}

/**
 * Tenta converter sem lançar exceção.
 * Retorna `null` se formato inválido.
 */
export function tryParseCEP(value: string): CEP | null {
  return isCEP(value) ? (value as CEP) : null
}

/**
 * Retorna o CEP formatado com máscara ("00000-000").
 */
export function formatCEP(cep: CEP): string {
  return applyMask(stripMask(cep))
}

/**
 * Retorna o CEP sem máscara (somente dígitos).
 */
export function unformatCEP(cep: CEP): string {
  return stripMask(cep)
}

// ============================================================
//  Consulta ViaCEP (validação + dados reais)
// ============================================================

/**
 * Consulta o CEP na API ViaCEP.
 * Valida formato antes de chamar a API.
 * Retorna os dados do endereço ou um erro descritivo.
 *
 * @example
 * const result = await fetchCEP("01310-100");
 * if (result.ok) console.log(result.data.logradouro);
 * else console.error(result.error);
 */
export async function fetchCEP(value: string): Promise<CEPResult> {
  if (!isCEP(value)) {
    return { ok: false, error: `CEP com formato inválido: "${value}"` }
  }

  const digits = stripMask(value)

  try {
    const response = await fetch(`https://viacep.com.br/ws/${digits}/json/`)

    if (!response.ok) {
      return {
        ok: false,
        error: `Erro HTTP ${response.status} ao consultar ViaCEP`,
      }
    }

    const json = (await response.json()) as Record<string, string>

    if (json.erro) {
      return {
        ok: false,
        error: `CEP "${formatCEP(value as CEP)}" não encontrado`,
      }
    }

    const data: CEPInfo = {
      cep: parseCEP(json.cep),
      logradouro: json.logradouro ?? '',
      complemento: json.complemento ?? '',
      bairro: json.bairro ?? '',
      localidade: json.localidade ?? '',
      uf: json.uf ?? '',
      ibge: json.ibge ?? '',
      gia: json.gia ?? '',
      ddd: json.ddd ?? '',
      siafi: json.siafi ?? '',
    }

    return { ok: true, data }
  } catch (err) {
    return {
      ok: false,
      error: `Falha na requisição: ${(err as Error).message}`,
    }
  }
}
