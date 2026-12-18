# Questões Teóricas — Exercício Integrador 03

**1. Responsabilidade de cada camada**

- **Apresentação (Interface):** componentes React + Ant Design (`PessoaFormOO`, `PFForm`, `PJForm`, `EnderecoFormEX`, `TelefoneListOO`, `ListaPessoas`, `VisualizaPessoa`, `MainLayout`). Exibe dados, captura eventos do usuário, valida campos nos formulários e controla o estado visual (`useState`, `useEffect`). Não conhece regras de negócio nem detalhes de armazenamento.
- **Navegação:** React Router DOM (`BrowserRouter`, `Routes`, `Route`, `Navigate`, `Outlet`, `useParams`, `useNavigate`, `useLocation`). Decide qual componente aparece para cada URL (`/cadastrar`, `/listar`, `/visualizar/:tipo/:id`, `/editar/:tipo/:id`), passa parâmetros e faz redirecionamentos, sem recarregar a página (SPA).
- **Domínio:** classes `Pessoa`, `PF`, `PJ`, `Endereco`, `Telefone`, `Titulo` e `IE`. Representam os conceitos do negócio com atributos privados, getters/setters e validações (encapsulamento), herança (`PF`/`PJ` estendem `Pessoa`) e composição (pessoa *tem* endereço, telefones, título/IE).
- **Persistência:** `PFDAOLocal` e `PJDAOLocal` (padrão DAO). Isolam o acesso ao `localStorage`: listar, gerar id, converter objeto ↔ JSON, salvar, atualizar e excluir. Se amanhã o armazenamento virar uma API, só os DAOs mudam.

**2. Por que `toPlain()` e o que acontece com os métodos no `JSON.parse()`?**

Os atributos das classes são privados (`#cpf`, `#nome`...). `JSON.stringify` só serializa propriedades públicas enumeráveis, então um objeto `PF` seria salvo como `{}`. O `toPlain()` lê os dados pelos getters e monta um objeto simples (inclusive objetos aninhados e a lista de telefones) que pode ser serializado. Ao recuperar com `JSON.parse()`, o resultado é apenas um objeto literal: **os métodos, a herança e as validações se perdem** (não é mais uma instância de `PF`/`PJ`). Por isso as telas leem propriedades (`pessoa.nome`) em vez de chamar getters; para voltar a ter objetos de domínio seria preciso reinstanciá-los com os dados.

**3. Como o `PessoaFormOO` distingue cadastro de edição?**

Pelo `useParams()`. Na rota `/cadastrar` não existe o parâmetro `id`; na rota `/editar/:tipo/:id` ele existe. O componente calcula `modoEdicao = Boolean(id)`. Em edição, um `useEffect` busca o registro no DAO e preenche o formulário com `form.setFieldsValue()` (convertendo as datas com `dayjs`); no `onFinish` chama `dao.atualizar(id, pessoa)` em vez de `dao.salvar(pessoa)`. O restante (campos, validações, instanciação dos objetos) é o mesmo.

**4. Diferença entre `filter()` e `find()`**

`filter()` percorre todo o array e devolve **um novo array** com todos os elementos que satisfazem a condição (pode ser vazio) — ideal para a listagem filtrada por nome. `find()` devolve **o primeiro elemento** que satisfaz a condição, ou `undefined` se não houver — ideal para buscar um registro único por `id` na visualização/edição.

**5. Caminho completo de um novo atributo (ex.: `dataNascimento` na PF)**

1. O usuário escolhe a data no `DatePicker` do `PFForm` (campo `name="dataNascimento"`), e o Ant Design guarda um objeto `dayjs` no estado do `Form`.
2. Ao enviar, o `onFinish(values)` do `PessoaFormOO` converte para string (`values.dataNascimento.format("YYYY-MM-DD")`) e chama `pf.setDataNascimento(...)`, que valida e guarda no atributo privado `#dataNascimento`.
3. O `PFDAOLocal.toPlain(pf)` lê `pf.getDataNascimento()` e inclui no objeto simples.
4. `salvar()`/`atualizar()` fazem `JSON.stringify` e gravam na chave `pessoasFisicas` do `localStorage`.
5. Na visualização, `VisualizaPessoa` obtém `tipo` e `id` por `useParams()`, lê o JSON com o DAO, localiza o registro com `find()` e exibe `dayjs(pessoa.dataNascimento).format("DD/MM/YYYY")` em um `Descriptions.Item`. Na edição, o caminho inverso: `dayjs(string)` repõe o valor no `DatePicker`.

O mesmo caminho vale para `profissao` (PF) e para `razaoSocial`, `nomeFantasia` e `dataAbertura` (PJ).

**6. Papel do `<Outlet />` no `MainLayout`**

É o ponto de renderização das rotas filhas. O `MainLayout` define a estrutura fixa (cabeçalho, menu, rodapé) e, no meio, o `<Outlet />` é substituído pelo componente da rota aninhada ativa (formulário, listagem, visualização...). Assim o layout é compartilhado e permanece montado enquanto apenas o conteúdo central muda, sem recarregar a página.
