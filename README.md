# 🎮 Game Vault API - Catálogo e Streaming de Jogos

Desafio de projeto focado na criação de um back-end de alta performance para gerenciar um ecossistema de inventário, catálogo e streaming de jogos digitais. A aplicação base original, desenvolvida em JavaScript estrutural, foi totalmente refatorada e evoluída utilizando **TypeScript** sob uma **Arquitetura em Camadas Orientada a Objetos (MVC/MVP)**, implementando padrões de mercado para garantir resiliência, segurança e escalabilidade.

---

## 📌 Origem do Projeto

Este projeto foi construído como parte de um desafio prático de arquitetura Node.js na plataforma **Digital Innovation One (DIO)**. 
O escopo conceitual e os fundamentos de roteamento nativo HTTP foram baseados no repositório oficial da formação:
🔗 [Formação Node.js - Projeto App Flow / Podcast Manager](https://github.com/digitalinnovationone/formacao-nodejs)

---

## 🏗️ Arquitetura e Padrões de Projeto (Design Patterns)

O ecossistema foi estruturado com uma separação rígida de responsabilidades para simular um ambiente corporativo de produção:

```text
src/
├── config/         # Infraestrutura e validação rigorosa do ambiente (.env) via Zod.
├── database/       # Persistência de dados local simulada através de arquivos JSON estáveis.
├── models/         # Definição de contratos (Interfaces) e mapeadores de proteção de dados (DTOs).
├── repositories/   # Camada isolada de acesso a dados (Data Access) com leitura assíncrona orientada a objetos.
├── services/       # Core da aplicação contendo as regras de negócio puras (Casos de Uso e filtros).
├── controllers/    # Gerenciamento de protocolos HTTP, cabeçalhos de resposta (Content-Type) e CORS.
├── routes/         # Roteamento nativo e interceptação de pre-flight de requisições.
└── server.ts       # Inicializador do servidor HTTP nativo do Node.js.

```

### 🛡️ Camada de Proteção de Dados: Padrão DTO & Mappers

Para impedir o vazamento de dados confidenciais de infraestrutura (como o campo `"developer_internal_code"` presente no banco de dados), foi implementado o padrão **DTO (Data Transfer Object)** através de uma classe `GameMapper`. A API filtra de forma estrita o objeto de dados bruto e expõe ao usuário/front-end apenas as propriedades permitidas, elevando o nível de segurança da aplicação.

---

## 🚀 Melhorias de Engenharia e Performance Implementadas

Em comparação com a estrutura síncrona fornecida na base do desafio, esta versão implementa correções severas contra vulnerabilidades ocultas:

1. **I/O Não-Bloqueante (Assincronismo Real):** O uso do método síncrono travado `fs.readFileSync` foi substituído pelo módulo **`fs/promises`** assíncrono. Isso impede o congelamento da thread principal do Node.js, permitindo que a API processe milhares de requisições simultâneas de leitura sem perda de performance.
2. **Motor de Busca Preciso e Seguro:** Eliminou-se a técnica frágil de cortes manuais de strings via `.split()`. Agora, a extração de filtros da Query String utiliza a classe nativa global **`URLSearchParams`**, fornecendo um mapeamento de parâmetros robusto que mitiga falhas de ponteiro nulo (*Null Pointer Exceptions*).
3. **Resiliência Global a Falhas (Graceful Error Handling):** Foram injetados blocos `try/catch` estruturados nas camadas de repositório e controlo. Caso a base de dados JSON esteja ausente ou corrompida, o sistema responde elegantemente com códigos HTTP HTTP apropriados (como `500 Internal Server Error`) sem derrubar a aplicação (*anti-crash*).
4. **Integração Pronta para Front-end (CORS Ativado):** Configuração nativa de cabeçalhos `Access-Control-Allow-Origin: *` e tratamento do método HTTP `OPTIONS` (*pre-flight*), permitindo que a API alimente ecossistemas de terceiros (como painéis em React, Angular, Vue ou Apps Mobile) sem sofrer bloqueios no navegador.

---

## 🛠️ Tecnologias e Configurações Utilizadas

* **Linguagem:** TypeScript (Configuração rígida com `"strict": true` e `"noUncheckedIndexedAccess": true`).
* **Módulos:** ES Modules (`"type": "module"` com resolução de extensões locais explícitas `.js`).
* **Bibliotecas Principais:**
* `zod` (Validação estrita de tipos do ficheiro `.env`).
* `tsup` (Empacotador/Bundler de alto desempenho via esbuild para compilação em produção).
* `tsx` (TypeScript Execute para execução rápida em desenvolvimento).



---

## 🏃 Como Instalar e Rodar o Projeto

1. Certifique-se de possuir o **Node.js** instalado na sua máquina.
2. Clone o repositório e crie o seu ficheiro `.env` na raiz do projeto contendo a porta desejada:
```env
PORT=3333

```


3. Instale todas as dependências locais:
```bash
npm install

```


4. Inicie o servidor em modo de desenvolvimento em tempo de execução:
```bash
npm start

```


5. Para compilar o projeto gerando os ficheiros prontos para produção na pasta `./dist`:
```bash
npm run build

```



---

## 🎯 Endpoints Disponíveis para Teste

Com o servidor rodando em `http://localhost:3333`, você pode consumir os seguintes recursos:


* **Listar Todos os Jogos (LEGO, Indies e AAA):**
* `GET /api/games`


* **Filtrar Jogos Dinamicamente por Gênero:**
* `GET /api/games/search?genre=indie`
* `GET /api/games/search?genre=rpg`
* `GET /api/games/search?genre=aventura`
