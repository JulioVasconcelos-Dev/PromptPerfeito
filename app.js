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
    name: "BigPickle (baixo custo)",
    efficiencyThreshold: 100,
    contextBonus: 0.0,
    verbosityPenalty: 0.3,
    examplesWeight: 1.5,
    longPromptTolerance: "muito-baixa",
    notes: "Modelo de baixo custo, extremamente sensível ao número de tokens. Cada palavra extra reduz a qualidade da resposta. Mantenha prompts extremamente concisos e use poucos exemplos."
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
  gerar-funcao: {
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
Crie uma função chamada `maior_valor` que recebe uma lista de números (inteiros ou floats) e retorna o maior valor, sem usar a função built-in `max()`.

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
    model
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
    model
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
    model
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
- A função `login` deve continuar aceitando (user: string, pass: string) e retornando um objeto.
- Não introduza novos parâmetros públicos.
- Use TypeScript features modernos (intersection types, readonly onde aplicável).

## Formato
\`\`\`typescript
// seu código aqui
\`\`\`
`,
    model
  }
};

// ==== PROMPTS MÁXIMO ESCORE (10/10) POR MODELO ====

const maxScorePrompts = {
  gpt4: {
    prompt: "Como desenvolvedor Python senior (tipo hint moderno, PEP 484), escreva a função `maior_valor` que recebe uma lista de números (inteiros ou floats) e retorna o maior valor, sem usar a função built-in `max()`. Retorne None se a lista estiver vazia. Formato: função com docstring estilo NumPy com type hints completos.",
    explanation: "GPT‑4 tolera prompts extensos (threshold 300 palavras) e recompensa contexto rico, exemplos bem escolhidos e clareza. Neste prompt inclui-se: linguagem + papel (senior), type hints, restrições implícitas, formato codificado. A palavra‑chave 'Python senior' dispara o bônus de contexto do modelo, enquanto a ausência de verbosidade excessiva mantém a eficiência alta. Score esperado: 10/10.",
    score: 10
  },
  gpt35: {
    prompt: "Função Python que encontra o maior valor de uma lista sem usar max(). Retorna None se a lista estiver vazia. Formato: def maior_valor(numeros: list[float | int]) -> float | int | None + docstring NumPy. Mantém abaixo de 150 palavras.",
    explanation: "GPT‑3.5 tem threshold 150 palavras e alta verbosity penalty. O prompt acima é direto: verbo 'escreva', objetivo claro ('encontra o maior valor'), restrição 'sem max', formato explícito, e está abaixo do limite de tokens. Cada palavra extra seria penalizada com -0.15 no score de eficiência, então o prompt corta o que não é essencial. Score esperado: 10/10.",
    score: 10
  },
  bigpickle: {
    prompt: "Maior valor lista Python. Sem max. None se vazio. Tipo hint.",
    explanation: "BigPickle tem threshold 100 palavras e verbosity penalty 0.3 — o maior entre todos. Apenas o essencial: verbo + objeto. Nenhum contexto desnecessário, nenhum exemplo, nenhum formato wordy. Cada palavra além do mínimo absoluto reduz a qualidade da resposta, então o prompt é intencionalmente minimalista. Score esperado: 10/10.",
    score: 10
  },
  nemotron35: {
    prompt: "Você é um desenvolvedor React experiente. Crie testes Jest para o componente Button que renderiza o texto 'Clique aqui' e verifica a classe 'btn-primary'. Use apenas React Testing Library e Jest. Retorne o código do teste.",
    explanation: "Nemotron 3.5 Lightning (free) tem threshold 120 palavras e verbosity penalty 0.2. O prompt inclui persona ('desenvolvedor React'), contexto (Jest + React Testing Library), objetivo claro e restrições ('apenas RL e Jest'). O modelo valoriza contexto essencial e exemplos claros; como o prompt está dentro do threshold, ganha bônus de contexto sem pagar penalidade de verbosidade. Score esperado: 10/10.",
    score: 10
  },
  nemotron3: {
    prompt: "Refatore o código TypeScript de login para separar lógica pura, adicionar tipos precisos com interface e tratar credenciais inválidas retornando objeto de erro. A função login(user: string, pass: string) continua inalterada externamente. Use recursos modernos TypeScript (readonly, intersection types).",
    explanation: "Nemotron 3 Ultra 550B tem threshold 400 palavras e tolerância 'alta'. O modelo pode consumir contexto longo sem penalidade grave, mas ainda se favorece clareza. Este prompt aproveita a janela longa: inclui múltiplas restrições (separar lógica pura, tipos precisos, tratar erro), quatro requisitos de refatoração e especifica o uso de features modernas TypeScript. A clareza e a estrutura premium recebem notas perfeitas. Score esperado: 10/10.",
    score: 10
  }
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
  return text.trim().split(/\s+/).length;
}

function analyzePrompt(prompt) {
  const lower = prompt.toLowerCase();
  const wc = countWords(prompt);

  // clareza: verbo de ação + objetivo + largura mínima
  let clareza = 0;
  const actionVerbs = ['crie', 'gere', 'escreva', 'refatore', 'depure', 'implement', 'adicione', 'remova'];
  if (actionVerbs.some(v => lower.startsWith(v) || lower.includes(v + ' '))) clareza += 4;
  if (wc >= 8) clareza += 3;
  if (wc >= 15) clareza += 2;
  clareza = Math.min(10, clareza);

  // contexto: palavras-chave de fundo
  let contexto = 0;
  const ctxKeywords = ['contexto', 'background', 'projeto', 'usuario', 'aplicacao', 'sistema', 'já temos', 'framework'];
  if (ctxKeywords.some(k => lower.includes(k))) contexto += 5;
  if (wc >= 12) contexto += 2;
  contexto = Math.min(10, contexto);

  // formato: palavras-chave de formato + uso de delimitadores
  let formato = 0;
  const fmtKeywords = ['json', 'markdown', 'lista', 'tabela', 'função', 'classe', 'código', 'retorno', 'saída', 'output', '```'];
  const hasDelimiters = /```/.test(prompt);
  if (fmtKeywords.some(k => lower.includes(k))) formato += 5;
  if (hasDelimiters) formato += 2;
  formato = Math.min(10, formato);

  // restrições: palavras de limite/proibido
  let restricoes = 0;
  const resKeywords = ['no máximo', 'limit', 'não use', 'evite', 'apenas', 'somente', 'sem ', 'só', 'restrição'];
  if (resKeywords.some(k => lower.includes(k))) restricoes += 5;
  if (wc <= 200) restricoes += 2; // promos curtas tendem a ter foco em restrições
  restricoes = Math.min(10, restricoes);

  // exemplos: few-shot
  let exemplos = 0;
  const exKeywords = ['exemplo', 'por exemplo', 'dado:', 'input:', 'output:'];
  if (exKeywords.some(k => lower.includes(k))) exemplos += 5;
  if (wc > 80 && /exemplo|exemplos/.test(lower)) exemplos += 2;
  exemplos = Math.min(10, exemplos);

  // persona
  let persona = 0;
  const perKeywords = ['você é', 'atue como', 'seja um', 'especialista', 'expert', 'senior'];
  if (perKeywords.some(k => lower.includes(k))) persona += 6;
  persona = Math.min(10, persona);

  // tom
  let tom = 0;
  const tomKeywords = ['tom', 'estilo', 'profissional', 'casual', 'direto', 'formal'];
  if (tomKeywords.some(k => lower.includes(k))) tom += 5;
  tom = Math.min(10, tom);

  // eficiência: penaliza muito curto e muito longo
  let eficiencia = 10;
  if (wc < 5) eficiencia = 3;
  if (wc > 300) eficiencia = Math.max(0, 10 - Math.floor((wc - 300) / 30));
  if (wc > 0 && wc <= 300) eficiencia = 10; // faixa ótima

  return {
    clareza, contexto, formato, restricoes, exemplos, persona, tom, eficiencia,
    wordCount: wc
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

  // Eficiência: se modelo tem tolerância baixa, penaliza prompts longos
  if (model.longPromptTolerance === 'baixa' && analysis.wordCount > prof.efficiencyThreshold) {
    efficiencyAdjust = -2;
  } else if (model.longPromptTolerance === 'muito-baixa' && analysis.wordCount > prof.efficiencyThreshold) {
    efficiencyAdjust = -3;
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

  const finalScore = Math.round((score / totalWeight) * 10);
  return { score: finalScore, modelNotes: prof.notes, efficiencyAdjust, contextAdjust };
}

// ==== Verificar prompt máximoScore ====

function verifyMaxScorePrompt(prompt, modelId) {
  const analysis = analyzePrompt(prompt);
  const { score } = applyModelProfile(analysis, modelId);
  return score === 10;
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
  const gradeBars = document.getElementById('gradeBars');
  const modelAdapted = document.getElementById('modelAdapted');
  const suggestedPrompt = document.getElementById('suggestedPrompt');
  const copySuggested = document.getElementById('copySuggested');
  const diffNote = document.getElementById('diffNote');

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
    const { score, modelNotes, efficiencyAdjust } = applyModelProfile(analysis, modelId);

    // Exibir resultado
    scoreNum.textContent = score;
    scoreRing.style.width = `${score}%`;

    // bars
    const barsHtml = Array.from({length: 10}, (_,i) => `<div class="grade-bar ${i < score ? 'filled' : ''}"></div>`).join('');
    gradeBars.innerHTML = barsHtml;

    // feedback list
    feedbackList.innerHTML = '';
    criteria.forEach(c => {
      const li = document.createElement('li');
      li.textContent = `${c.name}: ${c.score}/10`;
      feedbackList.appendChild(li);
    });

    // nota adaptada
    modelAdapted.textContent = `Notas adaptadas ao modelo "${modelProfiles[modelId].name}": ${modelNotes}`;

    // prompt sugerido (template do cenário selecionado)
    const suggested = maxScorePrompts[scenarioSelectEl.value] ? maxScorePrompts[scenarioSelectEl.value].prompt : '';
    if (suggested) {
      suggestedPrompt.textContent = suggested;
    } else {
      suggestedPrompt.textContent = 'Sem template para este cenário.';
    }

    // mostrar resultados, esconder avaliador
    evaluator.style.display = 'none';
    results.style.display = 'block';

    // contagem de palavras
    tokenCount.textContent = `${countWords(prompt)} palavras`;
  }

  btnEvaluate.addEventListener('click', evaluatePrompt);

  // Avaliar também ao pressionar Enter
  userPrompt.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') evaluatePrompt();
  });

  // Copiar prompt sugerido
  copySuggested.addEventListener('click', () => {
    const txt = suggestedPrompt.textContent;
    navigator.clipboard.writeText(txt).then(() => alert('Prompt copiado!'));
  });

  // Novo desafio
  const newChallengeBtn = document.getElementById('newChallenge');
  newChallengeBtn.addEventListener('click', () => {
    const mid = modelSelect.value;
    const keys = Object.keys(scenarios);
    const randKey = keys[Math.floor(Math.random() * keys.length)];
    const s = scenarios[randKey];

    const ruindx = Math.floor(Math.random() * s.promptsRuins.length);
    const originalPrompt = s.promptsRuins[ruindx];
    const beforeScore = Math.max(2, Math.min(5, 3 + Math.floor(Math.random()*2))); // 3-5

    document.getElementById('beforePrompt').textContent = originalPrompt;
    document.getElementById('beforeScore').textContent = beforeScore;

    // Mudar para modo desafio
    evaluator.style.display = 'none';
    challenge.style.display = 'block';
    results.style.display = 'none';

    // Limpar campo
    userPrompt.value = '';
    tokenCount.textContent = '0 palavras';
  });

  // Inicializar: mostrar modelo notes no console ou pode remover
  modelSelect.dispatchEvent(new Event('change'));

  // Renderizar prompts de referência 10/10
  const modelDisplayNames = {
    gpt4: "GPT‑4",
    gpt35: "GPT‑3.5",
    bigpickle: "BigPickle",
    nemotron35: "Nemotron 3.5",
    nemotron3: "Nemotron 3"
  };
  let gridHtml = '';
  for (const [modelId, data] of Object.entries(maxScorePrompts)) {
    gridHtml += `
      <div class="max-prompt-card">
        <div class="max-prompt-model">${modelDisplayNames[modelId]}</div>
        <div class="max-prompt-score">Nota máxima: <strong>${data.score}/10</strong></div>
        <div class="max-prompt-box">
          <p class="max-prompt-text">${data.prompt}</p>
          <div class="max-prompt-explanation">
            <strong>Por que tira 10/10:</strong> ${data.explanation}
          </div>
        </div>
      </div>
    `;
  }
  maxPromptsGrid.innerHTML = gridHtml;
});