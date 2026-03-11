"""
Compat: este modulo era usado para a API.

Agora mantemos as rotas da API em `clientes.api_urls`.
"""

from .api_urls import urlpatterns  # noqa: F401
