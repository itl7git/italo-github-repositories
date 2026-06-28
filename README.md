# Italo GitHub Repositories

Aplicação React para buscar usuários do GitHub, visualizar detalhes do perfil, listar repositórios ordenados por estrelas e abrir uma página com os detalhes de um repositório.

## Como Executar Localmente

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Abra no navegador a URL exibida no terminal. Por padrão, o Vite costuma usar:

```txt
http://localhost:5173
```

## Tecnologias e Pacotes

- React
- Vite
- React Router
- Styled Components
- Axios
- TanStack React Query
- React Hook Form
- Zod
- Hookform Resolvers
- Lucide React
- ESLint

## Funcionalidades

- Busca de usuários pela API do GitHub.
- Exibição de avatar, bio, e-mail, seguidores e seguidos.
- Listagem de repositórios do usuário buscado.
- Ordenação dos repositórios por número de estrelas, em ordem crescente ou decrescente.
- Persistência dos filtros na URL com query params.
- Página de detalhes de repositório.
- Link externo para abrir o repositório no GitHub.
