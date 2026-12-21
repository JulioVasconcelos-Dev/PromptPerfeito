// ==== DADOS: perfis de modelo e cenários ====

const modelProfiles = {
  gpt4: {
    name: "ChatGPT · GPT‑4",
    efficiencyThreshold: 300,
    contextBonus: 0.15,
    verbosityPenalty: 0.05,
    examplesWeight: 1.0,
    longPromptTolerance: "alta",
    notes: "GPT‑4 tolera prompts longos e detalhados, mas ainda se favorece clareza e contexto. Recompensa exemplos bem escolhidos e contexto rico."
  },
  gpt35: {
    name: "ChatGPT · GPT‑3.5",
    efficiencyThreshold: 150,
    contextBonus: 0.05,
    verbosityPenalty: 0.15,
    examplesWeight: 1.2,
    longPromptTolerance: "baixa",
    notes: "GPT‑3.5 tem janela curta e sensível a verbosidade. Prefira prompts curtos, diretos, com poucos exemplos. Prompts longos confundem o modelo e gastam tokens sem melhorar a resposta."
  },
  bigpickle: {
    name: "BigPickle (OpenCode Free)",
    efficiencyThreshold: 220,
    contextBonus: 0.05,
    verbosityPenalty: 0.1,
    examplesWeight: 1.1,
    longPromptTolerance: "media",
    notes: "Modelo gratuito do OpenCode (stealth). Perfil equilibrado: responde melhor com objetivo claro, contexto essencial e formato definido. Não precisa de prompt 'mínimo', mas evita texto solto."
  },
  nemotron35: {
    name: "Nemotron 3.5 · Lightning (free)",
    efficiencyThreshold: 120,
    contextBonus: 0.0,
    verbosityPenalty: 0.2,
    examplesWeight: 1.3,
    longPromptTolerance: "baixa",
    notes: "Versão gratuita do Nemotron, equilibrada mas sensível a contexto grande. Prompts com muitos tokens desperdiçados. Contexto essencial e exemplos claros rendem o melhor."
  },
  nemotron3: {
    name: "Nemotron 3 · Ultra 550B",
    efficiencyThreshold: 400,
    contextBonus: 0.2,
    verbosityPenalty: 0.05,
    examplesWeight: 0.9,
    longPromptTolerance: "alta",
    notes: "Grande modelo de linguagem, tolera prompts extensos e contextos ricos. Pode explorar contextos longos e estruturas complexas, mas a clareza ainda melhora a eficiência."
  }
};

// Cenário → modelo → prompts iniciais (bons e ruins) e template otimizado
const scenarios = {
  "gerar-funcao": {
    name: "Gerar uma função Python",
    topic: "Python",
    contextoBase: "Você é um desenvolvedor Python experiente.",
    tarefa: "Crie uma função que recebe uma lista de números e retorna o maior valor, sem usar max().",
    formato: "Função com assinatura e docstring.",
    promptsRuins: [
      "faça um código em python",
      "faça uma função que acha o maior número de uma lista"
    ],
    template: (model) => `## Contexto
Você é um desenvolvedor Python senior especializado em código limpo e pythonico.

## Tarefa
Crie uma função chamada \`maior_valor\` que recebe uma lista de números (inteiros ou floats) e retorna o maior valor, sem usar a função built-in \`max()\`.

## Restrições
- Retorne apenas a função com docstring (não inclua testes ou chamadas).
- Use type hints completos.
- Docstring deve seguir o padrão NumPy (Google style é opcional).
- A função deve funcionar com listas vazias (retorne None) e com lista de um único elemento.

## Formato de saída
\`\`\`python
def maior_valor(numeros: list[float | int]) -> float | int | None:
    \"\"\"
    Descrição completa em estilo NumPy.
    \`\`\`
`,
    example: `def maior_valor(numeros: list[float | int]) -> float | int | None:\n    \"\"\"\n    Retorna o maior valor de uma lista de números.\n    \n    Parameters\n    ----------\n    numeros : list[float | int]\n        Lista de números (podem ser inteiros ou floats).\n    \n    Returns\n    -------\n    float | int | None\n        O maior valor da lista, ou None se a lista estiver vazia.\n    \"\"\"\n    ...`,
  },
  debugar: {
    name: "Depurar um código",
    topic: "JavaScript",
    contextoBase: "Você está debugando um pequeno script Node.js.",
    tarefa: "O código abaixo dá erro 'TypeError: cannot read property of undefined'. Encontre o problema e retorne o código corrigido.",
    formato: "Código corrigido com explicação da causa.",
    promptsRuins: [
      "meu codigo da erro so conserta",
      "por que meu codigo da erro?"
    ],
    template: (model) => `## Contexto
Você é um engenheiro de software Node.js experiente.

## Código original
\`\`\`javascript
const express = require('express');
const app = express();
app.get('/', (req, res) => {
  const dados = req.body.usuario;
  res.send(dados.nome);
});
app.listen(3000);
\`\`\`

## Tarefa
Identifique o erro que causa "TypeError: cannot read property 'nome' of undefined" e retorne o código corrigido com um comentário curto explicando o problema.

## Restrições
- Retorne apenas o bloco de código JavaScript corrigido (com comentário de uma linha).
- Não altere a lógica de envio da resposta.
- Mantenha a estrutura original o máximo possível.

## Formato
\`\`\`javascript
// comentário curto explicando o erro
codigo corrigido
\`\`\`
`,
  },
  testes: {
    name: "Criar testes automatizados",
    topic: "React",
    contextoBase: "Você está escrevendo testes unitários para um componente React.",
    tarefa: "Crie testes Jest para o componente Button que verifica se ele renderiza o texto passado e se aplica a classe CSS correta.",
    formato: "Arquivo de testes Jest.",
    promptsRuins: [
      "escreva testes para button react",
      "crie testes jest para um componente button"
    ],
    template: (model) => `## Contexto
Você é um desenvolvedor React/Testes experiente usando Jest e React Testing Library.

## Componente (resumo)
\`\`\`jsx
import React from 'react';
import { render, screen } from '@testing-library/react';

const Button = ({ label, className }) => <button className={className}>{label}</button>;

export default Button;
\`\`\`

## Tarefa
Crie um arquivo de testes (__tests__/Button.test.js) que:
1. Renderiza o componente com o texto "Clique aqui".
2. Verifica se o texto "Clique aqui" está no DOM.
3. Verifica se o componente recebe a classe "btn-primary" e que a classe está aplicada.

## Restrições
- Use apenas React Testing Library e Jest (não use Enzyme).
- Não inclua importações desnecessárias.
- O teste deve ser autônomo (não dependa de estado externo).

## Formato
\`\`\`javascript
import { render, screen } from '@testing-library/react';
import Button from '../Button';

describe('Button', () => {
  test('renderiza o texto corretamente', () => {
    // ... seu teste
  });
});
\`\`\`
`,
  },
  refatorar: {
    name: "Refatorar código",
    topic: "TypeScript",
    contextoBase: "Você está refatorando um módulo TypeScript que lida com autenticação.",
    tarefa: "Melhore a legibilidade e mantenha a mesma funcionalidade. Separe responsabilidades e adicione tipos mais precisos.",
    formato: "Código TypeScript refatorado.",
    promptsRuins: [
      "refatore este codigo typescript",
      "melhore esse codigo de autenticação"
    ],
    template: (model) => `## Contexto
Você é um desenvolvedor TypeScript sênior, especializado em arquitetura limpa e tipos robustos.

## Código original
\`\`\`typescript
export function login(user: string, pass: string) {
  if (user === 'admin' && pass === '1234') {
    return { role: 'admin', token: 'abc123' };
  } else {
    return { role: 'user', token: 'def456' };
  }
}
\`\`\`

## Tarefa
Refatore o código acima para:
1. Separar a lógica de verificação de credenciais em uma função pura.
2. Criar um tipo mais específico para o objeto de retorno (use interface ou type alias).
3. Adicionar tratamento de erro para credenciais inválidas (retorne um objeto com erro em vez de undefined).
4. Mantém a mesma funcionalidade externa (assinatura da função login inalterada).

## Restrições
- A função \`login\` deve continuar aceitando (user: string, pass: string) e retornando um objeto.
- Não introduza novos parâmetros públicos.
- Use TypeScript features modernos (intersection types, readonly onde aplicável).

## Formato
\`\`\`typescript
// seu código aqui
\`\`\`
`,
  }
};

// ==== PROMPTS DE REFERÊNCIA (10/10) POR MODELO ====
// Técnicas usadas: persona/role, tarefa clara (verbo), contexto, restrições, formato de saída, exemplos/delimitadores, e tamanho calibrado ao perfil do modelo.

const maxScorePrompts = {
  gpt4: [
    {
      title: "Função Python robusta",
      prompt: "Você é um desenvolvedor Python senior. Contexto: estou criando um utilitário para validar dados de formulário em um projeto backend. Tarefa: crie a função `validar_email(email: str) -> bool` que retorna True se o email for válido e False caso contrário. Restrições: use apenas biblioteca padrão (`re`), não use dependências externas e não inclua testes. Formato de saída: retorne apenas o código Python da função com docstring curta. Exemplo: entrada \"a@b.com\" -> saída True.",
      explanation: "10/10 por combinar papel (senior), contexto de projeto, tarefa com verbo claro, assinatura esperada, restrições explícitas e formato de saída. O exemplo ancora o comportamento esperado (few-shot leve). O prompt é detalhado, mas ainda objetivo — perfil ideal para GPT-4 (tolerância alta a contexto).",
      technique: "Role + Contexto + Tarefa + Restrições + Formato + Exemplo"
    },
    {
      title: "Debug com causa raiz",
      prompt: "Você é um engenheiro JavaScript senior. Contexto: este trecho Node.js falha em produção com `TypeError: Cannot read properties of undefined (reading 'nome')`. Tarefa: identifique a causa raiz e corrija o código. Restrições: mantenha a estrutura original, não mude nomes de variáveis e não adicione bibliotecas. Formato de saída: responda em Markdown com duas seções: `Causa` (1 frase) e `Código corrigido` (bloco ```javascript```).\nCódigo:\n```javascript\napp.get('/', (req,res)=>{ const nome = req.body.user.nome; res.send(nome); });\n```",
      explanation: "10/10 porque delimita o código com ``` (entrada clara), pede diagnóstico + correção (objetivo duplo e explícito) e fixa formato de resposta. Restrições evitam refatoração desnecessária. GPT-4 se beneficia desse contexto completo sem perder precisão.",
      technique: "Delimitadores + Diagnóstico + Restrição de escopo + Formato fixo"
    },
    {
      title: "Refatoração segura",
      prompt: "Você é um desenvolvedor TypeScript senior. Contexto: este módulo de autenticação funciona, mas está difícil de manter. Tarefa: refatore o código para separar validação e geração de token. Restrições: mantenha a assinatura pública `login(user: string, pass: string)`, não adicione dependências e trate credenciais inválidas com retorno de erro tipado. Formato de saída: apenas código TypeScript em bloco ```typescript```, com tipos/interfaces necessários. Código:\n```typescript\nexport function login(user:string, pass:string){ if(user==='admin'&&pass==='1234'){return {ok:true,token:'abc'}} return {ok:true,token:'guest'} }\n```",
      explanation: "10/10 por definir objetivo de refatoração, critérios de qualidade (separação de responsabilidades), restrições de compatibilidade (assinatura pública) e formato único. O código de entrada entre delimitadores reduz ambiguidade. Bom uso da janela maior do GPT-4.",
      technique: "Refactor objetivo + Compatibilidade + Tipagem + Delimitadores"
    },
    {
      title: "SQL com critérios exatos",
      prompt: "Você é um analista SQL. Contexto: banco PostgreSQL com tabela `pedidos(id, cliente_id, total, created_at, status)`. Tarefa: crie uma query que retorne o total vendido por mês em 2025, considerando apenas pedidos com status 'pago'. Restrições: use apenas SQL padrão/PostgreSQL, não use CTE desnecessária e não explique fora do SQL. Formato de saída: apenas a query em bloco ```sql```. Exemplo de coluna esperada: mes, total_vendido.",
      explanation: "10/10 porque especifica esquema (contexto), período, filtro, agregação e formato. As restrições cortam excesso (sem CTE desnecessária/sem texto extra). Exemplo de colunas esperado reduz erro de formato.",
      technique: "Schema + Filtros explícitos + Formato de saída + Exemplo de colunas"
    },
    {
      title: "Plano de testes prático",
      prompt: "Você é um QA engineer senior. Contexto: API REST de cadastro de usuários (POST /users) com campos nome, email e senha. Tarefa: gere 5 casos de teste funcionais. Restrições: cubra sucesso, validação e erro de duplicidade; não inclua testes de performance. Formato de saída: tabela Markdown com colunas Caso, Entrada, Passos, Resultado Esperado. Exemplo de estilo: objetivo claro e passos curtos.",
      explanation: "10/10 por unir persona, contexto do sistema, quantidade exata (5), cobertura obrigatória e formato tabular. O recorte de escopo (sem performance) evita resposta dispersa. GPT-4 lida bem com estrutura e critérios múltiplos.",
      technique: "Cobertura exigida + Quantidade fixa + Formato tabular + Escopo"
    }
  ],
  gpt35: [
    {
      title: "Função curta e direta",
      prompt: "Você é desenvolvedor Python. Tarefa: crie `maior_valor(nums)` que retorne o maior número sem usar `max()`. Restrição: retorne None para lista vazia. Formato: apenas código Python.",
      explanation: "10/10 para GPT-3.5 porque é curto, direto e sem contexto extra. Tem tarefa, restrição e formato. Poucas palavras reduzem perda de foco e custo de tokens.",
      technique: "Tarefa direta + Restrição + Formato (baixo token)"
    },
    {
      title: "Correção pontual",
      prompt: "Corrija este JavaScript. Erro: `undefined` em `req.body.user.nome`. Restrição: mude só o necessário. Formato: código corrigido em ```javascript```.\n```javascript\napp.get('/',(req,res)=>{res.send(req.body.user.nome)})\n```",
      explanation: "10/10 porque entrega entrada, erro, restrição de escopo e formato. Sem explicação longa. Ideal para janela menor do GPT-3.5.",
      technique: "Entrada delimitada + Erro explícito + Escopo mínimo"
    },
    {
      title: "Regex específica",
      prompt: "Tarefa: crie uma regex em JavaScript para validar CEP brasileiro no formato `00000-000`. Restrições: aceite apenas esse formato; não aceite espaços; não explique. Formato: retorne apenas a regex.",
      explanation: "Nota alta porque define tarefa, linguagem, padrão exato, restrições e formato de saída. Prompt curto e sem ambiguidade, bom para GPT-3.5.",
      technique: "Objetivo único + Restrição + Formato rígido"
    },
    {
      title: "Resumo com limite",
      prompt: "Tarefa: resuma o texto abaixo em 3 tópicos. Contexto: reporte de incidente. Restrições: máximo 12 palavras por tópico; não invente fatos. Formato: lista Markdown.\nTexto: \"A API falhou por timeout, o retry agravou a fila e o sistema ficou lento.\"",
      explanation: "Nota alta porque traz tarefa, contexto, limites numéricos e formato. Reduz risco de resposta longa ou inventada.",
      technique: "Limites numéricos + Contexto + Formato"
    },
    {
      title: "JSON estruturado",
      prompt: "Tarefa: extraia nome e email do texto abaixo. Contexto: cadastro de contato. Formato: retorne JSON com chaves `nome` e `email`. Restrição: se faltar dado, use null.\nTexto: \"Contato: Ana Souza, ana@exemplo.com\"",
      explanation: "Nota alta por definir tarefa, contexto, esquema de saída e regra para dado ausente. Fácil de validar.",
      technique: "Schema de saída + Regra de exceção + Contexto"
    }
  ],
  bigpickle: [
    {
      title: "Função clara e objetiva",
      prompt: "Você é desenvolvedor Python. Tarefa: crie a função `maior_valor(nums: list[int]) -> int | None` que retorne o maior número sem usar `max()`. Restrição: se a lista estiver vazia, retorne None. Formato: apenas código Python com docstring curta.",
      explanation: "10/10 para BigPickle (OpenCode free) porque dá papel, tarefa, assinatura, restrição e formato sem encher de contexto. É direto e completo.",
      technique: "Tarefa + Assinatura + Restrição + Formato"
    },
    {
      title: "Correção de bug com escopo",
      prompt: "Você é desenvolvedor Node.js. Corrija este código com erro `Cannot read properties of undefined (reading 'nome')`. Restrição: altere só o necessário. Formato: código corrigido em ```javascript```.\n```javascript\napp.get('/', (req,res)=>{ res.send(req.body.user.nome); });\n```",
      explanation: "10/10 porque inclui contexto mínimo, erro exato, restrição de escopo e formato. Delimitador reduz ambiguidade sem gastar tokens à toa.",
      technique: "Erro explícito + Escopo mínimo + Delimitador"
    },
    {
      title: "Endpoint simples",
      prompt: "Você é desenvolvedor Express. Tarefa: crie a rota `GET /health` que retorna JSON `{ \"status\": \"ok\" }` com status 200. Restrição: sem dependências extras. Formato: apenas código JavaScript.",
      explanation: "10/10 por especificar stack, rota, resposta esperada e restrição. Contrato de saída claro evita resposta vaga.",
      technique: "Contrato de saída + Restrição + Tarefa direta"
    },
    {
      title: "Consulta SQL objetiva",
      prompt: "Você é analista SQL. Contexto: PostgreSQL, tabela `pedidos(id,total,status,created_at)`. Tarefa: somar `total` por mês em 2025 apenas com `status='pago'`. Formato: apenas SQL em ```sql```. Restrição: sem explicação.",
      explanation: "Nota alta porque traz contexto (banco/tabela), tarefa, filtros e formato. Direto e fácil de validar.",
      technique: "Contexto + Parâmetros essenciais + Formato fixo"
    },
    {
      title: "Teste unitário focado",
      prompt: "Você é dev React. Tarefa: crie teste Jest + React Testing Library para verificar que `Button` renderiza o texto 'Salvar'. Restrição: sem Enzyme. Formato: apenas código em ```javascript```.",
      explanation: "10/10 por definir stack, comportamento esperado e restrição. Objetivo pequeno e verificável, bom para modelo gratuito.",
      technique: "Comportamento esperado + Stack + Restrição"
    }
  ],
  nemotron35: [
    {
      title: "API handler claro",
      prompt: "Você é desenvolvedor Node.js. Tarefa: crie um handler Express para `GET /health`. Restrição: responder JSON `{ \"status\": \"ok\" }` com status 200. Formato: apenas código JavaScript.",
      explanation: "10/10 para Nemotron 3.5 por contexto essencial (Node/Express), tarefa clara e saída exata. Curto, mas completo.",
      technique: "Contexto essencial + Contrato de saída + Brevidade"
    },
    {
      title: "Validação com regra",
      prompt: "Você é desenvolvedor Python. Crie `validar_idade(idade)` que retorne True se idade for inteiro entre 18 e 120. Restrições: sem libs externas; retorne False para inválido. Formato: só código.",
      explanation: "10/10 porque define regra de negócio, limites, restrição e formato. Sem excesso de texto, o que favorece este modelo.",
      technique: "Regra de negócio + Limites + Restrição"
    },
    {
      title: "Refatoração pequena",
      prompt: "Refatore este JS para legibilidade. Restrição: manter comportamento. Formato: só código.\n```javascript\nfunction calc(a,b){if(a==null||b==null){return 0}else{return a+b}}\n```",
      explanation: "10/10 por usar delimitador de código, objetivo claro e restrição de comportamento. O tamanho controlado evita desperdício de tokens.",
      technique: "Delimitador + Objetivo + Preservação de comportamento"
    },
    {
      title: "Consulta SQL objetiva",
      prompt: "Você é analista SQL. Contexto: tabela `users(id,email,ativo)`. Tarefa: listar `id` e `email` dos usuários ativos. Restrição: apenas SQL, sem explicação. Formato: bloco ```sql```.",
      explanation: "Nota alta por combinar papel, contexto, tarefa e formato. Instrução direta reduz ambiguidade.",
      technique: "Papel + Contexto + Tarefa + Formato"
    },
    {
      title: "Teste com critério",
      prompt: "Você é dev React. Crie teste Jest/RTL para Button renderizar 'Salvar'. Restrição: sem Enzyme, só RTL+Jest. Formato: código em ```javascript```.",
      explanation: "10/10 porque especifica stack, comportamento esperado e restrição de ferramenta. Prompt curto e verificável.",
      technique: "Stack definida + Comportamento esperado + Restrição"
    }
  ],
  nemotron3: [
    {
      title: "Design de função com contrato",
      prompt: "Você é um desenvolvedor Python senior. Contexto: serviço de ETL que precisa normalizar nomes de usuários. Tarefa: crie `normalizar_nome(nome: str) -> str` removendo espaços extras e capitalizando corretamente. Restrições: use apenas stdlib, trate string vazia retornando string vazia, não inclua testes. Formato: apenas código Python com docstring curta. Exemplo: \"  maria   silva \" -> \"Maria Silva\".",
      explanation: "10/10 porque combina papel, contexto, contrato da função, restrições, formato e exemplo. Nemotron 3 suporta bem esse nível de detalhe sem perder foco.",
      technique: "Contrato + Contexto + Exemplo + Restrições"
    },
    {
      title: "Debug estruturado",
      prompt: "Você é engenheiro Node.js senior. Contexto: endpoint Express retorna 500 intermitente. Tarefa: analise o código, explique a causa provável e proponha correção. Restrições: não alterar contrato HTTP; manter resposta JSON. Formato: Markdown com `Causa`, `Correção`, `Código` (```javascript```). Código:\n```javascript\napp.post('/user',(req,res)=>{ const age = req.body.age; res.json({ok:true,age:age.toString()}); })\n```",
      explanation: "10/10 por pedir análise estruturada com formato fixo e restrições de compatibilidade. Delimitadores isolam o código. Aproveita boa capacidade de contexto do Nemotron 3.",
      technique: "Análise estruturada + Compatibilidade + Delimitadores"
    },
    {
      title: "Refatoração com critérios",
      prompt: "Você é desenvolvedor TypeScript senior. Contexto: módulo de preços com lógica duplicada. Tarefa: refatore para funções puras pequenas. Restrições: manter API pública `calcularTotal(items, cupom)`, sem dependências novas, adicionar tipos explícitos. Formato: apenas código TypeScript em ```typescript```. Critério: reduzir duplicação e manter comportamento.",
      explanation: "10/10 por explicitar objetivo, restrições, API estável e critério de sucesso. Instrução rica, mas clara — adequada para modelo com janela maior.",
      technique: "Critério de qualidade + API estável + Tipagem"
    },
    {
      title: "Consulta analítica",
      prompt: "Você é analista de dados SQL. Contexto: PostgreSQL, tabela `vendas(id, vendedor, valor, created_at)`. Tarefa: gerar query com total vendido por vendedor no mês atual. Restrições: usar apenas SQL, incluir vendedores sem venda como 0, não usar comentários. Formato: bloco ```sql```.",
      explanation: "10/10 por incluir contexto de schema, janela temporal, regra de negócio (incluir zeros) e formato. A restrição evita ruído na saída.",
      technique: "Schema + Regra de negócio + Saída limpa"
    },
    {
      title: "Testes de componente",
      prompt: "Você é QA/dev React senior. Contexto: componente `LoginForm` com inputs email/senha e botão Entrar. Tarefa: criar 4 testes Jest + React Testing Library. Restrições: cobrir renderização, validação de campo vazio, submit válido e desabilitar botão no envio; sem Enzyme. Formato: código em ```javascript```.",
      explanation: "10/10 por definir quantidade, casos obrigatórios, stack e restrições. O contexto do componente orienta testes relevantes. Bom uso de detalhe para Nemotron 3.",
      technique: "Casos obrigatórios + Quantidade + Stack + Restrições"
    }
  ]
};

// ==== CRITÉRIOS DE AVALIAÇÃO ====

const criteria = [
  { id: 'clareza', name: 'Clareza do objetivo', weight: 0.20 },
  { id: 'contexto', name: 'Contexto informado', weight: 0.12 },
  { id: 'formato', name: 'Formato de saída', weight: 0.18 },
  { id: 'restricoes', name: 'Restrições/parâmetros', weight: 0.10 },
  { id: 'exemplos', name: 'Exemplos (few-shot)', weight: 0.10 },
  { id: 'persona', name: 'Papel/persona', weight: 0.08 },
  { id: 'tom', name: 'Tom/estilo', weight: 0.07 },
  { id: 'eficiencia', name: 'Eficiência de tokens', weight: 0.15 }
];

// ==== HELPERS DE AVALIAÇÃO ====

function countWords(text) {
  if (!text || text.trim() === '') return 0;
  return text.trim().split(/\s+/).length;
}

function hasMeaningfulSignal(lower, prompt) {
  const signals = [
    /\b(crie|criar|gere|gerar|escreva|escrever|liste|listar|explique|explicar|corrij|refator|implemente|adicione|remova|otimize|melhore|traduza|resuma|analise|compare|calcule|valide|teste|descreva|faça|faca)\b/,
    /\b(funcao|função|codigo|código|api|sql|html|css|javascript|typescript|python|java|json|bug|erro|classe|endpoint|pagina|página|arquivo|banco|tabela|dados|lista|texto|prompt|modelo|app|site|componente|botao|botão|layout|senha|login|email|usuário|usuario)\b/,
    /```|[{[\]<>]|=>|:=|\b(select|insert|update|delete|from|where|return|function|const|let|var|def|class|import)\b/,
    /\b(contexto|tarefa|formato|restri|exemplo|você é|voce e|atue como)\b/
  ];
  return signals.some(r => r.test(lower));
}

function gibberishRatio(text) {
  const tokens = (text.toLowerCase().match(/[a-záàâãéêíóôõúç0-9_-]+/gi) || []);
  if (tokens.length === 0) return 1;
  let bad = 0;
  for (const t of tokens) {
    const letters = t.replace(/[^a-záàâãéêíóôõúç]/gi, '');
    if (!letters) { bad++; continue; }
    const hasVowel = /[aeiouáàâãéêíóôõú]/i.test(letters);
    const hasConsonant = /[bcdfghjklmnpqrstvwxyzç]/i.test(letters);
    const longConsonantRun = /[bcdfghjklmnpqrstvwxyzç]{5,}/i.test(letters);
    const repeated = /(.)\1{3,}/i.test(letters);
    const shortNoise = letters.length <= 2 && tokens.length > 4;
    if ((!hasVowel && letters.length > 2) || (!hasConsonant && letters.length > 3) || longConsonantRun || repeated || shortNoise) bad++;
  }
  return bad / tokens.length;
}

function analyzePrompt(prompt) {
  const lower = prompt.toLowerCase();
  const wc = countWords(prompt);

  // clareza: verbo de ação + objetivo + largura mínima
  let clareza = 0;
  const actionVerbs = ['crie', 'criar', 'gere', 'gerar', 'escreva', 'escrever', 'refatore', 'refatorar', 'depure', 'depurar', 'implemente', 'implementar', 'adicione', 'adicionar', 'remova', 'remover', 'corrija', 'corrigir', 'otimize', 'otimizar', 'analise', 'analisar', 'liste', 'listar', 'explique', 'explicar', 'melhore', 'melhorar', 'resuma', 'resumir', 'traduza', 'traduzir', 'valide', 'validar', 'teste', 'testar', 'descreva', 'descrever', 'extraia', 'extrair', 'compare', 'comparar', 'calcule', 'calcular', 'identifique', 'identificar'];
  if (actionVerbs.some(v => lower.startsWith(v) || lower.includes(' ' + v + ' ') || lower.includes('tarefa: ' + v) || lower.includes('tarefa:' + v) || lower.includes('\n' + v + ' '))) clareza += 4;
  if (/\b(tarefa|objetivo)\s*:/.test(lower)) clareza += 1;
  if (wc >= 8) clareza += 3;
  if (wc >= 15) clareza += 2;
  clareza = Math.min(10, clareza);

  // contexto: palavras-chave de fundo
  let contexto = 0;
  const ctxKeywords = ['contexto', 'background', 'projeto', 'usuario', 'usuário', 'aplicacao', 'aplicação', 'sistema', 'já temos', 'ja temos', 'já existe', 'ja existe', 'existente', 'framework', 'banco', 'tabela', 'api', 'app', 'endpoint', 'código', 'codigo', 'arquivo'];
  if (ctxKeywords.some(k => lower.includes(k))) contexto += 6;
  if (/\bcontexto\s*:/.test(lower)) contexto += 1;
  if (wc >= 12) contexto += 2;
  if (/```/.test(prompt)) contexto += 1;
  contexto = Math.min(10, contexto);

  // formato: palavras-chave de formato + uso de delimitadores
  let formato = 0;
  const fmtKeywords = ['json', 'markdown', 'lista', 'tabela', 'função', 'funcao', 'classe', 'código', 'codigo', 'retorno', 'saída', 'saida', 'output', 'formato', '```', 'bloco'];
  const hasDelimiters = /```/.test(prompt);
  if (fmtKeywords.some(k => lower.includes(k))) formato += 5;
  if (hasDelimiters) formato += 3;
  if (/\b(formato|saída|saida|output|retorne|retornar|responda)\b/.test(lower)) formato += 2;
  if (/\b(apenas|somente|só|so)\b/.test(lower)) formato += 1;
  formato = Math.min(10, formato);

  // restrições: palavras de limite/proibido
  let restricoes = 0;
  const resKeywords = ['no máximo', 'limite', 'não use', 'nao use', 'evite', 'apenas', 'somente', 'sem ', 'só ', 'restrição', 'restricoes', 'não altere', 'nao altere', 'não mude', 'nao mude', 'não reescreva', 'nao reescreva', 'mantenha', 'não inclua', 'nao inclua'];
  if (resKeywords.some(k => lower.includes(k))) restricoes += 6;
  const restrCount = (lower.match(/(não|nao)\s+\w+/g) || []).length;
  if (restrCount >= 1) restricoes += 1;
  if (restrCount >= 2) restricoes += 1;
  if (/\brestr/i.test(lower)) restricoes += 1;
  restricoes = Math.min(10, restricoes);

  // exemplos: few-shot / especificação concreta (opcional; ausência não derruba)
  let exemplos = 3; // neutro
  const exKeywords = ['exemplo', 'por exemplo', 'dado:', 'input:', 'output:', 'entrada:', 'saída:', 'saida:'];
  if (exKeywords.some(k => lower.includes(k))) exemplos += 5;
  if (hasDelimiters) exemplos += 1; // código/bloco funciona como especificação concreta
  if (/"[^"]+"|'[^']+'|`[^`]+`/.test(prompt)) exemplos += 1; // valores concretos
  exemplos = Math.min(10, exemplos);

  // persona (útil no início; opcional durante projeto)
  let persona = 3; // neutro
  const perKeywords = ['você é', 'voce e', 'atue como', 'aja como', 'seja um', 'especialista', 'expert', 'senior', 'desenvolvedor', 'engenheiro', 'analista', 'dba', 'qa'];
  if (perKeywords.some(k => lower.includes(k))) persona += 5;
  if (/atu(e|a) como|você é|voce e/.test(lower)) persona += 2;
  persona = Math.min(10, persona);

  // tom (neutro/profissional implícito conta parcialmente)
  let tom = 0;
  const tomKeywords = ['tom', 'estilo', 'profissional', 'casual', 'direto', 'formal', 'objetivo', 'técnico', 'tecnico'];
  if (tomKeywords.some(k => lower.includes(k))) tom += 7;
  else if (wc >= 10) tom += 5; // instrução clara sem tom explícito
  tom = Math.min(10, tom);

  // eficiência: penaliza muito curto e muito longo
  let eficiencia = 10;
  if (wc < 5) eficiencia = 3;
  else if (wc > 300) eficiencia = Math.max(0, 10 - Math.floor((wc - 300) / 30));
  else eficiencia = 10; // faixa ótima

  const signal = hasMeaningfulSignal(lower, prompt);
  const gibberish = gibberishRatio(prompt);

  return {
    clareza, contexto, formato, restricoes, exemplos, persona, tom, eficiencia,
    wordCount: wc, signal, gibberish
  };
}

// ==== APLICA PERFIL DO MODELO ====

function applyModelProfile(analysis, modelId) {
  const prof = modelProfiles[modelId] || modelProfiles.gpt35;
  let score = 0;
  let totalWeight = 0;

  // Calcula contribuo ponderado
  const weights = {
    clareza: 0.20,
    contexto: 0.12,
    formato: 0.18,
    restricoes: 0.10,
    exemplos: 0.10,
    persona: 0.08,
    tom: 0.07,
    eficiencia: 0.15
  };

  // Bônus/penalidades por modelo
  const model = modelProfiles[modelId];
  let efficiencyAdjust = 0;

  // Eficiência: penaliza prompts longos conforme tolerância do modelo
  if (model.longPromptTolerance === 'muito-baixa' && analysis.wordCount > prof.efficiencyThreshold) {
    efficiencyAdjust = -3;
  } else if (model.longPromptTolerance === 'baixa' && analysis.wordCount > prof.efficiencyThreshold) {
    efficiencyAdjust = -2;
  } else if (model.longPromptTolerance === 'media' && analysis.wordCount > prof.efficiencyThreshold) {
    efficiencyAdjust = -1;
  } else if (model.longPromptTolerance === 'alta' && analysis.wordCount > prof.efficiencyThreshold * 1.5) {
    efficiencyAdjust = -1;
  }

  // Contexto bonus
  let contextAdjust = 0;
  if (model.contextBonus > 0 && analysis.contexto >= 7) {
    contextAdjust = model.contextBonus * 2;
  }

  // Aplica pesos + ajustes
  const contributions = {
    clareza: analysis.clareza * weights.clareza,
    contexto: (analysis.contexto + contextAdjust) * weights.contexto,
    formato: analysis.formato * weights.formato,
    restricoes: analysis.restricoes * weights.restricoes,
    exemplos: (analysis.exemplos * model.examplesWeight) * weights.exemplos,
    persona: analysis.persona * weights.persona,
    tom: analysis.tom * weights.tom,
    eficiencia: Math.max(0, analysis.eficiencia + efficiencyAdjust) * weights.eficiencia
  };

  for (const k of Object.keys(contributions)) {
    score += contributions[k];
    totalWeight += weights[k];
  }

  let finalScore = Math.round(score / totalWeight);

  // bônus de completude (prompt bem especificado)
  const core = [analysis.clareza, analysis.contexto, analysis.formato, analysis.restricoes];
  const strongCore = core.filter(v => v >= 7).length;
  if (strongCore >= 3 && analysis.clareza >= 7 && analysis.formato >= 7) finalScore += 1;
  if (strongCore === 4 && analysis.eficiencia >= 8) finalScore += 1;
  finalScore = Math.min(10, finalScore);

  // Proteção contra falso positivo (texto sem sentido / sem intenção de prompt)
  const gib = analysis.gibberish || 0;
  const sig = !!analysis.signal;
  if (!sig && gib >= 0.35) {
    finalScore = Math.min(finalScore, 1);
  } else if (!sig && analysis.wordCount >= 4) {
    finalScore = Math.min(finalScore, 2);
  } else if (gib >= 0.5) {
    finalScore = Math.min(finalScore, 2);
  }

  return { score: finalScore, modelNotes: prof.notes, efficiencyAdjust, contextAdjust };
}

// ==== Verificar prompt máximoScore ====

function verifyMaxScorePrompt(prompt, modelId) {
  const analysis = analyzePrompt(prompt);
  const { score } = applyModelProfile(analysis, modelId);
  return score === 10;
}

// ==== SUGESTÕES POR MOMENTO DO PROJETO ====
// Técnica: no início define papel, contexto, stack, restrições e formato. Durante o projeto, evita repetir contexto já estabelecido e foca no delta (mudança pedida), arquivos afetados, critério de aceite e formato.

const phaseGuidance = {
  inicio: "Início do projeto: defina papel, contexto/stack, objetivo, restrições e formato de saída. Inclua exemplo quando ajudar. O modelo ainda não tem contexto.",
  durante: "Durante o projeto: não repita persona/contexto longo. Diga o estado atual, a mudança desejada (delta), arquivos/trechos afetados, restrições e critério de aceite/formato."
};

function getSuggestedPrompt(phase, modelId, scenarioKey) {
  const byModel = {
    gpt4: {
      inicio: "Você é um desenvolvedor senior em JavaScript. Contexto: vou iniciar um app web estático (HTML/CSS/JS) para organizar tarefas. Tarefa: crie a estrutura inicial com lista de tarefas, campo de input e botão adicionar. Restrições: sem frameworks, código simples e acessível. Formato: retorne arquivos separados em blocos ```html```, ```css``` e ```javascript```.",
      durante: "Contexto: o app de tarefas (HTML/CSS/JS) já existe com adicionar/listar tarefas. Tarefa: adicione persistência no localStorage. Restrições: não reescreva o projeto inteiro; altere só o necessário; mantenha nomes atuais. Formato: mostre apenas o diff/código alterado em ```javascript```."
    },
    gpt35: {
      inicio: "Você é dev JS. Tarefa: crie app de tarefas em HTML/CSS/JS com input, botão adicionar e lista. Restrição: sem framework. Formato: código separado.",
      durante: "No app de tarefas atual (HTML/CSS/JS), adicione localStorage. Restrição: mudar só o necessário. Formato: só JS alterado."
    },
    bigpickle: {
      inicio: "Dev JS. Crie app tarefas HTML/CSS/JS: input + botão adicionar + lista. Sem framework. Código separado.",
      durante: "App tarefas já existe. Adicione localStorage. Mude só o necessário. Só JS alterado."
    },
    nemotron35: {
      inicio: "Você é dev web. Crie um app de tarefas em HTML/CSS/JS com input, botão adicionar e lista. Restrição: sem framework. Formato: HTML, CSS e JS separados.",
      durante: "Contexto: app de tarefas já existe. Tarefa: adicionar localStorage para salvar tarefas. Restrição: alterar só o necessário. Formato: código JS alterado."
    },
    nemotron3: {
      inicio: "Você é um desenvolvedor web senior. Contexto: projeto novo, app estático de tarefas. Tarefa: criar estrutura inicial com input, botão adicionar, listar e remover tarefas. Restrições: sem frameworks, acessível, código claro. Formato: retorne HTML, CSS e JS em blocos separados com nomes de arquivo.",
      durante: "Contexto: o app estático de tarefas já tem adicionar/listar/remover. Tarefa: adicionar persistência em localStorage e restaurar ao carregar. Restrições: preservar funções existentes, mudar só o necessário, sem libs. Formato: mostre apenas trechos alterados por arquivo."
    }
  };
  const m = byModel[modelId] || byModel.gpt35;
  return m[phase] || m.inicio;
}

// ==== RENDERIZAÇÃO ====

document.addEventListener('DOMContentLoaded', () => {
  // Popula cenários
  const scenarioSelect = document.getElementById('scenarioSelect');
  const scenarioKeys = Object.keys(scenarios);
  scenarioKeys.forEach(k => {
    const s = scenarios[k];
    const opt = document.createElement('option');
    opt.value = k;
    opt.textContent = s.name;
    scenarioSelect.appendChild(opt);
  });

  // Atualiza nota do modelo ao mudar
  const modelSelect = document.getElementById('modelSelect');
  modelSelect.addEventListener('change', () => {
    const mid = modelSelect.value;
    // Nota informativa sobre o modelo
    const notes = modelProfiles[mid].notes;
    // Pode-se estender para mostrar nota info aqui se desejar
  });

  // Elementos do DOM
  const btnEvaluate = document.getElementById('btnEvaluate');
  const userPrompt = document.getElementById('userPrompt');
  const tokenCount = document.getElementById('tokenCount');
  const evaluator = document.getElementById('evaluator');
  const results = document.getElementById('results');
  const challenge = document.getElementById('challenge');
  const maxPromptsGrid = document.getElementById('maxPromptsGrid');
  const scenarioSelectEl = document.getElementById('scenarioSelect');
  const feedbackList = document.getElementById('feedbackList');
  const scoreNum = document.getElementById('scoreNum');
  const scoreRing = document.getElementById('scoreRing');
  const scoreBar = document.getElementById('scoreBar');
  const gradeBars = document.getElementById('gradeBars');
  const modelAdapted = document.getElementById('modelAdapted');
  const suggestedPrompt = document.getElementById('suggestedPrompt');
  const copySuggested = document.getElementById('copySuggested');
  const diffNote = document.getElementById('diffNote');
  const btnEditPrompt = document.getElementById('btnEditPrompt');

  // Mostrar avaliador ao carregar
  evaluator.style.display = 'block';
  results.style.display = 'none';
  challenge.style.display = 'none';

  // Função para avaliar o prompt
  function evaluatePrompt() {
    const prompt = userPrompt.value.trim();
    const modelId = modelSelect.value;
    if (!prompt) { alert('Digite um prompt primeiro.'); return; }

    const analysis = analyzePrompt(prompt);
    let { score, modelNotes, efficiencyAdjust } = applyModelProfile(analysis, modelId);

    // Penalidade de relevância no modo desafio
    let relevanceWarning = '';
    const challengeVisible = challenge.style.display === 'block';
    if (challengeVisible && currentChallengeKey && scenarios[currentChallengeKey]) {
      const s = scenarios[currentChallengeKey];
      const lowerPrompt = prompt.toLowerCase();
      const topicHints = {
        'gerar-funcao': { strong: ['python', 'função', 'funcao', 'def ', 'lista'], soft: ['número', 'numero', 'maior', 'max', 'array'] },
        'debugar': { strong: ['javascript', 'node', 'express', 'req', 'res', 'endpoint'], soft: ['erro', 'bug', 'undefined', 'corrig', 'middleware'] },
        'testes': { strong: ['jest', 'react testing library', 'rtl', 'render', 'button', 'botão', 'botao', 'component', 'react'], soft: ['teste', 'testes', 'test', 'tests', 'screen', 'click'] },
        'refatorar': { strong: ['typescript', 'login', 'auth', 'autentica'], soft: ['refator', 'tipo', 'interface', 'any'] }
      };
      const cfg = topicHints[currentChallengeKey] || { strong: [s.topic.toLowerCase()], soft: [] };
      const has = (h) => {
        const needle = h.toLowerCase();
        if (/^[a-z0-9_ ]+$/.test(needle)) {
          const re = new RegExp('\\b' + needle.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
          return re.test(lowerPrompt);
        }
        return lowerPrompt.includes(needle);
      };
      const strongMatches = cfg.strong.filter(has).length;
      const softMatches = cfg.soft.filter(has).length;
      const total = strongMatches + softMatches;
      if (strongMatches === 0 && total <= 1) {
        score = Math.min(score, 3);
        relevanceWarning = 'Aviso: seu prompt não parece resolver o desafio/cenário atual. Um bom prompt também precisa ser relevante para o problema pedido.';
      } else if (strongMatches === 0) {
        score = Math.min(score, 7);
        relevanceWarning = 'Aviso: seu prompt está pouco conectado ao desafio atual. Inclua termos e objetivo do cenário pedido.';
      }
    }

    // Exibir resultado
    scoreNum.textContent = score;
    if (scoreBar) scoreBar.style.width = `${score * 10}%`;
    if (scoreRing) scoreRing.setAttribute('data-score', String(score));

    // bars
    const barsHtml = Array.from({length: 10}, (_,i) => `<div class="grade-bar ${i < score ? 'filled' : ''}"></div>`).join('');
    gradeBars.innerHTML = barsHtml;

    // feedback list
    feedbackList.innerHTML = '';
    const lowSignal = (!analysis.signal && (analysis.gibberish >= 0.35 || analysis.wordCount >= 4)) || (analysis.gibberish >= 0.5);
    if (lowSignal) {
      const li = document.createElement('li');
      li.textContent = 'Aviso: o texto parece sem objetivo claro ou sem sentido. Escreva um pedido real (o que você quer + contexto + formato).';
      li.style.color = '#fca5a5';
      feedbackList.appendChild(li);
    }
    if (relevanceWarning) {
      const li = document.createElement('li');
      li.textContent = relevanceWarning;
      li.style.color = '#fca5a5';
      feedbackList.appendChild(li);
    }
    criteria.forEach(c => {
      const li = document.createElement('li');
      const scoreVal = analysis[c.id] || 0;
      li.textContent = `${c.name}: ${scoreVal}/10`;
      feedbackList.appendChild(li);
    });

    // nota adaptada
    modelAdapted.textContent = `Notas adaptadas ao modelo "${modelProfiles[modelId].name}": ${modelNotes}`;

    // prompt sugerido (baseado no momento do projeto + modelo)
    const phase = document.getElementById('projectPhase').value;
    suggestedPrompt.textContent = getSuggestedPrompt(phase, modelId, scenarioSelectEl.value);

    // mostrar resultados mantendo o avaliador visível (permite editar e reavaliar)
    evaluator.style.display = 'block';
    results.style.display = 'block';
    results.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // contagem de palavras
    tokenCount.textContent = `${countWords(prompt)} palavras`;
  }

  btnEvaluate.addEventListener('click', evaluatePrompt);

  // Atualizar contador de palavras ao digitar
  userPrompt.addEventListener('input', () => {
    tokenCount.textContent = `${countWords(userPrompt.value)} palavras`;
  });

  // Avaliar também ao pressionar Ctrl+Enter
  userPrompt.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      evaluatePrompt();
    }
  });

  // Copiar prompt sugerido
  copySuggested.addEventListener('click', () => {
    const txt = suggestedPrompt.textContent;
    navigator.clipboard.writeText(txt).then(() => alert('Prompt copiado!'));
  });

  // Voltar para editar prompt
  btnEditPrompt.addEventListener('click', () => {
    evaluator.style.display = 'block';
    challenge.style.display = 'none';
    userPrompt.focus();
    evaluator.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Novo desafio
  let currentChallengeKey = null;
  const newChallengeBtn = document.getElementById('newChallenge');
  newChallengeBtn.addEventListener('click', () => {
    const keys = Object.keys(scenarios);
    const randKey = keys[Math.floor(Math.random() * keys.length)];
    currentChallengeKey = randKey;
    const s = scenarios[randKey];

    const ruindx = Math.floor(Math.random() * s.promptsRuins.length);
    const originalPrompt = s.promptsRuins[ruindx];
    const beforeScore = Math.max(2, Math.min(5, 3 + Math.floor(Math.random()*2))); // 3-5

    document.getElementById('beforePrompt').textContent = originalPrompt;
    document.getElementById('beforeScore').textContent = beforeScore;

    // Mudar para modo desafio
    evaluator.style.display = 'block';
    challenge.style.display = 'block';
    results.style.display = 'none';

    // Limpar campo
    userPrompt.value = '';
    tokenCount.textContent = '0 palavras';
  });

  // Momento do projeto (início x durante)
  const projectPhase = document.getElementById('projectPhase');
  const phaseHint = document.getElementById('phaseHint');
  function updatePhaseHint() {
    const p = projectPhase.value || 'inicio';
    phaseHint.textContent = phaseGuidance[p] || '';
    userPrompt.placeholder = p === 'inicio'
      ? 'Início do projeto: descreva papel, contexto/stack, objetivo, restrições e formato...'
      : 'Durante o projeto: descreva o estado atual, a mudança desejada, arquivos afetados, restrições e formato...';
  }
  projectPhase.addEventListener('change', () => {
    updatePhaseHint();
    // atualiza sugestão visível se resultados já estiverem abertos
    if (results.style.display === 'block') {
      suggestedPrompt.textContent = getSuggestedPrompt(projectPhase.value, modelSelect.value, scenarioSelectEl.value);
    }
  });
  updatePhaseHint();

  // Botões de modo (voltar ao avaliador / desafio)
  const modeEvaluate = document.getElementById('modeEvaluate');
  const modeChallenge = document.getElementById('modeChallenge');
  const modeLearn = document.getElementById('modeLearn');
  function setMode(mode){
    [modeEvaluate,modeChallenge,modeLearn].forEach(b=>b.classList.remove('active'));
    if(mode==='evaluate'){ modeEvaluate.classList.add('active'); evaluator.style.display='block'; challenge.style.display='none'; currentChallengeKey = null; }
    if(mode==='challenge'){ modeChallenge.classList.add('active'); evaluator.style.display='block'; challenge.style.display='block'; results.style.display='none'; }
    if(mode==='learn'){ modeLearn.classList.add('active'); document.getElementById('maxPrompts').scrollIntoView({behavior:'smooth'}); }
  }
  modeEvaluate.addEventListener('click', ()=>setMode('evaluate'));
  modeChallenge.addEventListener('click', ()=>{ newChallengeBtn.click(); setMode('challenge'); });
  modeLearn.addEventListener('click', ()=>setMode('learn'));

  // Inicializar: mostrar modelo notes no console ou pode remover
  modelSelect.dispatchEvent(new Event('change'));

  // Renderizar prompts de referência 10/10 (5 por modelo, com abas)
  const maxPromptTabs = document.getElementById('maxPromptTabs');
  const modelDisplayNames = {
    gpt4: "GPT-4",
    gpt35: "GPT-3.5",
    bigpickle: "BigPickle",
    nemotron35: "Nemotron 3.5",
    nemotron3: "Nemotron 3"
  };
  const modelOrder = ['gpt4', 'gpt35', 'bigpickle', 'nemotron35', 'nemotron3'];
  let activeMaxModel = modelSelect.value || 'gpt4';

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderMaxPromptTabs() {
    maxPromptTabs.innerHTML = modelOrder.map(id => {
      const active = id === activeMaxModel ? 'active' : '';
      return `<button class="max-prompt-tab ${active}" data-model="${id}" type="button">${modelDisplayNames[id]}</button>`;
    }).join('');
    maxPromptTabs.querySelectorAll('.max-prompt-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        activeMaxModel = btn.dataset.model;
        renderMaxPromptTabs();
        renderMaxPrompts();
      });
    });
  }

  function renderMaxPrompts() {
    const list = maxScorePrompts[activeMaxModel] || [];
    maxPromptsGrid.innerHTML = list.map((item, idx) => `
      <div class="max-prompt-card">
        <div class="max-prompt-model">${modelDisplayNames[activeMaxModel]} · Prompt ${idx + 1}</div>
        <div class="max-prompt-score">${escapeHtml(item.title)} · <strong>Referência alta</strong></div>
        <div class="max-prompt-box">
          <p class="max-prompt-text">${escapeHtml(item.prompt)}</p>
          <div class="max-prompt-explanation">
            <strong>Por que funciona bem:</strong> ${escapeHtml(item.explanation)}
            <div class="max-prompt-tech">Técnica: ${escapeHtml(item.technique || '')}</div>
          </div>
        </div>
      </div>
    `).join('');
  }

  // Sincroniza aba de referência com o modelo selecionado no topo
  modelSelect.addEventListener('change', () => {
    activeMaxModel = modelSelect.value;
    renderMaxPromptTabs();
    renderMaxPrompts();
  });


  // ==== JOGO: 10 FASES ====
  const gameLevels = [
    {
      title: 'Fase 1 · Landing page (início)',
      phase: 'inicio',
    topic: {"strong":["landing","pagina","página","finanças","financas","financeiro"],"soft":["html","css","botão","botao","começar","comecar","título","titulo","app","site","descrição","descricao"]},
      brief: 'Projeto novo: você precisa criar uma landing page simples para um app de finanças pessoais.\nEntrega esperada: HTML/CSS básico com título, descrição curta e botão "Começar".',
      must: ['papel/persona', 'contexto do projeto', 'formato de saída'],
      solution: 'Você é um desenvolvedor front-end senior. Contexto: projeto novo de um app de finanças pessoais, site estático em HTML/CSS. Tarefa: crie uma landing page com título, descrição curta do produto e botão "Começar". Restrições: sem frameworks, layout responsivo simples, código acessível (labels/semântica). Formato de saída: retorne dois blocos separados ```html``` e ```css```.'
    },
    {
      title: 'Fase 2 · Endpoint de cadastro (início)',
      phase: 'inicio',
    topic: {"strong":["endpoint","/users","cadastro","usuário","usuario","post"],"soft":["express","node","api","nome","email","201","json","rest"]},
      brief: 'Projeto novo: API Node.js/Express para cadastro de usuários.\nEntrega esperada: endpoint POST /users que recebe nome e email e retorna 201.',
      must: ['papel/persona', 'stack/tecnologia', 'formato de saída'],
      solution: 'Você é um desenvolvedor backend Node.js senior. Contexto: estou iniciando uma API REST com Express. Tarefa: crie o endpoint POST /users que recebe {nome, email} em JSON e retorna o usuário criado com status 201. Restrições: validar campos obrigatórios, responder 400 em erro de validação, sem banco de dados (use array em memória), não adicionar dependências. Formato de saída: apenas código JavaScript em bloco ```javascript```.'
    },
    {
      title: 'Fase 3 · Schema de banco (início)',
      phase: 'inicio',
    topic: {"strong":["pedidos","create table","schema"],"soft":["sql","tabela","postgresql","postgres","cliente_id","total","status","created_at","colunas","banco"]},
      brief: 'Projeto novo: banco PostgreSQL para um sistema de pedidos.\nEntrega esperada: SQL de criação da tabela pedidos.',
      must: ['contexto do domínio', 'restrições', 'formato de saída'],
      solution: "Você é um DBA/analista SQL. Contexto: projeto novo de e-commerce usando PostgreSQL. Tarefa: crie o SQL para a tabela `pedidos` com colunas id (PK), cliente_id, total, status, created_at. Restrições: use tipos adequados, status com valor padrão 'pendente', created_at com default now(), inclua constraints NOT NULL onde fizer sentido. Formato de saída: apenas SQL em bloco ```sql```. Exemplo de status: pendente, pago, cancelado."
    },
    {
      title: 'Fase 4 · Adicionar validação (durante)',
      phase: 'durante',
    topic: {"strong":["/users","endpoint","express"],"soft":["validação","validacao","email","validar","salvar","400","array","post","inválido","invalido","node"]},
      brief: 'Projeto em andamento: o endpoint POST /users já existe e salva nome/email.\nProblema: está aceitando email inválido. Você precisa pedir para a IA ajustar só isso.',
      must: ['estado atual', 'mudança desejada (delta)', 'restrição de escopo'],
      solution: 'Contexto: já existe um endpoint POST /users em Express que recebe {nome, email} e salva em array. Tarefa: adicione validação de formato de email antes de salvar. Restrições: altere só o necessário, mantenha a assinatura/respostas atuais (201 sucesso, 400 erro), sem adicionar dependências. Formato de saída: mostre apenas o trecho/código JavaScript alterado em bloco ```javascript```.'
    },
    {
      title: 'Fase 5 · Corrigir bug (durante)',
      phase: 'durante',
    topic: {"strong":["calculartotal","carrinho","total","itens"],"soft":["bug","erro","vazia","vazio","undefined","função","funcao","retornar 0","quebra"]},
      brief: 'Projeto em andamento: função calcula total do carrinho.\nBug: quando a lista está vazia, quebra com erro. Você precisa pedir correção pontual.',
      must: ['bug/erro claro', 'restrição de escopo', 'formato de saída'],
      solution: 'Contexto: a função `calcularTotal(itens)` do carrinho já está em uso. Bug: lança erro quando `itens` é vazio/undefined. Tarefa: corrija a função para retornar 0 nesses casos. Restrições: não mude o nome/assinatura da função, não altere o cálculo dos itens válidos, mudança mínima. Formato de saída: apenas o código JavaScript corrigido em ```javascript```.'
    },
    {
      title: 'Fase 6 · Componente de UI (início)',
      phase: 'inicio',
    topic: {"strong":["productcard","componente","cartão","cartao","produto"],"soft":["react","jsx","nome","preco","preço","comprar","props","brl","card"]},
      brief: 'Projeto novo: criar componente React de cartão de produto.\nEntrega esperada: componente que mostra nome, preço e botão "Comprar".',
      must: ['papel/persona', 'contexto/stack', 'formato de saída'],
      solution: 'Você é um desenvolvedor React senior. Contexto: projeto novo de loja, usando React com componentes funcionais. Tarefa: crie o componente `ProductCard` que recebe props {nome, preco, onBuy} e exibe nome, preço formatado em BRL e botão "Comprar". Restrições: sem bibliotecas externas, componente funcional, acessível (button real). Formato de saída: apenas código JSX em bloco ```jsx```.'
    },
    {
      title: 'Fase 7 · Persistência (durante)',
      phase: 'durante',
    topic: {"strong":["localstorage","persistência","persistencia","tarefas"],"soft":["salvar","carregar","javascript","js","adicionar","listar","memória","memoria","app"]},
      brief: 'Projeto em andamento: app de tarefas (HTML/CSS/JS) já adiciona e lista tarefas na tela.\nPedido: salvar tarefas no localStorage sem reescrever o app.',
      must: ['estado atual', 'mudança desejada (delta)', 'restrição de não reescrever'],
      solution: 'Contexto: app de tarefas em HTML/CSS/JS já funciona com adicionar e listar tarefas em memória. Tarefa: adicione persistência em localStorage (salvar ao mudar e carregar ao iniciar). Restrições: não reescreva o projeto inteiro, mantenha nomes de funções/IDs existentes, altere só o JS necessário. Formato de saída: apenas o código JavaScript alterado em ```javascript```, indicando onde encaixar se preciso.'
    },
    {
      title: 'Fase 8 · Refatorar sem quebrar (durante)',
      phase: 'durante',
    topic: {"strong":["login","autenticação","autenticacao","refatorar","refatoração","refatoracao"],"soft":["typescript","módulo","modulo","assinatura","responsabilidades","user","pass"]},
      brief: 'Projeto em andamento: módulo de autenticação funciona, mas está confuso.\nPedido: refatorar mantendo a API pública igual.',
      must: ['estado atual', 'critério de aceite', 'restrição de compatibilidade'],
      solution: 'Contexto: módulo TypeScript de autenticação já existe e está em uso no projeto; a função `login(user, pass)` funciona, mas mistura validação e resposta. Tarefa: refatore para separar responsabilidades e melhorar tipos. Restrições: manter assinatura pública `login(user, pass)` inalterada, não mudar comportamento externo, não adicionar dependências. Critério de aceite: código compila em TypeScript e retorna o mesmo formato de sucesso/erro. Formato de saída: código TypeScript em ```typescript```.'
    },
    {
      title: 'Fase 9 · Testes para código existente (durante)',
      phase: 'durante',
    topic: {"strong":["somarcarrinho","jest"],"soft":["teste","testes","itens","preco","preço","lista vazia","unitário","unitario","javascript","cobrir","função","funcao"]},
      brief: 'Projeto em andamento: função `somarCarrinho(itens)` já existe.\nPedido: criar testes unitários cobrindo casos principais.',
      must: ['contexto do código existente', 'casos de teste', 'formato de saída'],
      solution: 'Contexto: o projeto já tem a função `somarCarrinho(itens)` em JavaScript (soma campo `preco`). Tarefa: crie testes Jest para essa função. Restrições: cubra 3 casos (lista com itens, lista vazia, item com preço 0), não alterar a função, sem libs extras. Formato de saída: apenas código do teste em ```javascript```.'
    },
    {
      title: 'Fase 10 · Otimização pontual (durante)',
      phase: 'durante',
    topic: {"strong":["pedidos","relatório","relatorio","vendas"],"soft":["query","sql","otimizar","otimização","otimizacao","lenta","postgresql","postgres","mensal","group by","índice","indice","total_vendido"]},
      brief: 'Projeto em andamento: query SQL está lenta no relatório mensal.\nPedido: propor ajuste na query mantendo o mesmo resultado.',
      must: ['estado atual/problema', 'restrição de resultado', 'formato de saída'],
      solution: "Contexto: PostgreSQL em produção; a query abaixo gera relatório mensal de vendas, mas está lenta. Tarefa: reescreva a query para melhor desempenho mantendo o mesmo resultado. Restrições: não alterar colunas de saída (mes, total_vendido), não mudar regras de filtro, manter compatibilidade com PostgreSQL. Formato de saída: SQL em ```sql``` e 1 frase curta justificando a mudança.\nQuery atual:\n```sql\nSELECT to_char(created_at,'YYYY-MM') mes, SUM(total) total_vendido FROM pedidos WHERE status='pago' GROUP BY 1 ORDER BY 1;\n```"
    }
  ];

  const gameProgress = document.getElementById('gameProgress');
  const gameLevelNum = document.getElementById('gameLevelNum');
  const gameBestScore = document.getElementById('gameBestScore');
  const gameLevelTitle = document.getElementById('gameLevelTitle');
  const gameBrief = document.getElementById('gameBrief');
  const gamePrompt = document.getElementById('gamePrompt');
  const gameTokenCount = document.getElementById('gameTokenCount');
  const btnGameEvaluate = document.getElementById('btnGameEvaluate');
  const btnGameNext = document.getElementById('btnGameNext');
  const gameResult = document.getElementById('gameResult');
  const gameScoreNum = document.getElementById('gameScoreNum');
  const gameFeedback = document.getElementById('gameFeedback');
  const btnShowSolution = document.getElementById('btnShowSolution');
  const btnRetryGame = document.getElementById('btnRetryGame');
  const gameSolutionWrap = document.getElementById('gameSolutionWrap');
  const gameSolution = document.getElementById('gameSolution');

  let gameIndex = 0;
  let gameBest = Array(gameLevels.length).fill(0);
  let gamePassed = Array(gameLevels.length).fill(false);

  function renderGameProgress() {
    gameProgress.innerHTML = gameLevels.map((_, i) => {
      const cls = i === gameIndex ? 'current' : (gamePassed[i] ? 'passed' : '');
      return `<div class="game-dot ${cls}" title="Fase ${i+1}">${i+1}</div>`;
    }).join('');
  }

  function loadGameLevel() {
    const lvl = gameLevels[gameIndex];
    gameLevelNum.textContent = String(gameIndex + 1);
    gameBestScore.textContent = String(gameBest[gameIndex]);
    gameLevelTitle.textContent = lvl.title;
    gameBrief.textContent = lvl.brief + '\n\nTipo: ' + (lvl.phase === 'inicio' ? 'Início de projeto (defina papel/contexto/stack/restrições/formato).' : 'Durante o projeto (não repita contexto; foque no estado atual, delta, escopo e critério de aceite).');
    gamePrompt.value = '';
    gameTokenCount.textContent = '0 palavras';
    gameResult.classList.remove('show');
    gameSolutionWrap.classList.add('hidden');
    btnGameNext.disabled = !gamePassed[gameIndex];
    renderGameProgress();
  }

  function evaluateGamePrompt() {
    const prompt = gamePrompt.value.trim();
    if (!prompt) { alert('Escreva um prompt para a fase.'); return; }
    const modelId = modelSelect.value;
    const lvl = gameLevels[gameIndex];
    const analysis = analyzePrompt(prompt);
    const base = applyModelProfile(analysis, modelId);
    let score = base.score;
    const notes = [];

    const lower = prompt.toLowerCase();

    // Relevância com o problema da fase (evita prompt bom porém fora do assunto)
    const topic = lvl.topic || { strong: [], soft: [] };
    const hasToken = (h) => {
      const needle = h.toLowerCase();
      if (/^[a-z0-9_\-\/ ]+$/.test(needle)) {
        const re = new RegExp('\\b' + needle.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
        return re.test(lower);
      }
      return lower.includes(needle);
    };
    const strongMatches = (topic.strong || []).filter(hasToken).length;
    const softMatches = (topic.soft || []).filter(hasToken).length;
    const topicTotal = strongMatches + softMatches;
    const offTopic = (topic.strong || []).length > 0 && strongMatches === 0 && topicTotal <= 2;
    const weakTopic = !offTopic && (topic.strong || []).length > 0 && (strongMatches === 0 || (strongMatches === 1 && softMatches <= 1));

    const hasRole = /você é|voce e|atue como|seja um|especialista|senior|desenvolvedor|analista|dba|qa/.test(lower);
    const hasContext = /contexto|projeto|sistema|app|api|banco|tabela|já existe|ja existe|existente|em andamento|em produção|em producao|postgres|express|react|javascript|typescript|html|css|node/.test(lower);
    const hasFormat = /formato|```|json|sql|javascript|typescript|jsx|html|css|tabela|markdown|apenas|retorne/.test(lower);
    const hasConstraint = /restri|não |nao |sem |apenas|só |somente|mantenha|não reescreva|nao reescreva|não mude|nao mude|mínim|minim|não altere|nao altere|não adicione|nao adicione/.test(lower);
    const hasDelta = /adicione|corrij|ajuste|refatore|altere|mude|implemente|otimize|melhore|crie teste|gere teste|reescreva|crie|gere|escreva/.test(lower);
    const hasState = /já existe|ja existe|existente|em andamento|atual|já funciona|ja funciona|em uso|em produção|em producao|já tem|ja tem|já usado|ja usado|já está|ja esta|funciona|legado|atualmente|abaixo|query atual|código atual|codigo atual/.test(lower);
    const hasAcceptance = /critério|criterio|aceite|deve |retorne 0|status 201|mesmo resultado|não alterar colunas|nao alterar colunas|cubra|casos|compila|mesmo formato/.test(lower);

    if (lvl.phase === 'inicio') {
      if (!hasRole) { score -= 1; notes.push({ key: 'persona', text: 'Faltou papel/persona (ex.: "Você é um desenvolvedor...").' }); }
      if (!hasContext) { score -= 1; notes.push({ key: 'contexto', text: 'Faltou contexto do projeto/stack (ex.: projeto novo, tecnologia, domínio).' }); }
      if (hasRole && hasContext && hasFormat && hasConstraint) score += 1;
    } else {
      if (!hasState) { score -= 1; notes.push({ key: 'estado', text: 'Faltou estado atual (ex.: "já existe...", "em andamento...").' }); }
      if (!hasDelta) { score -= 1; notes.push({ key: 'delta', text: 'Faltou a mudança desejada (delta): o que deve ser adicionado/corrigido/refatorado.' }); }
      if (hasRole && lower.length > 450) { score -= 1; notes.push({ key: 'persona_longa', text: 'Persona longa desnecessária nesta fase.' }); }
      if (!hasAcceptance && !hasConstraint) { score -= 1; notes.push({ key: 'aceite', text: 'Faltou critério de aceite ou restrição clara (o que deve permanecer igual / como validar).' }); }
      if (hasState && hasDelta && hasConstraint && hasFormat) score += 1; // estrutura correta para prompt de continuação
    }
        // Relevância com o problema da fase
    if (offTopic) {
      score = Math.min(score, 3);
      notes.push({ key: 'relevancia', text: 'Prompt fora do assunto da fase. Você precisa resolver o problema descrito no card (mencione o contexto/artefato da fase).' });
    } else if (weakTopic) {
      score = Math.min(score, 6);
      notes.push({ key: 'relevancia', text: 'Prompt pouco conectado ao problema da fase. Cite claramente o que a fase pede (tecnologia/arquivo/função/erro).' });
    }

if (!hasFormat) { score -= 1; notes.push({ key: 'formato', text: 'Faltou formato de saída (ex.: "apenas código em ```javascript```").' }); }
    if (!hasConstraint) { score -= 1; notes.push({ key: 'restricoes', text: 'Faltou restrição de escopo (ex.: "altere só o necessário", "sem dependências").' }); }
    if (analysis.exemplos >= 5 && score >= 8) score += 1;

    score = Math.max(0, Math.min(10, score));
    if (score > gameBest[gameIndex]) gameBest[gameIndex] = score;
    const passed = score >= 8; // mínimo 8/10
    if (passed) gamePassed[gameIndex] = true;

    gameScoreNum.textContent = String(score);
    gameScoreNum.style.color = passed ? 'var(--success)' : (score >= 6 ? '#fbbf24' : 'var(--warn)');
    const baseNotes = [];
    if (analysis.clareza < 7) baseNotes.push({ key: 'clareza', text: 'Objetivo pouco claro (use verbo de ação + o que deve ser entregue).' });
    if (analysis.formato < 7) baseNotes.push({ key: 'formato', text: 'Formato de saída fraco/implícito.' });
    if (analysis.restricoes < 6) baseNotes.push({ key: 'restricoes', text: 'Poucas restrições (limites evitam resposta fora do esperado).' });
    const allNotes = [];
    const seen = new Set();
    [...notes, ...baseNotes].forEach(n => { const k = n.key + '|' + n.text; if (seen.has(k)) return; seen.add(k); allNotes.push(n); });

    const explain = {
      persona: { t: 'Papel/persona', d: 'Dizer "Você é um desenvolvedor..." ajuda a IA a responder no nível certo (ex.: senior, QA, DBA). É útil no início do projeto, quando a IA ainda não sabe seu contexto.' },
      contexto: { t: 'Contexto do projeto', d: 'Explique o que está sendo criado, a tecnologia e o objetivo. Sem contexto, a IA adivinha e pode errar a solução.' },
      estado: { t: 'Estado atual', d: 'No meio do projeto a IA já trabalhou com você. Diga o que já existe (ex.: "o endpoint POST /users já funciona"). Isso evita que ela reescreva tudo.' },
      delta: { t: 'Mudança desejada (delta)', d: 'Fale exatamente o que mudar agora (adicionar, corrigir, refatorar). Pedidos vagos geram mudanças grandes demais.' },
      persona_longa: { t: 'Persona longa desnecessária', d: 'Durante o projeto, repetir "você é um especialista..." gasta espaço e não ajuda. Prefira descrever o estado atual e a mudança.' },
      aceite: { t: 'Critério de aceite', d: 'Diga como saber se ficou certo (ex.: "manter status 201", "não alterar colunas", "cobrir 3 casos"). Isso guia a IA para o resultado esperado.' },
      formato: { t: 'Formato de saída', d: 'Peça o formato exato (ex.: "apenas código em ```javascript```"). Assim a resposta vem pronta para usar, sem texto solto.' },
      restricoes: { t: 'Restrições de escopo', d: 'Limites como "não reescreva tudo", "sem dependências", "mude só o necessário" evitam que a IA mexa onde não deve.' },
      relevancia: { t: 'Relevância com o problema', d: 'O prompt pode estar bem escrito, mas precisa resolver ESTA fase. Cite o artefato/tema do card (ex.: landing page, endpoint /users, calcularTotal, localStorage, query SQL) para a IA não responder algo genérico.' },
      clareza: { t: 'Objetivo claro', d: 'Use um verbo de ação + o que você quer (ex.: "crie", "corrija", "adicione"). Objetivo claro = resposta direta.' }
    };

    const head = passed
      ? 'Aprovado. Nota >= 8: prompt específico, com escopo e formato claros.'
      : 'Não passou. Ajuste os pontos abaixo e tente de novo (meta: nota mínima 8).';
    const missingHtml = allNotes.length
      ? '<ul class="game-missing">' + allNotes.map((n, i) => {
          const ex = explain[n.key] || { t: 'Dica', d: 'Melhore este ponto para deixar o pedido mais claro para a IA.' };
          return `<li class="missing-item">
            <button type="button" class="missing-btn" data-miss="${i}"><span class="missing-title">O que falta: ${escapeHtml(n.text)}</span><span class="missing-toggle">ver explicação</span></button>
            <div class="missing-card hidden" id="miss-${i}">
              <strong>${escapeHtml(ex.t)}</strong>
              <p>${escapeHtml(ex.d)}</p>
            </div>
          </li>`;
        }).join('') + '</ul>'
      : '<p>Bom nível. Refine detalhes se quiser chegar a 10.</p>';
    gameFeedback.innerHTML = '<p>' + head + '</p>' + missingHtml;
    gameFeedback.querySelectorAll('.missing-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const card = gameFeedback.querySelector('#miss-' + btn.dataset.miss);
        if (!card) return;
        const open = card.classList.toggle('hidden') === false;
        btn.querySelector('.missing-toggle').textContent = open ? 'ocultar' : 'ver explicação';
      });
    });

    gameResult.classList.add('show');
    btnGameNext.disabled = !gamePassed[gameIndex];
    gameBestScore.textContent = String(gameBest[gameIndex]);
    renderGameProgress();
  }

  gamePrompt.addEventListener('input', () => {
    gameTokenCount.textContent = countWords(gamePrompt.value) + ' palavras';
  });
  gamePrompt.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); evaluateGamePrompt(); }
  });
  btnGameEvaluate.addEventListener('click', evaluateGamePrompt);
  btnRetryGame.addEventListener('click', () => {
    gamePrompt.focus();
    gameResult.classList.remove('show');
    gameSolutionWrap.classList.add('hidden');
  });
  btnShowSolution.addEventListener('click', () => {
    const lvl = gameLevels[gameIndex];
    gameSolution.textContent = lvl.solution;
    gameSolutionWrap.classList.remove('hidden');
  });
  btnGameNext.addEventListener('click', () => {
    if (!gamePassed[gameIndex]) return;
    if (gameIndex < gameLevels.length - 1) {
      gameIndex++;
      loadGameLevel();
    } else {
      gameFeedback.innerHTML = '<p>Você concluiu as 10 fases. Revise as referências e pratique variações.</p>';
      gameResult.classList.add('show');
    }
  });

  // Bloqueia cópia do exemplo (anti-atalho)
  ['copy','cut','contextmenu'].forEach(evt => {
    gameSolution.addEventListener(evt, (e) => e.preventDefault());
  });
  gameSolution.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && ['c','x','a','s'].includes(e.key.toLowerCase())) e.preventDefault();
  });

  loadGameLevel();

  renderMaxPromptTabs();
  renderMaxPrompts();
});
