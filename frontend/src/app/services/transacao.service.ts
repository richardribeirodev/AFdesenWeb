import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Resumo, Transacao } from '../models/transacao';

@Injectable({ providedIn: 'root' })
export class TransacaoService {
  private readonly api = 'http://localhost:3000/api/transacoes';

  constructor(private http: HttpClient) {}

  listar(categoria = '', tipo = ''): Observable<Transacao[]> {
    let params = new HttpParams();
    if (categoria) params = params.set('categoria', categoria);
    if (tipo) params = params.set('tipo', tipo);
    return this.http.get<Transacao[]>(this.api, { params });
  }

  resumo(): Observable<Resumo> {
    return this.http.get<Resumo>(`${this.api}/resumo`);
  }

  criar(transacao: Transacao): Observable<Transacao> {
    return this.http.post<Transacao>(this.api, transacao);
  }

  atualizar(id: string, transacao: Transacao): Observable<Transacao> {
    return this.http.put<Transacao>(`${this.api}/${id}`, transacao);
  }

  remover(id: string): Observable<{ mensagem: string }> {
    return this.http.delete<{ mensagem: string }>(`${this.api}/${id}`);
  }
}