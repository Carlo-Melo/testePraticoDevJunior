import { Component, signal, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ClientesService } from './services/clientes';
import { CommonModule } from '@angular/common';
import { finalize } from 'rxjs';

type Cliente = {
  id: number;
  nome: string;
  email: string;
  tipo: string;
  ativo: boolean;
  criado_em: string;
};

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})

export class App implements OnInit {
  clientes = signal<Cliente[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);
  mostrarInativos = signal<boolean>(false);
  private mostrarInativosAtual = false;

  constructor(
    private clientesService: ClientesService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.queryParamMap.subscribe(params => {
      this.mostrarInativosAtual = params.get('mostrar_inativos') === '1';
      this.mostrarInativos.set(this.mostrarInativosAtual);
      this.carregarClientes(this.mostrarInativosAtual);
    });
  }

  carregarClientes(mostrarInativos: boolean) {
    this.loading.set(true);
    this.error.set(null);
    this.clientesService
      .listar(mostrarInativos)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (data) => this.clientes.set(data),
        error: (err) => {
          const status = err?.status ? ` (HTTP ${err.status})` : '';
          this.error.set(
            `Falha ao carregar clientes${status}. Verifique se o backend esta rodando em http://127.0.0.1:8000.`,
          );
          this.clientes.set([]);
        },
      });
  }

  atualizarFiltro(mostrar: boolean) {
    this.router.navigate([], {
      queryParams: { mostrar_inativos: mostrar ? '1' : null },
      queryParamsHandling: 'merge',
    });
  }

  recarregar() {
    this.carregarClientes(this.mostrarInativosAtual);
  }

  inativar(id: number) {
    this.loading.set(true);
    this.clientesService
      .inativar(id)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe(() => {
        this.carregarClientes(this.mostrarInativosAtual);
      });
  }

  reativar(id: number) {
    this.loading.set(true);
    this.clientesService
      .reativar(id)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe(() => {
        this.carregarClientes(this.mostrarInativosAtual);
      });
  }
}
