
# API Biblioteca — Documentação rápida

Base URL: `http://localhost:3000`

## GET /livros
Lista todos os livros.

**Request**
- Method: GET
- URL: /livros

**Response 200**
```json
[
  {
    "id": "GUID",
    "titulo": "Dom Casmurro",
    "anoPublicacao": 1899,
    "quantidadeExemplares": 5,
    "nomeAutor": "Machado de Assis"
  }
]
