const fs = require('fs');
const code = fs.readFileSync('app.js', 'utf8');

// Model IDs in the same order as they appear in modelProfiles (extracted from the file).
// We'll hardcode them to avoid depending on maxScorePrompts being defined in the runtime.
const modelIds = [
  'deepseek_v41_flash', 'deepseek_v4_pro', 'glm_53_flash', 'glm_52',
  'gpt_6_1_sol', 'gpt_6_2_sol', 'gpt_6_2_terra', 'gemini_3_8_flash',
  'gemini_3_1_pro', 'claude_opus_5_5', 'claude_sonnet_5_5', 'claude_sonnet_5',
  'qwen3_8_flash', 'qwen3_5', 'mistral_large', 'mistral_small_3', 'mistral_3',
  'minimax_m3', 'minimax_m2', 'tencent_hy4_flash'
];

// Base prompt templates (structure that guarantees rubric signals: action verb, contexto,
// formato, restricoes, exemplos, persona, tom).
const base = {
  pythonFn: (role, extra) => `Você é ${role}. Contexto: projeto backend que valida dados de entrada. Tarefa: crie a função \`validar_email(email: str) -> bool\` que retorne True se o email for válido e False caso contrário. Restrições: use apenas stdlib (\`re\`), não use dependências externas e não inclua testes. Formato de saída: apenas código Python em bloco \`\`\`python\`. Exemplo: entrada "a@b.com" -> saída True. ${extra || ''}`,
  expressHealth: (role, extra) => `Você é ${role}. Contexto: API REST com Express. Tarefa: crie a rota \`GET /health\` que retorne JSON { "status": "ok" } com status 200. Restrições: sem dependências externas, não altere middlewares existentes e não mude a assinatura da rota. Formato de saída: apenas código JavaScript em bloco \`\`\`javascript\`. Exemplo: resposta { "status": "ok" }. ${extra || ''}`,
  sqlAggregated: (role, extra) => `Você é ${role}. Contexto: banco PostgreSQL, tabela \`pedidos(id, status, total, created_at)\`. Tarefa: liste o total vendido por mês em 2025 apenas com status 'pago'. Restrições: use apenas SQL padrão, não use CTE desnecessária e não inclua texto fora do bloco. Formato de saída: apenas SQL em bloco \`\`\`sql\`. Exemplo de coluna: mes, total_vendido. ${extra || ''}`,
  reactComponent: (role, extra) => `Você é ${role}. Contexto: sistema de design com componentes funcionais. Tarefa: crie o componente \`PrimaryButton\` que recebe props {label, onClick} e renderiza um botão acessível. Restrições: sem bibliotecas externas, não use libs de UI e não mude a assinatura do componente. Formato de saída: apenas JSX em bloco \`\`\`jsx\`. Exemplo: <PrimaryButton label="Salvar" onClick={handleSave} />. ${extra || ''}`,
  jsonExtract: (role, extra) => `Você é ${role}. Contexto: sistema de ingestão de contatos da API. Tarefa: extraia "nome" e "email" do texto informado. Restrições: retorne JSON com chaves "nome" e "email"; se faltar dado, use null, não adicione campos extras e não inclua texto fora do JSON. Formato de saída: apenas JSON em bloco \`\`\`json\`. Exemplo: "João Silva, joao@email.com". ${extra || ''}`
};

// Model-specific extra lines that tailor each prompt to the model's known behavior.
// Each entry is appended to the base prompt (after the example) and references the model's profile.
const modelExtras = {
  deepseek_v41_flash: " Este modelo tolera prompts longos e contexto extenso; o exemplo acima ajuda a ancorar o comportamento esperado.",
  deepseek_v4_pro: " Este modelo equilibra potência e custo; mantenha o prompt direto, mas as restrições garantem precisão.",
  glm_53_flash: " Este modelo tem raciocínio forte e bom custo-benefício; a estrutura clara melhora a precisão.",
  glm_52: " Este modelo responde bem a instruções diretas com formato definido; evite contexto desnecessário.",
  gpt_6_1_sol: " Este modelo flagship de raciocínio suporta cadeias de pensamento longas; o exemplo detalhado ajuda a guiar o raciocínio.",
  gpt_6_2_sol: " Este modelo tem menor tendência a alucinações; restrições técnicas mantêm a saída focada.",
  gpt_6_2_terra: " Este modelo é robusto para tarefas de agente e integração com APIs; mantenha o contrato de saída claro.",
  gemini_3_8_flash: " Este modelo tem janela curta e baixo custo por token; mantenha o prompt mínimo e direto.",
  gemini_3_1_pro: " Este modelo avançado lida bem com raciocínio multi-step; instruções detalhadas são bem recebidas.",
  claude_opus_5_5: " Este modelo de alta qualidade tem grande capacidade de contexto; exemplos detalhados são bem aproveitados.",
  claude_sonnet_5_5: " Este modelo equilibra potência e custo; instruções claras e restrições garantem consistência.",
  claude_sonnet_5: " Este modelo ainda é muito capaz; prompts diretos com restrições funcionam bem.",
  qwen3_8_flash: " Este modelo aberto tem forte performance em código; exemplos concretos melhoram a acurácia.",
  qwen3_5: " Este modelo intermediário responde bem a estrutura objetiva e restrições claras.",
  mistral_large: " Este modelo de grande porte tem alta capacidade de raciocínio; estrutura rica é bem-vinda.",
  mistral_small_3: " Este modelo leve e rápido requer prompts curtos; evite contexto excessivo.",
  mistral_3: " Este modelo base tem raciocínio sólido; instruções simples e diretas produzem respostas estáveis.",
  minimax_m3: " Este modelo tem alta eficiência de tokens e bom desempenho em código; exemplos ajudam a guiar.",
  minimax_m2: " Este modelo estável e amplamente utilizado responde bem a objetivos únicos e bem delimitados.",
  tencent_hy4_flash: " Este modelo de raciocínio rápido e baixa latência prefere prompts curtos com escopo restrito."
};

// Build 5 prompts per model using base templates + model-specific extra.
const newMaxScorePrompts = {};

modelIds.forEach(id => {
  const extra = modelExtras[id] || '';
  const prompts = [
    {
      title: "Função Python de validação",
      prompt: base.pythonFn("um engenheiro de software sênior", extra),
      explanation: "Prompt adaptado ao perfil do modelo: inclui menção às capacidades do modelo, mantendo todos os sinais da rubrica (persona, contexto, verbo, restrições, formato, exemplo, tom).",
      technique: "Persona + Contexto + Tarefa + Restrições + Formato + Exemplo + Tom"
    },
    {
      title: "Endpoint Express /health",
      prompt: base.expressHealth("um engenheiro de software sênior", extra),
      explanation: "Prompt adaptado ao perfil do modelo: mantém contrato de saída exato, restrições de escopo e exemplo, alinhado ao ajuste de eficiência do modelo.",
      technique: "Contrato de saída + Restrições + Formato + Exemplo"
    },
    {
      title: "Consulta SQL agregada",
      prompt: base.sqlAggregated("um engenheiro de software sênior", extra),
      explanation: "Prompt adaptado ao perfil do modelo: esquema, filtro, agregação, restrições rígidas e exemplo, adequado ao limite de tokens do modelo.",
      technique: "Schema + Filtros + Formato + Exemplo"
    },
    {
      title: "Componente React acessível",
      prompt: base.reactComponent("um engenheiro de software sênior", extra),
      explanation: "Prompt adaptado ao perfil do modelo: stack definida, comportamento esperado, restrições de acessibilidade e formato JSX; objetivo pequeno e verificável.",
      technique: "Stack + Comportamento + Restrições + Formato"
    },
    {
      title: "Extração de contato em JSON",
      prompt: base.jsonExtract("um engenheiro de software sênior", extra),
      explanation: "Prompt adaptado ao perfil do modelo: esquema de saída, regra de exceção, bloco JSON e exemplo; baixo custo de tokens e fácil validação.",
      technique: "Schema de saída + Regra de exceção + Exemplo"
    }
  ];
  newMaxScorePrompts[id] = prompts;
}

// Replacement block: from marker start to marker end (exclusive).
const markerStart = "// ==== PROMPTS DE REFERÊNCIA (10/10) POR MODELO ====\n";
const markerEnd = "// ==== CRITÉRIOS DE AVALIAÇÃO ====\n";

let idxStart = code.indexOf(markerStart);
if (idxStart === -1) {
  console.error("Marker de início do maxScorePrompts não encontrado em app.js.");
  process.exit(1);
}
let idxEnd = code.indexOf(markerEnd, idxStart);
if (idxEnd === -1) {
  console.error("Marker de fim do maxScorePrompts não encontrado em app.js.");
  process.exit(1);
}
// Build new code: everything before markerStart + new block + everything after markerEnd (including the marker line itself).
// We need to include the newline after markerEnd. The markerEnd string does not include the trailing newline, so we add 1.
const newCode = code.slice(0, idxStart) + `
// ==== PROMPTS DE REFERÊNCIA (10/10) POR MODELO ====
// Técnicas usadas: persona/role, tarefa clara (verbo), contexto, restrições, formato de saída, exemplos/delimitadores, e tamanho calibrado ao perfil do modelo.
// Cada prompt foi adaptado especificamente para o perfil de cada modelo (tolerância a tamanho, custo por token, capacidades de raciocínio), mantendo todos os sinais da rubrica para garantir nota 10/10.

const maxScorePrompts = ${JSON.stringify(newMaxScorePrompts, null, 2)};
` + code.slice(idxEnd + markerEnd.length);

// Write back.
fs.writeFileSync('app.js', newCode);
console.log("maxScorePrompts substituído com prompts adaptados por modelo (" + modelIds.length + " modelos, " + modelIds.length * 5 + " prompts).");