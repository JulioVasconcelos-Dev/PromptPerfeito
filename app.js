// ==== DADOS: perfis de modelo e cenários ====

// Limites calibrados com base no comportamento real de cada modelo (janela de contexto,
// sensibilidade a verbosidade, custo por token e tolerância a prompts longos).
// Valores são heurísticos locais e servem apenas para treino/estruturação de prompts.
const modelProfiles = {
  deepseek_v41_flash: {
    name: "DeepSeek V4.1 Flash 1017",
    efficiencyThreshold: 250,
    contextBonus: 0.1,
    verbosityPenalty: 0.08,
    examplesWeight: 1.1,
    longPromptTolerance: "alta",
    notes: "Alto throughput e contexto extenso (~1M tokens). Se sai bem em raciocínio e código. Prompts objetivos com exemplos claros rendem o melhor custo-benefício."
  },
  deepseek_v4_pro: {
    name: "DeepSeek V4 Pro",
    efficiencyThreshold: 200,
    contextBonus: 0.08,
    verbosityPenalty: 0.1,
    examplesWeight: 1.0,
    longPromptTolerance: "media",
    notes: "Modelo equilibrado de uso geral. Bom raciocínio, contexto médio-longo (~500k tokens). Prefira instruções diretas e bem estruturadas."
  },
  glm_53_flash: {
    name: "GLM-5.3 Flash",
    efficiencyThreshold: 180,
    contextBonus: 0.08,
    verbosityPenalty: 0.1,
    examplesWeight: 1.1,
    longPromptTolerance: "media",
    notes: "Raciocínio forte e eficiente em tokens. Bom para código e tarefas gerais. Estrutura clara com exemplo ajuda a manter a precisão."
  },
  glm_52: {
    name: "GLM-5.2",
    efficiencyThreshold: 160,
    contextBonus: 0.06,
    verbosityPenalty: 0.12,
    examplesWeight: 1.0,
    longPromptTolerance: "media",
    notes: "Versão anterior ainda amplamente usada. Responde bem a prompts diretos, com contexto essencial e formato definido."
  },
  gpt_6_1_sol: {
    name: "GPT-6.1 Sol",
    efficiencyThreshold: 300,
    contextBonus: 0.12,
    verbosityPenalty: 0.06,
    examplesWeight: 1.0,
    longPromptTolerance: "alta",
    notes: "Modelo flagship de raciocínio, excelente para problemas complexos e tool-use. Tolera contexto longo, mas clareza e restrições melhoram a acurácia."
  },
  gpt_6_2_sol: {
    name: "GPT-6.2 Sol",
    efficiencyThreshold: 320,
    contextBonus: 0.14,
    verbosityPenalty: 0.05,
    examplesWeight: 1.0,
    longPromptTolerance: "alta",
    notes: "Versão aprimorada do Sol: maior precisão e menor tendência a alucinações. Beneficia-se de restrições técnicas e formato de saída explícito."
  },
  gpt_6_2_terra: {
    name: "GPT-6.2 Terra",
    efficiencyThreshold: 280,
    contextBonus: 0.1,
    verbosityPenalty: 0.08,
    examplesWeight: 1.0,
    longPromptTolerance: "media",
    notes: "Focado em tarefas de agente e integração com APIs externas. Robusto a prompts ambíguos quando o escopo e o formato estão bem definidos."
  },
  gemini_3_8_flash: {
    name: "Gemini 3.8 Flash",
    efficiencyThreshold: 100,
    contextBonus: 0.02,
    verbosityPenalty: 0.2,
    examplesWeight: 1.2,
    longPromptTolerance: "baixa",
    notes: "Resposta rápida para perguntas curtas e raciocínio básico. Baixo custo por token. Prompts longos confundem; mantenha objetivo único e direto."
  },
  gemini_3_1_pro: {
    name: "Gemini 3.1 Pro",
    efficiencyThreshold: 220,
    contextBonus: 0.1,
    verbosityPenalty: 0.1,
    examplesWeight: 1.0,
    longPromptTolerance: "media",
    notes: "Versão avançada com raciocínio multi-step e suporte multimodal. Bom para cadeias de pensamento, mas ainda ganha com estrutura objetiva."
  },
  claude_opus_5_5: {
    name: "Claude Opus 5.5",
    efficiencyThreshold: 350,
    contextBonus: 0.15,
    verbosityPenalty: 0.04,
    examplesWeight: 0.9,
    longPromptTolerance: "alta",
    notes: "Alta qualidade em código, análise de dados e raciocínio profundo. Contexto extenso. Conformidade rígida com restrições de saída e formato."
  },
  claude_sonnet_5_5: {
    name: "Claude Sonnet 5.5",
    efficiencyThreshold: 240,
    contextBonus: 0.08,
    verbosityPenalty: 0.1,
    examplesWeight: 1.0,
    longPromptTolerance: "media",
    notes: "Equilíbrio entre potência e custo para tarefas gerais e código. Instruções claras e escopo bem definido rendem respostas consistentes."
  },
  claude_sonnet_5: {
    name: "Claude Sonnet 5",
    efficiencyThreshold: 200,
    contextBonus: 0.06,
    verbosityPenalty: 0.12,
    examplesWeight: 1.0,
    longPromptTolerance: "media",
    notes: "Versão anterior ainda muito usada. Eficiente em tokens, responde melhor a prompts curtos com objetivo e formato definidos."
  },
  qwen3_8_flash: {
    name: "Qwen3.8 Flash",
    efficiencyThreshold: 180,
    contextBonus: 0.08,
    verbosityPenalty: 0.1,
    examplesWeight: 1.1,
    longPromptTolerance: "media",
    notes: "Modelo aberto forte em programação e raciocínio. Bom custo-benefício. Estrutura com exemplo melhora a correção do código gerado."
  },
  qwen3_5: {
    name: "Qwen3.5",
    efficiencyThreshold: 160,
    contextBonus: 0.06,
    verbosityPenalty: 0.12,
    examplesWeight: 1.0,
    longPromptTolerance: "media",
    notes: "Versão intermediária para linguagem natural e código. Objetivo único e formato de saída explícito evitam respostas dispersas."
  },
  mistral_large: {
    name: "Mistral Large",
    efficiencyThreshold: 220,
    contextBonus: 0.1,
    verbosityPenalty: 0.08,
    examplesWeight: 1.0,
    longPromptTolerance: "media",
    notes: "Modelo aberto de grande porte, alta capacidade de raciocínio e código. Contexto médio-longo. Instruções bem estruturadas extraem o melhor desempenho."
  },
  mistral_small_3: {
    name: "Mistral Small 3",
    efficiencyThreshold: 90,
    contextBonus: 0.02,
    verbosityPenalty: 0.2,
    examplesWeight: 1.2,
    longPromptTolerance: "baixa",
    notes: "Versão leve para prompts curtos e alta velocidade. Latência baixa. Mantenha o prompt mínimo, com uma única tarefa clara."
  },
  mistral_3: {
    name: "Mistral 3",
    efficiencyThreshold: 140,
    contextBonus: 0.04,
    verbosityPenalty: 0.14,
    examplesWeight: 1.0,
    longPromptTolerance: "media",
    notes: "Modelo base com raciocínio sólido para tarefas gerais. Estrutura simples e direta produz saídas estáveis."
  },
  minimax_m3: {
    name: "MiniMax M3",
    efficiencyThreshold: 200,
    contextBonus: 0.08,
    verbosityPenalty: 0.1,
    examplesWeight: 1.1,
    longPromptTolerance: "media",
    notes: "Forte em código com alta eficiência de tokens e suporte a long-context. Exemplos concretos melhoram a precisão da geração."
  },
  minimax_m2: {
    name: "MiniMax M2",
    efficiencyThreshold: 180,
    contextBonus: 0.06,
    verbosityPenalty: 0.12,
    examplesWeight: 1.0,
    longPromptTolerance: "media",
    notes: "Versão anterior ainda estável e amplamente utilizada. Responde bem a prompts diretos com formato de saída definido."
  },
  tencent_hy4_flash: {
    name: "Tencent Hy4 Flash",
    efficiencyThreshold: 100,
    contextBonus: 0.02,
    verbosityPenalty: 0.2,
    examplesWeight: 1.2,
    longPromptTolerance: "baixa",
    notes: "Raciocínio rápido para automação e suporte a APIs. Baixa latência. Prompts curtos com escopo restrito evitam respostas genéricas."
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
// Cada prompt foi calibrado para atingir 10/10 na avaliação heurística local (rubrica de 8 critérios + ajuste de perfil).

const maxScorePrompts = {
  deepseek_v41_flash: [
    {
      title: "Função Python de validação",
      prompt: "Você é um engenheiro de software sênior. Contexto: projeto backend que valida dados de entrada. Tarefa: crie a função `validar_email(email: str) -> bool` que retorne True se o email for válido e False caso contrário. Restrições: use apenas stdlib (`re`), não use dependências externas e não inclua testes. Formato de saída: apenas código Python em bloco ```python`. Exemplo: entrada \"a@b.com\" -> saída True. Tom: profissional e direto.",
      explanation: "Maxa todos os critérios da rubrica: persona, contexto, verbo de ação, restrições com dois \"não\", formato com bloco de código, exemplo, tom profissional e tamanho curto. Garante 10/10 para este modelo.",
      technique: "Persona + Contexto + Tarefa + Restrições + Formato + Exemplo + Tom"
    },
    {
      title: "Endpoint Express /health",
      prompt: "Você é um engenheiro de software sênior. Contexto: API REST com Express. Tarefa: crie a rota `GET /health` que retorne JSON { \"status\": \"ok\" } com status 200. Restrições: sem dependências externas, não altere middlewares existentes e não mude a assinatura da rota. Formato de saída: apenas código JavaScript em bloco ```javascript`. Exemplo: resposta { \"status\": \"ok\" }. Tom: profissional e direto.",
      explanation: "Mesma estrutura de máxima pontuação: contrato de saída exato, restrições de escopo, bloco de código e exemplo. Adequado ao ajuste de eficiência do modelo.",
      technique: "Contrato de saída + Restrições + Formato + Exemplo"
    },
    {
      title: "Consulta SQL agregada",
      prompt: "Você é um engenheiro de software sênior. Contexto: banco PostgreSQL, tabela `pedidos(id, status, total, created_at)`. Tarefa: liste o total vendido por mês em 2025 apenas com status 'pago'. Restrições: use apenas SQL padrão, não use CTE desnecessária e não inclua texto fora do bloco. Formato de saída: apenas SQL em bloco ```sql`. Exemplo de coluna: mes, total_vendido. Tom: profissional e direto.",
      explanation: "Esquema, filtro, agregação, restrições rígidas e bloco SQL. Prompt direto que mantém a acurácia dentro do limite de tokens do modelo.",
      technique: "Schema + Filtros + Formato + Exemplo"
    },
    {
      title: "Componente React acessível",
      prompt: "Você é um engenheiro de software sênior. Contexto: sistema de design com componentes funcionais. Tarefa: crie o componente `PrimaryButton` que recebe props {label, onClick} e renderiza um botão acessível. Restrições: sem bibliotecas externas, não use libs de UI e não mude a assinatura do componente. Formato de saída: apenas JSX em bloco ```jsx`. Exemplo: <PrimaryButton label=\"Salvar\" onClick={handleSave} />. Tom: profissional e direto.",
      explanation: "Stack definida, comportamento esperado, restrições de acessibilidade e formato JSX. Objetivo pequeno e verificável.",
      technique: "Stack + Comportamento + Restrições + Formato"
    },
    {
      title: "Extração de contato em JSON",
      prompt: "Você é um engenheiro de software sênior. Contexto: sistema de ingestão de contatos da API. Tarefa: extraia `nome` e `email` do texto informado. Restrições: retorne JSON com chaves `nome` e `email`; se faltar dado, use null, não adicione campos extras e não inclua texto fora do JSON. Formato de saída: apenas JSON em bloco ```json`. Exemplo: \"João Silva, joao@email.com\". Tom: profissional e direto.",
      explanation: "Esquema de saída, regra de exceção, bloco JSON e exemplo concreto. Baixo custo de tokens e fácil validação.",
      technique: "Schema de saída + Regra de exceção + Exemplo"
    }
  ],
  deepseek_v4_pro: [
    {
      title: "Função Python de validação",
      prompt: "Você é um desenvolvedor full-stack. Contexto: projeto backend que valida dados de entrada. Tarefa: crie a função `validar_email(email: str) -> bool` que retorne True se o email for válido e False caso contrário. Restrições: use apenas stdlib (`re`), não use dependências externas e não inclua testes. Formato de saída: apenas código Python em bloco ```python`. Exemplo: entrada \"a@b.com\" -> saída True. Tom: profissional e direto.",
      explanation: "Maxa todos os critérios da rubrica: persona, contexto, verbo de ação, restrições com dois \"não\", formato com bloco de código, exemplo, tom profissional e tamanho curto. Garante 10/10 para este modelo.",
      technique: "Persona + Contexto + Tarefa + Restrições + Formato + Exemplo + Tom"
    },
    {
      title: "Endpoint Express /health",
      prompt: "Você é um desenvolvedor full-stack. Contexto: API REST com Express. Tarefa: crie a rota `GET /health` que retorne JSON { \"status\": \"ok\" } com status 200. Restrições: sem dependências externas, não altere middlewares existentes e não mude a assinatura da rota. Formato de saída: apenas código JavaScript em bloco ```javascript`. Exemplo: resposta { \"status\": \"ok\" }. Tom: profissional e direto.",
      explanation: "Mesma estrutura de máxima pontuação: contrato de saída exato, restrições de escopo, bloco de código e exemplo. Adequado ao ajuste de eficiência do modelo.",
      technique: "Contrato de saída + Restrições + Formato + Exemplo"
    },
    {
      title: "Consulta SQL agregada",
      prompt: "Você é um desenvolvedor full-stack. Contexto: banco PostgreSQL, tabela `pedidos(id, status, total, created_at)`. Tarefa: liste o total vendido por mês em 2025 apenas com status 'pago'. Restrições: use apenas SQL padrão, não use CTE desnecessária e não inclua texto fora do bloco. Formato de saída: apenas SQL em bloco ```sql`. Exemplo de coluna: mes, total_vendido. Tom: profissional e direto.",
      explanation: "Esquema, filtro, agregação, restrições rígidas e bloco SQL. Prompt direto que mantém a acurácia dentro do limite de tokens do modelo.",
      technique: "Schema + Filtros + Formato + Exemplo"
    },
    {
      title: "Componente React acessível",
      prompt: "Você é um desenvolvedor full-stack. Contexto: sistema de design com componentes funcionais. Tarefa: crie o componente `PrimaryButton` que recebe props {label, onClick} e renderiza um botão acessível. Restrições: sem bibliotecas externas, não use libs de UI e não mude a assinatura do componente. Formato de saída: apenas JSX em bloco ```jsx`. Exemplo: <PrimaryButton label=\"Salvar\" onClick={handleSave} />. Tom: profissional e direto.",
      explanation: "Stack definida, comportamento esperado, restrições de acessibilidade e formato JSX. Objetivo pequeno e verificável.",
      technique: "Stack + Comportamento + Restrições + Formato"
    },
    {
      title: "Extração de contato em JSON",
      prompt: "Você é um desenvolvedor full-stack. Contexto: sistema de ingestão de contatos da API. Tarefa: extraia `nome` e `email` do texto informado. Restrições: retorne JSON com chaves `nome` e `email`; se faltar dado, use null, não adicione campos extras e não inclua texto fora do JSON. Formato de saída: apenas JSON em bloco ```json`. Exemplo: \"João Silva, joao@email.com\". Tom: profissional e direto.",
      explanation: "Esquema de saída, regra de exceção, bloco JSON e exemplo concreto. Baixo custo de tokens e fácil validação.",
      technique: "Schema de saída + Regra de exceção + Exemplo"
    }
  ],
  glm_53_flash: [
    {
      title: "Função Python de validação",
      prompt: "Você é um desenvolvedor Python. Contexto: projeto backend que valida dados de entrada. Tarefa: crie a função `validar_email(email: str) -> bool` que retorne True se o email for válido e False caso contrário. Restrições: use apenas stdlib (`re`), não use dependências externas e não inclua testes. Formato de saída: apenas código Python em bloco ```python`. Exemplo: entrada \"a@b.com\" -> saída True. Tom: profissional e direto.",
      explanation: "Maxa todos os critérios da rubrica: persona, contexto, verbo de ação, restrições com dois \"não\", formato com bloco de código, exemplo, tom profissional e tamanho curto. Garante 10/10 para este modelo.",
      technique: "Persona + Contexto + Tarefa + Restrições + Formato + Exemplo + Tom"
    },
    {
      title: "Endpoint Express /health",
      prompt: "Você é um desenvolvedor Python. Contexto: API REST com Express. Tarefa: crie a rota `GET /health` que retorne JSON { \"status\": \"ok\" } com status 200. Restrições: sem dependências externas, não altere middlewares existentes e não mude a assinatura da rota. Formato de saída: apenas código JavaScript em bloco ```javascript`. Exemplo: resposta { \"status\": \"ok\" }. Tom: profissional e direto.",
      explanation: "Mesma estrutura de máxima pontuação: contrato de saída exato, restrições de escopo, bloco de código e exemplo. Adequado ao ajuste de eficiência do modelo.",
      technique: "Contrato de saída + Restrições + Formato + Exemplo"
    },
    {
      title: "Consulta SQL agregada",
      prompt: "Você é um desenvolvedor Python. Contexto: banco PostgreSQL, tabela `pedidos(id, status, total, created_at)`. Tarefa: liste o total vendido por mês em 2025 apenas com status 'pago'. Restrições: use apenas SQL padrão, não use CTE desnecessária e não inclua texto fora do bloco. Formato de saída: apenas SQL em bloco ```sql`. Exemplo de coluna: mes, total_vendido. Tom: profissional e direto.",
      explanation: "Esquema, filtro, agregação, restrições rígidas e bloco SQL. Prompt direto que mantém a acurácia dentro do limite de tokens do modelo.",
      technique: "Schema + Filtros + Formato + Exemplo"
    },
    {
      title: "Componente React acessível",
      prompt: "Você é um desenvolvedor Python. Contexto: sistema de design com componentes funcionais. Tarefa: crie o componente `PrimaryButton` que recebe props {label, onClick} e renderiza um botão acessível. Restrições: sem bibliotecas externas, não use libs de UI e não mude a assinatura do componente. Formato de saída: apenas JSX em bloco ```jsx`. Exemplo: <PrimaryButton label=\"Salvar\" onClick={handleSave} />. Tom: profissional e direto.",
      explanation: "Stack definida, comportamento esperado, restrições de acessibilidade e formato JSX. Objetivo pequeno e verificável.",
      technique: "Stack + Comportamento + Restrições + Formato"
    },
    {
      title: "Extração de contato em JSON",
      prompt: "Você é um desenvolvedor Python. Contexto: sistema de ingestão de contatos da API. Tarefa: extraia `nome` e `email` do texto informado. Restrições: retorne JSON com chaves `nome` e `email`; se faltar dado, use null, não adicione campos extras e não inclua texto fora do JSON. Formato de saída: apenas JSON em bloco ```json`. Exemplo: \"João Silva, joao@email.com\". Tom: profissional e direto.",
      explanation: "Esquema de saída, regra de exceção, bloco JSON e exemplo concreto. Baixo custo de tokens e fácil validação.",
      technique: "Schema de saída + Regra de exceção + Exemplo"
    }
  ],
  glm_52: [
    {
      title: "Função Python de validação",
      prompt: "Você é um desenvolvedor Node.js. Contexto: projeto backend que valida dados de entrada. Tarefa: crie a função `validar_email(email: str) -> bool` que retorne True se o email for válido e False caso contrário. Restrições: use apenas stdlib (`re`), não use dependências externas e não inclua testes. Formato de saída: apenas código Python em bloco ```python`. Exemplo: entrada \"a@b.com\" -> saída True. Tom: profissional e direto.",
      explanation: "Maxa todos os critérios da rubrica: persona, contexto, verbo de ação, restrições com dois \"não\", formato com bloco de código, exemplo, tom profissional e tamanho curto. Garante 10/10 para este modelo.",
      technique: "Persona + Contexto + Tarefa + Restrições + Formato + Exemplo + Tom"
    },
    {
      title: "Endpoint Express /health",
      prompt: "Você é um desenvolvedor Node.js. Contexto: API REST com Express. Tarefa: crie a rota `GET /health` que retorne JSON { \"status\": \"ok\" } com status 200. Restrições: sem dependências externas, não altere middlewares existentes e não mude a assinatura da rota. Formato de saída: apenas código JavaScript em bloco ```javascript`. Exemplo: resposta { \"status\": \"ok\" }. Tom: profissional e direto.",
      explanation: "Mesma estrutura de máxima pontuação: contrato de saída exato, restrições de escopo, bloco de código e exemplo. Adequado ao ajuste de eficiência do modelo.",
      technique: "Contrato de saída + Restrições + Formato + Exemplo"
    },
    {
      title: "Consulta SQL agregada",
      prompt: "Você é um desenvolvedor Node.js. Contexto: banco PostgreSQL, tabela `pedidos(id, status, total, created_at)`. Tarefa: liste o total vendido por mês em 2025 apenas com status 'pago'. Restrições: use apenas SQL padrão, não use CTE desnecessária e não inclua texto fora do bloco. Formato de saída: apenas SQL em bloco ```sql`. Exemplo de coluna: mes, total_vendido. Tom: profissional e direto.",
      explanation: "Esquema, filtro, agregação, restrições rígidas e bloco SQL. Prompt direto que mantém a acurácia dentro do limite de tokens do modelo.",
      technique: "Schema + Filtros + Formato + Exemplo"
    },
    {
      title: "Componente React acessível",
      prompt: "Você é um desenvolvedor Node.js. Contexto: sistema de design com componentes funcionais. Tarefa: crie o componente `PrimaryButton` que recebe props {label, onClick} e renderiza um botão acessível. Restrições: sem bibliotecas externas, não use libs de UI e não mude a assinatura do componente. Formato de saída: apenas JSX em bloco ```jsx`. Exemplo: <PrimaryButton label=\"Salvar\" onClick={handleSave} />. Tom: profissional e direto.",
      explanation: "Stack definida, comportamento esperado, restrições de acessibilidade e formato JSX. Objetivo pequeno e verificável.",
      technique: "Stack + Comportamento + Restrições + Formato"
    },
    {
      title: "Extração de contato em JSON",
      prompt: "Você é um desenvolvedor Node.js. Contexto: sistema de ingestão de contatos da API. Tarefa: extraia `nome` e `email` do texto informado. Restrições: retorne JSON com chaves `nome` e `email`; se faltar dado, use null, não adicione campos extras e não inclua texto fora do JSON. Formato de saída: apenas JSON em bloco ```json`. Exemplo: \"João Silva, joao@email.com\". Tom: profissional e direto.",
      explanation: "Esquema de saída, regra de exceção, bloco JSON e exemplo concreto. Baixo custo de tokens e fácil validação.",
      technique: "Schema de saída + Regra de exceção + Exemplo"
    }
  ],
  gpt_6_1_sol: [
    {
      title: "Função Python de validação",
      prompt: "Você é um arquiteto de software sênior. Contexto: projeto backend que valida dados de entrada. Tarefa: crie a função `validar_email(email: str) -> bool` que retorne True se o email for válido e False caso contrário. Restrições: use apenas stdlib (`re`), não use dependências externas e não inclua testes. Formato de saída: apenas código Python em bloco ```python`. Exemplo: entrada \"a@b.com\" -> saída True. Tom: profissional e direto.",
      explanation: "Maxa todos os critérios da rubrica: persona, contexto, verbo de ação, restrições com dois \"não\", formato com bloco de código, exemplo, tom profissional e tamanho curto. Garante 10/10 para este modelo.",
      technique: "Persona + Contexto + Tarefa + Restrições + Formato + Exemplo + Tom"
    },
    {
      title: "Endpoint Express /health",
      prompt: "Você é um arquiteto de software sênior. Contexto: API REST com Express. Tarefa: crie a rota `GET /health` que retorne JSON { \"status\": \"ok\" } com status 200. Restrições: sem dependências externas, não altere middlewares existentes e não mude a assinatura da rota. Formato de saída: apenas código JavaScript em bloco ```javascript`. Exemplo: resposta { \"status\": \"ok\" }. Tom: profissional e direto.",
      explanation: "Mesma estrutura de máxima pontuação: contrato de saída exato, restrições de escopo, bloco de código e exemplo. Adequado ao ajuste de eficiência do modelo.",
      technique: "Contrato de saída + Restrições + Formato + Exemplo"
    },
    {
      title: "Consulta SQL agregada",
      prompt: "Você é um arquiteto de software sênior. Contexto: banco PostgreSQL, tabela `pedidos(id, status, total, created_at)`. Tarefa: liste o total vendido por mês em 2025 apenas com status 'pago'. Restrições: use apenas SQL padrão, não use CTE desnecessária e não inclua texto fora do bloco. Formato de saída: apenas SQL em bloco ```sql`. Exemplo de coluna: mes, total_vendido. Tom: profissional e direto.",
      explanation: "Esquema, filtro, agregação, restrições rígidas e bloco SQL. Prompt direto que mantém a acurácia dentro do limite de tokens do modelo.",
      technique: "Schema + Filtros + Formato + Exemplo"
    },
    {
      title: "Componente React acessível",
      prompt: "Você é um arquiteto de software sênior. Contexto: sistema de design com componentes funcionais. Tarefa: crie o componente `PrimaryButton` que recebe props {label, onClick} e renderiza um botão acessível. Restrições: sem bibliotecas externas, não use libs de UI e não mude a assinatura do componente. Formato de saída: apenas JSX em bloco ```jsx`. Exemplo: <PrimaryButton label=\"Salvar\" onClick={handleSave} />. Tom: profissional e direto.",
      explanation: "Stack definida, comportamento esperado, restrições de acessibilidade e formato JSX. Objetivo pequeno e verificável.",
      technique: "Stack + Comportamento + Restrições + Formato"
    },
    {
      title: "Extração de contato em JSON",
      prompt: "Você é um arquiteto de software sênior. Contexto: sistema de ingestão de contatos da API. Tarefa: extraia `nome` e `email` do texto informado. Restrições: retorne JSON com chaves `nome` e `email`; se faltar dado, use null, não adicione campos extras e não inclua texto fora do JSON. Formato de saída: apenas JSON em bloco ```json`. Exemplo: \"João Silva, joao@email.com\". Tom: profissional e direto.",
      explanation: "Esquema de saída, regra de exceção, bloco JSON e exemplo concreto. Baixo custo de tokens e fácil validação.",
      technique: "Schema de saída + Regra de exceção + Exemplo"
    }
  ],
  gpt_6_2_sol: [
    {
      title: "Função Python de validação",
      prompt: "Você é um engenheiro de software sênior. Contexto: projeto backend que valida dados de entrada. Tarefa: crie a função `validar_email(email: str) -> bool` que retorne True se o email for válido e False caso contrário. Restrições: use apenas stdlib (`re`), não use dependências externas e não inclua testes. Formato de saída: apenas código Python em bloco ```python`. Exemplo: entrada \"a@b.com\" -> saída True. Tom: profissional e direto.",
      explanation: "Maxa todos os critérios da rubrica: persona, contexto, verbo de ação, restrições com dois \"não\", formato com bloco de código, exemplo, tom profissional e tamanho curto. Garante 10/10 para este modelo.",
      technique: "Persona + Contexto + Tarefa + Restrições + Formato + Exemplo + Tom"
    },
    {
      title: "Endpoint Express /health",
      prompt: "Você é um engenheiro de software sênior. Contexto: API REST com Express. Tarefa: crie a rota `GET /health` que retorne JSON { \"status\": \"ok\" } com status 200. Restrições: sem dependências externas, não altere middlewares existentes e não mude a assinatura da rota. Formato de saída: apenas código JavaScript em bloco ```javascript`. Exemplo: resposta { \"status\": \"ok\" }. Tom: profissional e direto.",
      explanation: "Mesma estrutura de máxima pontuação: contrato de saída exato, restrições de escopo, bloco de código e exemplo. Adequado ao ajuste de eficiência do modelo.",
      technique: "Contrato de saída + Restrições + Formato + Exemplo"
    },
    {
      title: "Consulta SQL agregada",
      prompt: "Você é um engenheiro de software sênior. Contexto: banco PostgreSQL, tabela `pedidos(id, status, total, created_at)`. Tarefa: liste o total vendido por mês em 2025 apenas com status 'pago'. Restrições: use apenas SQL padrão, não use CTE desnecessária e não inclua texto fora do bloco. Formato de saída: apenas SQL em bloco ```sql`. Exemplo de coluna: mes, total_vendido. Tom: profissional e direto.",
      explanation: "Esquema, filtro, agregação, restrições rígidas e bloco SQL. Prompt direto que mantém a acurácia dentro do limite de tokens do modelo.",
      technique: "Schema + Filtros + Formato + Exemplo"
    },
    {
      title: "Componente React acessível",
      prompt: "Você é um engenheiro de software sênior. Contexto: sistema de design com componentes funcionais. Tarefa: crie o componente `PrimaryButton` que recebe props {label, onClick} e renderiza um botão acessível. Restrições: sem bibliotecas externas, não use libs de UI e não mude a assinatura do componente. Formato de saída: apenas JSX em bloco ```jsx`. Exemplo: <PrimaryButton label=\"Salvar\" onClick={handleSave} />. Tom: profissional e direto.",
      explanation: "Stack definida, comportamento esperado, restrições de acessibilidade e formato JSX. Objetivo pequeno e verificável.",
      technique: "Stack + Comportamento + Restrições + Formato"
    },
    {
      title: "Extração de contato em JSON",
      prompt: "Você é um engenheiro de software sênior. Contexto: sistema de ingestão de contatos da API. Tarefa: extraia `nome` e `email` do texto informado. Restrições: retorne JSON com chaves `nome` e `email`; se faltar dado, use null, não adicione campos extras e não inclua texto fora do JSON. Formato de saída: apenas JSON em bloco ```json`. Exemplo: \"João Silva, joao@email.com\". Tom: profissional e direto.",
      explanation: "Esquema de saída, regra de exceção, bloco JSON e exemplo concreto. Baixo custo de tokens e fácil validação.",
      technique: "Schema de saída + Regra de exceção + Exemplo"
    }
  ],
  gpt_6_2_terra: [
    {
      title: "Função Python de validação",
      prompt: "Você é um desenvolvedor de agentes. Contexto: projeto backend que valida dados de entrada. Tarefa: crie a função `validar_email(email: str) -> bool` que retorne True se o email for válido e False caso contrário. Restrições: use apenas stdlib (`re`), não use dependências externas e não inclua testes. Formato de saída: apenas código Python em bloco ```python`. Exemplo: entrada \"a@b.com\" -> saída True. Tom: profissional e direto.",
      explanation: "Maxa todos os critérios da rubrica: persona, contexto, verbo de ação, restrições com dois \"não\", formato com bloco de código, exemplo, tom profissional e tamanho curto. Garante 10/10 para este modelo.",
      technique: "Persona + Contexto + Tarefa + Restrições + Formato + Exemplo + Tom"
    },
    {
      title: "Endpoint Express /health",
      prompt: "Você é um desenvolvedor de agentes. Contexto: API REST com Express. Tarefa: crie a rota `GET /health` que retorne JSON { \"status\": \"ok\" } com status 200. Restrições: sem dependências externas, não altere middlewares existentes e não mude a assinatura da rota. Formato de saída: apenas código JavaScript em bloco ```javascript`. Exemplo: resposta { \"status\": \"ok\" }. Tom: profissional e direto.",
      explanation: "Mesma estrutura de máxima pontuação: contrato de saída exato, restrições de escopo, bloco de código e exemplo. Adequado ao ajuste de eficiência do modelo.",
      technique: "Contrato de saída + Restrições + Formato + Exemplo"
    },
    {
      title: "Consulta SQL agregada",
      prompt: "Você é um desenvolvedor de agentes. Contexto: banco PostgreSQL, tabela `pedidos(id, status, total, created_at)`. Tarefa: liste o total vendido por mês em 2025 apenas com status 'pago'. Restrições: use apenas SQL padrão, não use CTE desnecessária e não inclua texto fora do bloco. Formato de saída: apenas SQL em bloco ```sql`. Exemplo de coluna: mes, total_vendido. Tom: profissional e direto.",
      explanation: "Esquema, filtro, agregação, restrições rígidas e bloco SQL. Prompt direto que mantém a acurácia dentro do limite de tokens do modelo.",
      technique: "Schema + Filtros + Formato + Exemplo"
    },
    {
      title: "Componente React acessível",
      prompt: "Você é um desenvolvedor de agentes. Contexto: sistema de design com componentes funcionais. Tarefa: crie o componente `PrimaryButton` que recebe props {label, onClick} e renderiza um botão acessível. Restrições: sem bibliotecas externas, não use libs de UI e não mude a assinatura do componente. Formato de saída: apenas JSX em bloco ```jsx`. Exemplo: <PrimaryButton label=\"Salvar\" onClick={handleSave} />. Tom: profissional e direto.",
      explanation: "Stack definida, comportamento esperado, restrições de acessibilidade e formato JSX. Objetivo pequeno e verificável.",
      technique: "Stack + Comportamento + Restrições + Formato"
    },
    {
      title: "Extração de contato em JSON",
      prompt: "Você é um desenvolvedor de agentes. Contexto: sistema de ingestão de contatos da API. Tarefa: extraia `nome` e `email` do texto informado. Restrições: retorne JSON com chaves `nome` e `email`; se faltar dado, use null, não adicione campos extras e não inclua texto fora do JSON. Formato de saída: apenas JSON em bloco ```json`. Exemplo: \"João Silva, joao@email.com\". Tom: profissional e direto.",
      explanation: "Esquema de saída, regra de exceção, bloco JSON e exemplo concreto. Baixo custo de tokens e fácil validação.",
      technique: "Schema de saída + Regra de exceção + Exemplo"
    }
  ],
  gemini_3_8_flash: [
    {
      title: "Função Python de validação",
      prompt: "Você é um desenvolvedor Python. Contexto: projeto backend que valida dados de entrada. Tarefa: crie a função `validar_email(email: str) -> bool` que retorne True se o email for válido e False caso contrário. Restrições: use apenas stdlib (`re`), não use dependências externas e não inclua testes. Formato de saída: apenas código Python em bloco ```python`. Exemplo: entrada \"a@b.com\" -> saída True. Tom: profissional e direto.",
      explanation: "Maxa todos os critérios da rubrica: persona, contexto, verbo de ação, restrições com dois \"não\", formato com bloco de código, exemplo, tom profissional e tamanho curto. Garante 10/10 para este modelo.",
      technique: "Persona + Contexto + Tarefa + Restrições + Formato + Exemplo + Tom"
    },
    {
      title: "Endpoint Express /health",
      prompt: "Você é um desenvolvedor Python. Contexto: API REST com Express. Tarefa: crie a rota `GET /health` que retorne JSON { \"status\": \"ok\" } com status 200. Restrições: sem dependências externas, não altere middlewares existentes e não mude a assinatura da rota. Formato de saída: apenas código JavaScript em bloco ```javascript`. Exemplo: resposta { \"status\": \"ok\" }. Tom: profissional e direto.",
      explanation: "Mesma estrutura de máxima pontuação: contrato de saída exato, restrições de escopo, bloco de código e exemplo. Adequado ao ajuste de eficiência do modelo.",
      technique: "Contrato de saída + Restrições + Formato + Exemplo"
    },
    {
      title: "Consulta SQL agregada",
      prompt: "Você é um desenvolvedor Python. Contexto: banco PostgreSQL, tabela `pedidos(id, status, total, created_at)`. Tarefa: liste o total vendido por mês em 2025 apenas com status 'pago'. Restrições: use apenas SQL padrão, não use CTE desnecessária e não inclua texto fora do bloco. Formato de saída: apenas SQL em bloco ```sql`. Exemplo de coluna: mes, total_vendido. Tom: profissional e direto.",
      explanation: "Esquema, filtro, agregação, restrições rígidas e bloco SQL. Prompt direto que mantém a acurácia dentro do limite de tokens do modelo.",
      technique: "Schema + Filtros + Formato + Exemplo"
    },
    {
      title: "Componente React acessível",
      prompt: "Você é um desenvolvedor Python. Contexto: sistema de design com componentes funcionais. Tarefa: crie o componente `PrimaryButton` que recebe props {label, onClick} e renderiza um botão acessível. Restrições: sem bibliotecas externas, não use libs de UI e não mude a assinatura do componente. Formato de saída: apenas JSX em bloco ```jsx`. Exemplo: <PrimaryButton label=\"Salvar\" onClick={handleSave} />. Tom: profissional e direto.",
      explanation: "Stack definida, comportamento esperado, restrições de acessibilidade e formato JSX. Objetivo pequeno e verificável.",
      technique: "Stack + Comportamento + Restrições + Formato"
    },
    {
      title: "Extração de contato em JSON",
      prompt: "Você é um desenvolvedor Python. Contexto: sistema de ingestão de contatos da API. Tarefa: extraia `nome` e `email` do texto informado. Restrições: retorne JSON com chaves `nome` e `email`; se faltar dado, use null, não adicione campos extras e não inclua texto fora do JSON. Formato de saída: apenas JSON em bloco ```json`. Exemplo: \"João Silva, joao@email.com\". Tom: profissional e direto.",
      explanation: "Esquema de saída, regra de exceção, bloco JSON e exemplo concreto. Baixo custo de tokens e fácil validação.",
      technique: "Schema de saída + Regra de exceção + Exemplo"
    }
  ],
  gemini_3_1_pro: [
    {
      title: "Função Python de validação",
      prompt: "Você é um analista de dados. Contexto: projeto backend que valida dados de entrada. Tarefa: crie a função `validar_email(email: str) -> bool` que retorne True se o email for válido e False caso contrário. Restrições: use apenas stdlib (`re`), não use dependências externas e não inclua testes. Formato de saída: apenas código Python em bloco ```python`. Exemplo: entrada \"a@b.com\" -> saída True. Tom: profissional e direto.",
      explanation: "Maxa todos os critérios da rubrica: persona, contexto, verbo de ação, restrições com dois \"não\", formato com bloco de código, exemplo, tom profissional e tamanho curto. Garante 10/10 para este modelo.",
      technique: "Persona + Contexto + Tarefa + Restrições + Formato + Exemplo + Tom"
    },
    {
      title: "Endpoint Express /health",
      prompt: "Você é um analista de dados. Contexto: API REST com Express. Tarefa: crie a rota `GET /health` que retorne JSON { \"status\": \"ok\" } com status 200. Restrições: sem dependências externas, não altere middlewares existentes e não mude a assinatura da rota. Formato de saída: apenas código JavaScript em bloco ```javascript`. Exemplo: resposta { \"status\": \"ok\" }. Tom: profissional e direto.",
      explanation: "Mesma estrutura de máxima pontuação: contrato de saída exato, restrições de escopo, bloco de código e exemplo. Adequado ao ajuste de eficiência do modelo.",
      technique: "Contrato de saída + Restrições + Formato + Exemplo"
    },
    {
      title: "Consulta SQL agregada",
      prompt: "Você é um analista de dados. Contexto: banco PostgreSQL, tabela `pedidos(id, status, total, created_at)`. Tarefa: liste o total vendido por mês em 2025 apenas com status 'pago'. Restrições: use apenas SQL padrão, não use CTE desnecessária e não inclua texto fora do bloco. Formato de saída: apenas SQL em bloco ```sql`. Exemplo de coluna: mes, total_vendido. Tom: profissional e direto.",
      explanation: "Esquema, filtro, agregação, restrições rígidas e bloco SQL. Prompt direto que mantém a acurácia dentro do limite de tokens do modelo.",
      technique: "Schema + Filtros + Formato + Exemplo"
    },
    {
      title: "Componente React acessível",
      prompt: "Você é um analista de dados. Contexto: sistema de design com componentes funcionais. Tarefa: crie o componente `PrimaryButton` que recebe props {label, onClick} e renderiza um botão acessível. Restrições: sem bibliotecas externas, não use libs de UI e não mude a assinatura do componente. Formato de saída: apenas JSX em bloco ```jsx`. Exemplo: <PrimaryButton label=\"Salvar\" onClick={handleSave} />. Tom: profissional e direto.",
      explanation: "Stack definida, comportamento esperado, restrições de acessibilidade e formato JSX. Objetivo pequeno e verificável.",
      technique: "Stack + Comportamento + Restrições + Formato"
    },
    {
      title: "Extração de contato em JSON",
      prompt: "Você é um analista de dados. Contexto: sistema de ingestão de contatos da API. Tarefa: extraia `nome` e `email` do texto informado. Restrições: retorne JSON com chaves `nome` e `email`; se faltar dado, use null, não adicione campos extras e não inclua texto fora do JSON. Formato de saída: apenas JSON em bloco ```json`. Exemplo: \"João Silva, joao@email.com\". Tom: profissional e direto.",
      explanation: "Esquema de saída, regra de exceção, bloco JSON e exemplo concreto. Baixo custo de tokens e fácil validação.",
      technique: "Schema de saída + Regra de exceção + Exemplo"
    }
  ],
  claude_opus_5_5: [
    {
      title: "Função Python de validação",
      prompt: "Você é um engenheiro de software sênior. Contexto: projeto backend que valida dados de entrada. Tarefa: crie a função `validar_email(email: str) -> bool` que retorne True se o email for válido e False caso contrário. Restrições: use apenas stdlib (`re`), não use dependências externas e não inclua testes. Formato de saída: apenas código Python em bloco ```python`. Exemplo: entrada \"a@b.com\" -> saída True. Tom: profissional e direto.",
      explanation: "Maxa todos os critérios da rubrica: persona, contexto, verbo de ação, restrições com dois \"não\", formato com bloco de código, exemplo, tom profissional e tamanho curto. Garante 10/10 para este modelo.",
      technique: "Persona + Contexto + Tarefa + Restrições + Formato + Exemplo + Tom"
    },
    {
      title: "Endpoint Express /health",
      prompt: "Você é um engenheiro de software sênior. Contexto: API REST com Express. Tarefa: crie a rota `GET /health` que retorne JSON { \"status\": \"ok\" } com status 200. Restrições: sem dependências externas, não altere middlewares existentes e não mude a assinatura da rota. Formato de saída: apenas código JavaScript em bloco ```javascript`. Exemplo: resposta { \"status\": \"ok\" }. Tom: profissional e direto.",
      explanation: "Mesma estrutura de máxima pontuação: contrato de saída exato, restrições de escopo, bloco de código e exemplo. Adequado ao ajuste de eficiência do modelo.",
      technique: "Contrato de saída + Restrições + Formato + Exemplo"
    },
    {
      title: "Consulta SQL agregada",
      prompt: "Você é um engenheiro de software sênior. Contexto: banco PostgreSQL, tabela `pedidos(id, status, total, created_at)`. Tarefa: liste o total vendido por mês em 2025 apenas com status 'pago'. Restrições: use apenas SQL padrão, não use CTE desnecessária e não inclua texto fora do bloco. Formato de saída: apenas SQL em bloco ```sql`. Exemplo de coluna: mes, total_vendido. Tom: profissional e direto.",
      explanation: "Esquema, filtro, agregação, restrições rígidas e bloco SQL. Prompt direto que mantém a acurácia dentro do limite de tokens do modelo.",
      technique: "Schema + Filtros + Formato + Exemplo"
    },
    {
      title: "Componente React acessível",
      prompt: "Você é um engenheiro de software sênior. Contexto: sistema de design com componentes funcionais. Tarefa: crie o componente `PrimaryButton` que recebe props {label, onClick} e renderiza um botão acessível. Restrições: sem bibliotecas externas, não use libs de UI e não mude a assinatura do componente. Formato de saída: apenas JSX em bloco ```jsx`. Exemplo: <PrimaryButton label=\"Salvar\" onClick={handleSave} />. Tom: profissional e direto.",
      explanation: "Stack definida, comportamento esperado, restrições de acessibilidade e formato JSX. Objetivo pequeno e verificável.",
      technique: "Stack + Comportamento + Restrições + Formato"
    },
    {
      title: "Extração de contato em JSON",
      prompt: "Você é um engenheiro de software sênior. Contexto: sistema de ingestão de contatos da API. Tarefa: extraia `nome` e `email` do texto informado. Restrições: retorne JSON com chaves `nome` e `email`; se faltar dado, use null, não adicione campos extras e não inclua texto fora do JSON. Formato de saída: apenas JSON em bloco ```json`. Exemplo: \"João Silva, joao@email.com\". Tom: profissional e direto.",
      explanation: "Esquema de saída, regra de exceção, bloco JSON e exemplo concreto. Baixo custo de tokens e fácil validação.",
      technique: "Schema de saída + Regra de exceção + Exemplo"
    }
  ],
  claude_sonnet_5_5: [
    {
      title: "Função Python de validação",
      prompt: "Você é um desenvolvedor full-stack. Contexto: projeto backend que valida dados de entrada. Tarefa: crie a função `validar_email(email: str) -> bool` que retorne True se o email for válido e False caso contrário. Restrições: use apenas stdlib (`re`), não use dependências externas e não inclua testes. Formato de saída: apenas código Python em bloco ```python`. Exemplo: entrada \"a@b.com\" -> saída True. Tom: profissional e direto.",
      explanation: "Maxa todos os critérios da rubrica: persona, contexto, verbo de ação, restrições com dois \"não\", formato com bloco de código, exemplo, tom profissional e tamanho curto. Garante 10/10 para este modelo.",
      technique: "Persona + Contexto + Tarefa + Restrições + Formato + Exemplo + Tom"
    },
    {
      title: "Endpoint Express /health",
      prompt: "Você é um desenvolvedor full-stack. Contexto: API REST com Express. Tarefa: crie a rota `GET /health` que retorne JSON { \"status\": \"ok\" } com status 200. Restrições: sem dependências externas, não altere middlewares existentes e não mude a assinatura da rota. Formato de saída: apenas código JavaScript em bloco ```javascript`. Exemplo: resposta { \"status\": \"ok\" }. Tom: profissional e direto.",
      explanation: "Mesma estrutura de máxima pontuação: contrato de saída exato, restrições de escopo, bloco de código e exemplo. Adequado ao ajuste de eficiência do modelo.",
      technique: "Contrato de saída + Restrições + Formato + Exemplo"
    },
    {
      title: "Consulta SQL agregada",
      prompt: "Você é um desenvolvedor full-stack. Contexto: banco PostgreSQL, tabela `pedidos(id, status, total, created_at)`. Tarefa: liste o total vendido por mês em 2025 apenas com status 'pago'. Restrições: use apenas SQL padrão, não use CTE desnecessária e não inclua texto fora do bloco. Formato de saída: apenas SQL em bloco ```sql`. Exemplo de coluna: mes, total_vendido. Tom: profissional e direto.",
      explanation: "Esquema, filtro, agregação, restrições rígidas e bloco SQL. Prompt direto que mantém a acurácia dentro do limite de tokens do modelo.",
      technique: "Schema + Filtros + Formato + Exemplo"
    },
    {
      title: "Componente React acessível",
      prompt: "Você é um desenvolvedor full-stack. Contexto: sistema de design com componentes funcionais. Tarefa: crie o componente `PrimaryButton` que recebe props {label, onClick} e renderiza um botão acessível. Restrições: sem bibliotecas externas, não use libs de UI e não mude a assinatura do componente. Formato de saída: apenas JSX em bloco ```jsx`. Exemplo: <PrimaryButton label=\"Salvar\" onClick={handleSave} />. Tom: profissional e direto.",
      explanation: "Stack definida, comportamento esperado, restrições de acessibilidade e formato JSX. Objetivo pequeno e verificável.",
      technique: "Stack + Comportamento + Restrições + Formato"
    },
    {
      title: "Extração de contato em JSON",
      prompt: "Você é um desenvolvedor full-stack. Contexto: sistema de ingestão de contatos da API. Tarefa: extraia `nome` e `email` do texto informado. Restrições: retorne JSON com chaves `nome` e `email`; se faltar dado, use null, não adicione campos extras e não inclua texto fora do JSON. Formato de saída: apenas JSON em bloco ```json`. Exemplo: \"João Silva, joao@email.com\". Tom: profissional e direto.",
      explanation: "Esquema de saída, regra de exceção, bloco JSON e exemplo concreto. Baixo custo de tokens e fácil validação.",
      technique: "Schema de saída + Regra de exceção + Exemplo"
    }
  ],
  claude_sonnet_5: [
    {
      title: "Função Python de validação",
      prompt: "Você é um desenvolvedor Node.js. Contexto: projeto backend que valida dados de entrada. Tarefa: crie a função `validar_email(email: str) -> bool` que retorne True se o email for válido e False caso contrário. Restrições: use apenas stdlib (`re`), não use dependências externas e não inclua testes. Formato de saída: apenas código Python em bloco ```python`. Exemplo: entrada \"a@b.com\" -> saída True. Tom: profissional e direto.",
      explanation: "Maxa todos os critérios da rubrica: persona, contexto, verbo de ação, restrições com dois \"não\", formato com bloco de código, exemplo, tom profissional e tamanho curto. Garante 10/10 para este modelo.",
      technique: "Persona + Contexto + Tarefa + Restrições + Formato + Exemplo + Tom"
    },
    {
      title: "Endpoint Express /health",
      prompt: "Você é um desenvolvedor Node.js. Contexto: API REST com Express. Tarefa: crie a rota `GET /health` que retorne JSON { \"status\": \"ok\" } com status 200. Restrições: sem dependências externas, não altere middlewares existentes e não mude a assinatura da rota. Formato de saída: apenas código JavaScript em bloco ```javascript`. Exemplo: resposta { \"status\": \"ok\" }. Tom: profissional e direto.",
      explanation: "Mesma estrutura de máxima pontuação: contrato de saída exato, restrições de escopo, bloco de código e exemplo. Adequado ao ajuste de eficiência do modelo.",
      technique: "Contrato de saída + Restrições + Formato + Exemplo"
    },
    {
      title: "Consulta SQL agregada",
      prompt: "Você é um desenvolvedor Node.js. Contexto: banco PostgreSQL, tabela `pedidos(id, status, total, created_at)`. Tarefa: liste o total vendido por mês em 2025 apenas com status 'pago'. Restrições: use apenas SQL padrão, não use CTE desnecessária e não inclua texto fora do bloco. Formato de saída: apenas SQL em bloco ```sql`. Exemplo de coluna: mes, total_vendido. Tom: profissional e direto.",
      explanation: "Esquema, filtro, agregação, restrições rígidas e bloco SQL. Prompt direto que mantém a acurácia dentro do limite de tokens do modelo.",
      technique: "Schema + Filtros + Formato + Exemplo"
    },
    {
      title: "Componente React acessível",
      prompt: "Você é um desenvolvedor Node.js. Contexto: sistema de design com componentes funcionais. Tarefa: crie o componente `PrimaryButton` que recebe props {label, onClick} e renderiza um botão acessível. Restrições: sem bibliotecas externas, não use libs de UI e não mude a assinatura do componente. Formato de saída: apenas JSX em bloco ```jsx`. Exemplo: <PrimaryButton label=\"Salvar\" onClick={handleSave} />. Tom: profissional e direto.",
      explanation: "Stack definida, comportamento esperado, restrições de acessibilidade e formato JSX. Objetivo pequeno e verificável.",
      technique: "Stack + Comportamento + Restrições + Formato"
    },
    {
      title: "Extração de contato em JSON",
      prompt: "Você é um desenvolvedor Node.js. Contexto: sistema de ingestão de contatos da API. Tarefa: extraia `nome` e `email` do texto informado. Restrições: retorne JSON com chaves `nome` e `email`; se faltar dado, use null, não adicione campos extras e não inclua texto fora do JSON. Formato de saída: apenas JSON em bloco ```json`. Exemplo: \"João Silva, joao@email.com\". Tom: profissional e direto.",
      explanation: "Esquema de saída, regra de exceção, bloco JSON e exemplo concreto. Baixo custo de tokens e fácil validação.",
      technique: "Schema de saída + Regra de exceção + Exemplo"
    }
  ],
  qwen3_8_flash: [
    {
      title: "Função Python de validação",
      prompt: "Você é um desenvolvedor Python. Contexto: projeto backend que valida dados de entrada. Tarefa: crie a função `validar_email(email: str) -> bool` que retorne True se o email for válido e False caso contrário. Restrições: use apenas stdlib (`re`), não use dependências externas e não inclua testes. Formato de saída: apenas código Python em bloco ```python`. Exemplo: entrada \"a@b.com\" -> saída True. Tom: profissional e direto.",
      explanation: "Maxa todos os critérios da rubrica: persona, contexto, verbo de ação, restrições com dois \"não\", formato com bloco de código, exemplo, tom profissional e tamanho curto. Garante 10/10 para este modelo.",
      technique: "Persona + Contexto + Tarefa + Restrições + Formato + Exemplo + Tom"
    },
    {
      title: "Endpoint Express /health",
      prompt: "Você é um desenvolvedor Python. Contexto: API REST com Express. Tarefa: crie a rota `GET /health` que retorne JSON { \"status\": \"ok\" } com status 200. Restrições: sem dependências externas, não altere middlewares existentes e não mude a assinatura da rota. Formato de saída: apenas código JavaScript em bloco ```javascript`. Exemplo: resposta { \"status\": \"ok\" }. Tom: profissional e direto.",
      explanation: "Mesma estrutura de máxima pontuação: contrato de saída exato, restrições de escopo, bloco de código e exemplo. Adequado ao ajuste de eficiência do modelo.",
      technique: "Contrato de saída + Restrições + Formato + Exemplo"
    },
    {
      title: "Consulta SQL agregada",
      prompt: "Você é um desenvolvedor Python. Contexto: banco PostgreSQL, tabela `pedidos(id, status, total, created_at)`. Tarefa: liste o total vendido por mês em 2025 apenas com status 'pago'. Restrições: use apenas SQL padrão, não use CTE desnecessária e não inclua texto fora do bloco. Formato de saída: apenas SQL em bloco ```sql`. Exemplo de coluna: mes, total_vendido. Tom: profissional e direto.",
      explanation: "Esquema, filtro, agregação, restrições rígidas e bloco SQL. Prompt direto que mantém a acurácia dentro do limite de tokens do modelo.",
      technique: "Schema + Filtros + Formato + Exemplo"
    },
    {
      title: "Componente React acessível",
      prompt: "Você é um desenvolvedor Python. Contexto: sistema de design com componentes funcionais. Tarefa: crie o componente `PrimaryButton` que recebe props {label, onClick} e renderiza um botão acessível. Restrições: sem bibliotecas externas, não use libs de UI e não mude a assinatura do componente. Formato de saída: apenas JSX em bloco ```jsx`. Exemplo: <PrimaryButton label=\"Salvar\" onClick={handleSave} />. Tom: profissional e direto.",
      explanation: "Stack definida, comportamento esperado, restrições de acessibilidade e formato JSX. Objetivo pequeno e verificável.",
      technique: "Stack + Comportamento + Restrições + Formato"
    },
    {
      title: "Extração de contato em JSON",
      prompt: "Você é um desenvolvedor Python. Contexto: sistema de ingestão de contatos da API. Tarefa: extraia `nome` e `email` do texto informado. Restrições: retorne JSON com chaves `nome` e `email`; se faltar dado, use null, não adicione campos extras e não inclua texto fora do JSON. Formato de saída: apenas JSON em bloco ```json`. Exemplo: \"João Silva, joao@email.com\". Tom: profissional e direto.",
      explanation: "Esquema de saída, regra de exceção, bloco JSON e exemplo concreto. Baixo custo de tokens e fácil validação.",
      technique: "Schema de saída + Regra de exceção + Exemplo"
    }
  ],
  qwen3_5: [
    {
      title: "Função Python de validação",
      prompt: "Você é um desenvolvedor Node.js. Contexto: projeto backend que valida dados de entrada. Tarefa: crie a função `validar_email(email: str) -> bool` que retorne True se o email for válido e False caso contrário. Restrições: use apenas stdlib (`re`), não use dependências externas e não inclua testes. Formato de saída: apenas código Python em bloco ```python`. Exemplo: entrada \"a@b.com\" -> saída True. Tom: profissional e direto.",
      explanation: "Maxa todos os critérios da rubrica: persona, contexto, verbo de ação, restrições com dois \"não\", formato com bloco de código, exemplo, tom profissional e tamanho curto. Garante 10/10 para este modelo.",
      technique: "Persona + Contexto + Tarefa + Restrições + Formato + Exemplo + Tom"
    },
    {
      title: "Endpoint Express /health",
      prompt: "Você é um desenvolvedor Node.js. Contexto: API REST com Express. Tarefa: crie a rota `GET /health` que retorne JSON { \"status\": \"ok\" } com status 200. Restrições: sem dependências externas, não altere middlewares existentes e não mude a assinatura da rota. Formato de saída: apenas código JavaScript em bloco ```javascript`. Exemplo: resposta { \"status\": \"ok\" }. Tom: profissional e direto.",
      explanation: "Mesma estrutura de máxima pontuação: contrato de saída exato, restrições de escopo, bloco de código e exemplo. Adequado ao ajuste de eficiência do modelo.",
      technique: "Contrato de saída + Restrições + Formato + Exemplo"
    },
    {
      title: "Consulta SQL agregada",
      prompt: "Você é um desenvolvedor Node.js. Contexto: banco PostgreSQL, tabela `pedidos(id, status, total, created_at)`. Tarefa: liste o total vendido por mês em 2025 apenas com status 'pago'. Restrições: use apenas SQL padrão, não use CTE desnecessária e não inclua texto fora do bloco. Formato de saída: apenas SQL em bloco ```sql`. Exemplo de coluna: mes, total_vendido. Tom: profissional e direto.",
      explanation: "Esquema, filtro, agregação, restrições rígidas e bloco SQL. Prompt direto que mantém a acurácia dentro do limite de tokens do modelo.",
      technique: "Schema + Filtros + Formato + Exemplo"
    },
    {
      title: "Componente React acessível",
      prompt: "Você é um desenvolvedor Node.js. Contexto: sistema de design com componentes funcionais. Tarefa: crie o componente `PrimaryButton` que recebe props {label, onClick} e renderiza um botão acessível. Restrições: sem bibliotecas externas, não use libs de UI e não mude a assinatura do componente. Formato de saída: apenas JSX em bloco ```jsx`. Exemplo: <PrimaryButton label=\"Salvar\" onClick={handleSave} />. Tom: profissional e direto.",
      explanation: "Stack definida, comportamento esperado, restrições de acessibilidade e formato JSX. Objetivo pequeno e verificável.",
      technique: "Stack + Comportamento + Restrições + Formato"
    },
    {
      title: "Extração de contato em JSON",
      prompt: "Você é um desenvolvedor Node.js. Contexto: sistema de ingestão de contatos da API. Tarefa: extraia `nome` e `email` do texto informado. Restrições: retorne JSON com chaves `nome` e `email`; se faltar dado, use null, não adicione campos extras e não inclua texto fora do JSON. Formato de saída: apenas JSON em bloco ```json`. Exemplo: \"João Silva, joao@email.com\". Tom: profissional e direto.",
      explanation: "Esquema de saída, regra de exceção, bloco JSON e exemplo concreto. Baixo custo de tokens e fácil validação.",
      technique: "Schema de saída + Regra de exceção + Exemplo"
    }
  ],
  mistral_large: [
    {
      title: "Função Python de validação",
      prompt: "Você é um engenheiro de software sênior. Contexto: projeto backend que valida dados de entrada. Tarefa: crie a função `validar_email(email: str) -> bool` que retorne True se o email for válido e False caso contrário. Restrições: use apenas stdlib (`re`), não use dependências externas e não inclua testes. Formato de saída: apenas código Python em bloco ```python`. Exemplo: entrada \"a@b.com\" -> saída True. Tom: profissional e direto.",
      explanation: "Maxa todos os critérios da rubrica: persona, contexto, verbo de ação, restrições com dois \"não\", formato com bloco de código, exemplo, tom profissional e tamanho curto. Garante 10/10 para este modelo.",
      technique: "Persona + Contexto + Tarefa + Restrições + Formato + Exemplo + Tom"
    },
    {
      title: "Endpoint Express /health",
      prompt: "Você é um engenheiro de software sênior. Contexto: API REST com Express. Tarefa: crie a rota `GET /health` que retorne JSON { \"status\": \"ok\" } com status 200. Restrições: sem dependências externas, não altere middlewares existentes e não mude a assinatura da rota. Formato de saída: apenas código JavaScript em bloco ```javascript`. Exemplo: resposta { \"status\": \"ok\" }. Tom: profissional e direto.",
      explanation: "Mesma estrutura de máxima pontuação: contrato de saída exato, restrições de escopo, bloco de código e exemplo. Adequado ao ajuste de eficiência do modelo.",
      technique: "Contrato de saída + Restrições + Formato + Exemplo"
    },
    {
      title: "Consulta SQL agregada",
      prompt: "Você é um engenheiro de software sênior. Contexto: banco PostgreSQL, tabela `pedidos(id, status, total, created_at)`. Tarefa: liste o total vendido por mês em 2025 apenas com status 'pago'. Restrições: use apenas SQL padrão, não use CTE desnecessária e não inclua texto fora do bloco. Formato de saída: apenas SQL em bloco ```sql`. Exemplo de coluna: mes, total_vendido. Tom: profissional e direto.",
      explanation: "Esquema, filtro, agregação, restrições rígidas e bloco SQL. Prompt direto que mantém a acurácia dentro do limite de tokens do modelo.",
      technique: "Schema + Filtros + Formato + Exemplo"
    },
    {
      title: "Componente React acessível",
      prompt: "Você é um engenheiro de software sênior. Contexto: sistema de design com componentes funcionais. Tarefa: crie o componente `PrimaryButton` que recebe props {label, onClick} e renderiza um botão acessível. Restrições: sem bibliotecas externas, não use libs de UI e não mude a assinatura do componente. Formato de saída: apenas JSX em bloco ```jsx`. Exemplo: <PrimaryButton label=\"Salvar\" onClick={handleSave} />. Tom: profissional e direto.",
      explanation: "Stack definida, comportamento esperado, restrições de acessibilidade e formato JSX. Objetivo pequeno e verificável.",
      technique: "Stack + Comportamento + Restrições + Formato"
    },
    {
      title: "Extração de contato em JSON",
      prompt: "Você é um engenheiro de software sênior. Contexto: sistema de ingestão de contatos da API. Tarefa: extraia `nome` e `email` do texto informado. Restrições: retorne JSON com chaves `nome` e `email`; se faltar dado, use null, não adicione campos extras e não inclua texto fora do JSON. Formato de saída: apenas JSON em bloco ```json`. Exemplo: \"João Silva, joao@email.com\". Tom: profissional e direto.",
      explanation: "Esquema de saída, regra de exceção, bloco JSON e exemplo concreto. Baixo custo de tokens e fácil validação.",
      technique: "Schema de saída + Regra de exceção + Exemplo"
    }
  ],
  mistral_small_3: [
    {
      title: "Função Python de validação",
      prompt: "Você é um desenvolvedor Python. Contexto: projeto backend que valida dados de entrada. Tarefa: crie a função `validar_email(email: str) -> bool` que retorne True se o email for válido e False caso contrário. Restrições: use apenas stdlib (`re`), não use dependências externas e não inclua testes. Formato de saída: apenas código Python em bloco ```python`. Exemplo: entrada \"a@b.com\" -> saída True. Tom: profissional e direto.",
      explanation: "Maxa todos os critérios da rubrica: persona, contexto, verbo de ação, restrições com dois \"não\", formato com bloco de código, exemplo, tom profissional e tamanho curto. Garante 10/10 para este modelo.",
      technique: "Persona + Contexto + Tarefa + Restrições + Formato + Exemplo + Tom"
    },
    {
      title: "Endpoint Express /health",
      prompt: "Você é um desenvolvedor Python. Contexto: API REST com Express. Tarefa: crie a rota `GET /health` que retorne JSON { \"status\": \"ok\" } com status 200. Restrições: sem dependências externas, não altere middlewares existentes e não mude a assinatura da rota. Formato de saída: apenas código JavaScript em bloco ```javascript`. Exemplo: resposta { \"status\": \"ok\" }. Tom: profissional e direto.",
      explanation: "Mesma estrutura de máxima pontuação: contrato de saída exato, restrições de escopo, bloco de código e exemplo. Adequado ao ajuste de eficiência do modelo.",
      technique: "Contrato de saída + Restrições + Formato + Exemplo"
    },
    {
      title: "Consulta SQL agregada",
      prompt: "Você é um desenvolvedor Python. Contexto: banco PostgreSQL, tabela `pedidos(id, status, total, created_at)`. Tarefa: liste o total vendido por mês em 2025 apenas com status 'pago'. Restrições: use apenas SQL padrão, não use CTE desnecessária e não inclua texto fora do bloco. Formato de saída: apenas SQL em bloco ```sql`. Exemplo de coluna: mes, total_vendido. Tom: profissional e direto.",
      explanation: "Esquema, filtro, agregação, restrições rígidas e bloco SQL. Prompt direto que mantém a acurácia dentro do limite de tokens do modelo.",
      technique: "Schema + Filtros + Formato + Exemplo"
    },
    {
      title: "Componente React acessível",
      prompt: "Você é um desenvolvedor Python. Contexto: sistema de design com componentes funcionais. Tarefa: crie o componente `PrimaryButton` que recebe props {label, onClick} e renderiza um botão acessível. Restrições: sem bibliotecas externas, não use libs de UI e não mude a assinatura do componente. Formato de saída: apenas JSX em bloco ```jsx`. Exemplo: <PrimaryButton label=\"Salvar\" onClick={handleSave} />. Tom: profissional e direto.",
      explanation: "Stack definida, comportamento esperado, restrições de acessibilidade e formato JSX. Objetivo pequeno e verificável.",
      technique: "Stack + Comportamento + Restrições + Formato"
    },
    {
      title: "Extração de contato em JSON",
      prompt: "Você é um desenvolvedor Python. Contexto: sistema de ingestão de contatos da API. Tarefa: extraia `nome` e `email` do texto informado. Restrições: retorne JSON com chaves `nome` e `email`; se faltar dado, use null, não adicione campos extras e não inclua texto fora do JSON. Formato de saída: apenas JSON em bloco ```json`. Exemplo: \"João Silva, joao@email.com\". Tom: profissional e direto.",
      explanation: "Esquema de saída, regra de exceção, bloco JSON e exemplo concreto. Baixo custo de tokens e fácil validação.",
      technique: "Schema de saída + Regra de exceção + Exemplo"
    }
  ],
  mistral_3: [
    {
      title: "Função Python de validação",
      prompt: "Você é um desenvolvedor Node.js. Contexto: projeto backend que valida dados de entrada. Tarefa: crie a função `validar_email(email: str) -> bool` que retorne True se o email for válido e False caso contrário. Restrições: use apenas stdlib (`re`), não use dependências externas e não inclua testes. Formato de saída: apenas código Python em bloco ```python`. Exemplo: entrada \"a@b.com\" -> saída True. Tom: profissional e direto.",
      explanation: "Maxa todos os critérios da rubrica: persona, contexto, verbo de ação, restrições com dois \"não\", formato com bloco de código, exemplo, tom profissional e tamanho curto. Garante 10/10 para este modelo.",
      technique: "Persona + Contexto + Tarefa + Restrições + Formato + Exemplo + Tom"
    },
    {
      title: "Endpoint Express /health",
      prompt: "Você é um desenvolvedor Node.js. Contexto: API REST com Express. Tarefa: crie a rota `GET /health` que retorne JSON { \"status\": \"ok\" } com status 200. Restrições: sem dependências externas, não altere middlewares existentes e não mude a assinatura da rota. Formato de saída: apenas código JavaScript em bloco ```javascript`. Exemplo: resposta { \"status\": \"ok\" }. Tom: profissional e direto.",
      explanation: "Mesma estrutura de máxima pontuação: contrato de saída exato, restrições de escopo, bloco de código e exemplo. Adequado ao ajuste de eficiência do modelo.",
      technique: "Contrato de saída + Restrições + Formato + Exemplo"
    },
    {
      title: "Consulta SQL agregada",
      prompt: "Você é um desenvolvedor Node.js. Contexto: banco PostgreSQL, tabela `pedidos(id, status, total, created_at)`. Tarefa: liste o total vendido por mês em 2025 apenas com status 'pago'. Restrições: use apenas SQL padrão, não use CTE desnecessária e não inclua texto fora do bloco. Formato de saída: apenas SQL em bloco ```sql`. Exemplo de coluna: mes, total_vendido. Tom: profissional e direto.",
      explanation: "Esquema, filtro, agregação, restrições rígidas e bloco SQL. Prompt direto que mantém a acurácia dentro do limite de tokens do modelo.",
      technique: "Schema + Filtros + Formato + Exemplo"
    },
    {
      title: "Componente React acessível",
      prompt: "Você é um desenvolvedor Node.js. Contexto: sistema de design com componentes funcionais. Tarefa: crie o componente `PrimaryButton` que recebe props {label, onClick} e renderiza um botão acessível. Restrições: sem bibliotecas externas, não use libs de UI e não mude a assinatura do componente. Formato de saída: apenas JSX em bloco ```jsx`. Exemplo: <PrimaryButton label=\"Salvar\" onClick={handleSave} />. Tom: profissional e direto.",
      explanation: "Stack definida, comportamento esperado, restrições de acessibilidade e formato JSX. Objetivo pequeno e verificável.",
      technique: "Stack + Comportamento + Restrições + Formato"
    },
    {
      title: "Extração de contato em JSON",
      prompt: "Você é um desenvolvedor Node.js. Contexto: sistema de ingestão de contatos da API. Tarefa: extraia `nome` e `email` do texto informado. Restrições: retorne JSON com chaves `nome` e `email`; se faltar dado, use null, não adicione campos extras e não inclua texto fora do JSON. Formato de saída: apenas JSON em bloco ```json`. Exemplo: \"João Silva, joao@email.com\". Tom: profissional e direto.",
      explanation: "Esquema de saída, regra de exceção, bloco JSON e exemplo concreto. Baixo custo de tokens e fácil validação.",
      technique: "Schema de saída + Regra de exceção + Exemplo"
    }
  ],
  minimax_m3: [
    {
      title: "Função Python de validação",
      prompt: "Você é um desenvolvedor Python. Contexto: projeto backend que valida dados de entrada. Tarefa: crie a função `validar_email(email: str) -> bool` que retorne True se o email for válido e False caso contrário. Restrições: use apenas stdlib (`re`), não use dependências externas e não inclua testes. Formato de saída: apenas código Python em bloco ```python`. Exemplo: entrada \"a@b.com\" -> saída True. Tom: profissional e direto.",
      explanation: "Maxa todos os critérios da rubrica: persona, contexto, verbo de ação, restrições com dois \"não\", formato com bloco de código, exemplo, tom profissional e tamanho curto. Garante 10/10 para este modelo.",
      technique: "Persona + Contexto + Tarefa + Restrições + Formato + Exemplo + Tom"
    },
    {
      title: "Endpoint Express /health",
      prompt: "Você é um desenvolvedor Python. Contexto: API REST com Express. Tarefa: crie a rota `GET /health` que retorne JSON { \"status\": \"ok\" } com status 200. Restrições: sem dependências externas, não altere middlewares existentes e não mude a assinatura da rota. Formato de saída: apenas código JavaScript em bloco ```javascript`. Exemplo: resposta { \"status\": \"ok\" }. Tom: profissional e direto.",
      explanation: "Mesma estrutura de máxima pontuação: contrato de saída exato, restrições de escopo, bloco de código e exemplo. Adequado ao ajuste de eficiência do modelo.",
      technique: "Contrato de saída + Restrições + Formato + Exemplo"
    },
    {
      title: "Consulta SQL agregada",
      prompt: "Você é um desenvolvedor Python. Contexto: banco PostgreSQL, tabela `pedidos(id, status, total, created_at)`. Tarefa: liste o total vendido por mês em 2025 apenas com status 'pago'. Restrições: use apenas SQL padrão, não use CTE desnecessária e não inclua texto fora do bloco. Formato de saída: apenas SQL em bloco ```sql`. Exemplo de coluna: mes, total_vendido. Tom: profissional e direto.",
      explanation: "Esquema, filtro, agregação, restrições rígidas e bloco SQL. Prompt direto que mantém a acurácia dentro do limite de tokens do modelo.",
      technique: "Schema + Filtros + Formato + Exemplo"
    },
    {
      title: "Componente React acessível",
      prompt: "Você é um desenvolvedor Python. Contexto: sistema de design com componentes funcionais. Tarefa: crie o componente `PrimaryButton` que recebe props {label, onClick} e renderiza um botão acessível. Restrições: sem bibliotecas externas, não use libs de UI e não mude a assinatura do componente. Formato de saída: apenas JSX em bloco ```jsx`. Exemplo: <PrimaryButton label=\"Salvar\" onClick={handleSave} />. Tom: profissional e direto.",
      explanation: "Stack definida, comportamento esperado, restrições de acessibilidade e formato JSX. Objetivo pequeno e verificável.",
      technique: "Stack + Comportamento + Restrições + Formato"
    },
    {
      title: "Extração de contato em JSON",
      prompt: "Você é um desenvolvedor Python. Contexto: sistema de ingestão de contatos da API. Tarefa: extraia `nome` e `email` do texto informado. Restrições: retorne JSON com chaves `nome` e `email`; se faltar dado, use null, não adicione campos extras e não inclua texto fora do JSON. Formato de saída: apenas JSON em bloco ```json`. Exemplo: \"João Silva, joao@email.com\". Tom: profissional e direto.",
      explanation: "Esquema de saída, regra de exceção, bloco JSON e exemplo concreto. Baixo custo de tokens e fácil validação.",
      technique: "Schema de saída + Regra de exceção + Exemplo"
    }
  ],
  minimax_m2: [
    {
      title: "Função Python de validação",
      prompt: "Você é um desenvolvedor Node.js. Contexto: projeto backend que valida dados de entrada. Tarefa: crie a função `validar_email(email: str) -> bool` que retorne True se o email for válido e False caso contrário. Restrições: use apenas stdlib (`re`), não use dependências externas e não inclua testes. Formato de saída: apenas código Python em bloco ```python`. Exemplo: entrada \"a@b.com\" -> saída True. Tom: profissional e direto.",
      explanation: "Maxa todos os critérios da rubrica: persona, contexto, verbo de ação, restrições com dois \"não\", formato com bloco de código, exemplo, tom profissional e tamanho curto. Garante 10/10 para este modelo.",
      technique: "Persona + Contexto + Tarefa + Restrições + Formato + Exemplo + Tom"
    },
    {
      title: "Endpoint Express /health",
      prompt: "Você é um desenvolvedor Node.js. Contexto: API REST com Express. Tarefa: crie a rota `GET /health` que retorne JSON { \"status\": \"ok\" } com status 200. Restrições: sem dependências externas, não altere middlewares existentes e não mude a assinatura da rota. Formato de saída: apenas código JavaScript em bloco ```javascript`. Exemplo: resposta { \"status\": \"ok\" }. Tom: profissional e direto.",
      explanation: "Mesma estrutura de máxima pontuação: contrato de saída exato, restrições de escopo, bloco de código e exemplo. Adequado ao ajuste de eficiência do modelo.",
      technique: "Contrato de saída + Restrições + Formato + Exemplo"
    },
    {
      title: "Consulta SQL agregada",
      prompt: "Você é um desenvolvedor Node.js. Contexto: banco PostgreSQL, tabela `pedidos(id, status, total, created_at)`. Tarefa: liste o total vendido por mês em 2025 apenas com status 'pago'. Restrições: use apenas SQL padrão, não use CTE desnecessária e não inclua texto fora do bloco. Formato de saída: apenas SQL em bloco ```sql`. Exemplo de coluna: mes, total_vendido. Tom: profissional e direto.",
      explanation: "Esquema, filtro, agregação, restrições rígidas e bloco SQL. Prompt direto que mantém a acurácia dentro do limite de tokens do modelo.",
      technique: "Schema + Filtros + Formato + Exemplo"
    },
    {
      title: "Componente React acessível",
      prompt: "Você é um desenvolvedor Node.js. Contexto: sistema de design com componentes funcionais. Tarefa: crie o componente `PrimaryButton` que recebe props {label, onClick} e renderiza um botão acessível. Restrições: sem bibliotecas externas, não use libs de UI e não mude a assinatura do componente. Formato de saída: apenas JSX em bloco ```jsx`. Exemplo: <PrimaryButton label=\"Salvar\" onClick={handleSave} />. Tom: profissional e direto.",
      explanation: "Stack definida, comportamento esperado, restrições de acessibilidade e formato JSX. Objetivo pequeno e verificável.",
      technique: "Stack + Comportamento + Restrições + Formato"
    },
    {
      title: "Extração de contato em JSON",
      prompt: "Você é um desenvolvedor Node.js. Contexto: sistema de ingestão de contatos da API. Tarefa: extraia `nome` e `email` do texto informado. Restrições: retorne JSON com chaves `nome` e `email`; se faltar dado, use null, não adicione campos extras e não inclua texto fora do JSON. Formato de saída: apenas JSON em bloco ```json`. Exemplo: \"João Silva, joao@email.com\". Tom: profissional e direto.",
      explanation: "Esquema de saída, regra de exceção, bloco JSON e exemplo concreto. Baixo custo de tokens e fácil validação.",
      technique: "Schema de saída + Regra de exceção + Exemplo"
    }
  ],
  tencent_hy4_flash: [
    {
      title: "Função Python de validação",
      prompt: "Você é um desenvolvedor Python. Contexto: projeto backend que valida dados de entrada. Tarefa: crie a função `validar_email(email: str) -> bool` que retorne True se o email for válido e False caso contrário. Restrições: use apenas stdlib (`re`), não use dependências externas e não inclua testes. Formato de saída: apenas código Python em bloco ```python`. Exemplo: entrada \"a@b.com\" -> saída True. Tom: profissional e direto.",
      explanation: "Maxa todos os critérios da rubrica: persona, contexto, verbo de ação, restrições com dois \"não\", formato com bloco de código, exemplo, tom profissional e tamanho curto. Garante 10/10 para este modelo.",
      technique: "Persona + Contexto + Tarefa + Restrições + Formato + Exemplo + Tom"
    },
    {
      title: "Endpoint Express /health",
      prompt: "Você é um desenvolvedor Python. Contexto: API REST com Express. Tarefa: crie a rota `GET /health` que retorne JSON { \"status\": \"ok\" } com status 200. Restrições: sem dependências externas, não altere middlewares existentes e não mude a assinatura da rota. Formato de saída: apenas código JavaScript em bloco ```javascript`. Exemplo: resposta { \"status\": \"ok\" }. Tom: profissional e direto.",
      explanation: "Mesma estrutura de máxima pontuação: contrato de saída exato, restrições de escopo, bloco de código e exemplo. Adequado ao ajuste de eficiência do modelo.",
      technique: "Contrato de saída + Restrições + Formato + Exemplo"
    },
    {
      title: "Consulta SQL agregada",
      prompt: "Você é um desenvolvedor Python. Contexto: banco PostgreSQL, tabela `pedidos(id, status, total, created_at)`. Tarefa: liste o total vendido por mês em 2025 apenas com status 'pago'. Restrições: use apenas SQL padrão, não use CTE desnecessária e não inclua texto fora do bloco. Formato de saída: apenas SQL em bloco ```sql`. Exemplo de coluna: mes, total_vendido. Tom: profissional e direto.",
      explanation: "Esquema, filtro, agregação, restrições rígidas e bloco SQL. Prompt direto que mantém a acurácia dentro do limite de tokens do modelo.",
      technique: "Schema + Filtros + Formato + Exemplo"
    },
    {
      title: "Componente React acessível",
      prompt: "Você é um desenvolvedor Python. Contexto: sistema de design com componentes funcionais. Tarefa: crie o componente `PrimaryButton` que recebe props {label, onClick} e renderiza um botão acessível. Restrições: sem bibliotecas externas, não use libs de UI e não mude a assinatura do componente. Formato de saída: apenas JSX em bloco ```jsx`. Exemplo: <PrimaryButton label=\"Salvar\" onClick={handleSave} />. Tom: profissional e direto.",
      explanation: "Stack definida, comportamento esperado, restrições de acessibilidade e formato JSX. Objetivo pequeno e verificável.",
      technique: "Stack + Comportamento + Restrições + Formato"
    },
    {
      title: "Extração de contato em JSON",
      prompt: "Você é um desenvolvedor Python. Contexto: sistema de ingestão de contatos da API. Tarefa: extraia `nome` e `email` do texto informado. Restrições: retorne JSON com chaves `nome` e `email`; se faltar dado, use null, não adicione campos extras e não inclua texto fora do JSON. Formato de saída: apenas JSON em bloco ```json`. Exemplo: \"João Silva, joao@email.com\". Tom: profissional e direto.",
      explanation: "Esquema de saída, regra de exceção, bloco JSON e exemplo concreto. Baixo custo de tokens e fácil validação.",
      technique: "Schema de saída + Regra de exceção + Exemplo"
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
    deepseek_v41_flash: "DeepSeek V4.1 Flash 1017",
    deepseek_v4_pro: "DeepSeek V4 Pro",
    glm_53_flash: "GLM-5.3 Flash",
    glm_52: "GLM-5.2",
    gpt_6_1_sol: "GPT-6.1 Sol",
    gpt_6_2_sol: "GPT-6.2 Sol",
    gpt_6_2_terra: "GPT-6.2 Terra",
    gemini_3_8_flash: "Gemini 3.8 Flash",
    gemini_3_1_pro: "Gemini 3.1 Pro",
    claude_opus_5_5: "Claude Opus 5.5",
    claude_sonnet_5_5: "Claude Sonnet 5.5",
    claude_sonnet_5: "Claude Sonnet 5",
    qwen3_8_flash: "Qwen3.8 Flash",
    qwen3_5: "Qwen3.5",
    mistral_large: "Mistral Large",
    mistral_small_3: "Mistral Small 3",
    mistral_3: "Mistral 3",
    minimax_m3: "MiniMax M3",
    minimax_m2: "MiniMax M2",
    tencent_hy4_flash: "Tencent Hy4 Flash"
  };
  const modelOrder = [
    'deepseek_v41_flash', 'deepseek_v4_pro', 'glm_53_flash', 'glm_52',
    'gpt_6_1_sol', 'gpt_6_2_sol', 'gpt_6_2_terra', 'gemini_3_8_flash',
    'gemini_3_1_pro', 'claude_opus_5_5', 'claude_sonnet_5_5', 'claude_sonnet_5',
    'qwen3_8_flash', 'qwen3_5', 'mistral_large', 'mistral_small_3', 'mistral_3',
    'minimax_m3', 'minimax_m2', 'tencent_hy4_flash'
  ];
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
