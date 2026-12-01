export const CATEGORIAS: Record<string, string> = {
  'Salário': '#2e7d32',
  'Investimentos': '#00897b',
  'Alimentação': '#ef6c00',
  'Moradia': '#6a1b9a',
  'Transporte': '#1565c0',
  'Lazer': '#d81b60',
  'Saúde': '#c62828',
  'Educação': '#f9a825',
  'Outros': '#757575',
};

export const LISTA_CATEGORIAS = Object.keys(CATEGORIAS);

export function corDaCategoria(categoria: string): string {
  return CATEGORIAS[categoria] ?? '#757575';
}