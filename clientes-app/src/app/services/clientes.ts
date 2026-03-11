import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ClientesService {

  // Backend runs separately on port 8000 (Django/DRF).
  private api = 'http://127.0.0.1:8000/api/clientes/';

  constructor(private http: HttpClient) {}

  listar(mostrarInativos: boolean = false) {
    const url = mostrarInativos
      ? `${this.api}?mostrar_inativos=1`
      : this.api;

    return this.http.get<Array<{ id: number; nome: string; email: string; tipo: string; ativo: boolean; criado_em: string }>>(url);
  }

  inativar(id: number) {
    return this.http.patch(`${this.api}${id}/inativar/`, {});
  }

  reativar(id: number) {
    return this.http.patch(`${this.api}${id}/reativar/`, {});
  }

}
