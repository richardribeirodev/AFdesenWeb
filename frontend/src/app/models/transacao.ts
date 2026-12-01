export interface Transacao {
  _id?: string;
  descricao: string;
  tipo: 'receita' | 'despesa';
  categoria: string;
  valor: number;
  data: string;
}

export interface Resumo {
  receitas: number;
  despesas: number;
  saldo: number;
}