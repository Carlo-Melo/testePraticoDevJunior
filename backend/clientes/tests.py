from django.core.management import call_command
from django.test import TestCase

from .models import Cliente, TipoCliente


class SeedClientesCommandTests(TestCase):
    def test_seed_cria_ao_menos_10_clientes_e_eh_idempotente(self):
        call_command("seed_clientes")
        self.assertGreaterEqual(Cliente.objects.count(), 10)

        call_command("seed_clientes")
        self.assertEqual(Cliente.objects.count(), 10)


class ClienteApiTests(TestCase):
    def setUp(self):
        self.cliente_ativo = Cliente.objects.create(
            nome="Cliente API Ativo",
            email="api.ativo@email.com",
            tipo=TipoCliente.PESSOA_FISICA,
            ativo=True,
        )
        self.cliente_inativo = Cliente.objects.create(
            nome="Cliente API Inativo",
            email="api.inativo@email.com",
            tipo=TipoCliente.PESSOA_FISICA,
            ativo=False,
        )

    def test_api_lista_por_padrao_so_ativos(self):
        response = self.client.get("/api/clientes/")
        self.assertEqual(response.status_code, 200)
        payload = response.json()

        ids = {item["id"] for item in payload}
        self.assertIn(self.cliente_ativo.id, ids)
        self.assertNotIn(self.cliente_inativo.id, ids)

    def test_api_filtro_mostrar_inativos_retorna_todos(self):
        response = self.client.get("/api/clientes/?mostrar_inativos=1")
        self.assertEqual(response.status_code, 200)
        payload = response.json()

        ids = {item["id"] for item in payload}
        self.assertIn(self.cliente_ativo.id, ids)
        self.assertIn(self.cliente_inativo.id, ids)

    def test_api_inativar_e_reativar(self):
        response = self.client.patch(f"/api/clientes/{self.cliente_ativo.id}/inativar/")
        self.assertEqual(response.status_code, 200)
        self.cliente_ativo.refresh_from_db()
        self.assertFalse(self.cliente_ativo.ativo)

        response = self.client.patch(f"/api/clientes/{self.cliente_ativo.id}/reativar/")
        self.assertEqual(response.status_code, 200)
        self.cliente_ativo.refresh_from_db()
        self.assertTrue(self.cliente_ativo.ativo)
