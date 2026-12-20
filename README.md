# PromptLab · Avaliação e Melhoria de Prompts

> **Este projeto será lido no início de cada sessão para definir o contexto e os objetivos.**

---

## Visão Geral

**PromptLab** é um site offline (HTML/CSS/JS puro) projetado para ajudar usuários a escrever prompts melhores para inteligência artificial, gastando o mínimo de tokens e obtendo o melhor desempenho possível.

O site **não requer API, cadastro ou instalação**. Basta abrir o `index.html` no navegador para começar a usar.

---

## O que o Projeto Faz

1. **Avalia prompts** — Recebe um prompt e atribui uma nota de 0 a 10, com *breakdown* por 8 critérios técnicos:
   - Clareza do objetivo (20%)
   - Contexto informado (12%)
   - Formato de saída (18%)
   - Restrições/parâmetros (10%)
   - Exemplos (few-shot) (10%)
   - Pessoa/persona (8%)
   - Tom/estilo (7%)
   - Eficiência de tokens (15%)

2. **Adapta notas por modelo** — Cada modelo de IA tem perfil técnico diferente. O site ajusta a nota e o feedback conforme o modelo selecionado:
   - **GPT‑4**: tolera prompts longos, valoriza contexto rico
   - **GPT‑3.5**: sensível a verbosidade, exige prompts curtos
   - **BigPickle**: extremamente sensível a tokens, exige mínima concisão
   - **Nemotron 3.5 Lightning**: equilibrado, contexto essencial
   - **Nemotron 3 Ultra**: alta tolerância a contexto longo

3. **Fornece prompts de referência (10/10)** — Cards calibrados para cada modelo, mostrando exemplos que tiram nota máxima, com explicações técnicas do porquê funcionam.

4. **Modo Desafio** — Mostra um prompt ruim (nota ~3-5/10) e o usuário tenta melhorá-lo. O sistema compara a nota antes/depois.

5. **Cenários de programação** — 5 cenários reais:
   - Gerar função Python
   - Depurar JavaScript
   - Criar testes Jest/React
   - Refatorar TypeScript
   - (e mais...)

6. **Sem dependências** — Zero API, zero telemetria, zero instalação. Funciona offline em qualquer navegador moderno.

---

## Como Usar

1. Abra `index.html` no navegador (Edge, Chrome, Firefox)
2. Selecione o modelo de IA no topo
3. **Modo Avaliar**: Digite ou cole um prompt na textarea e clique em "Avaliar" (ou pressione Enter)
4. Veja a nota 0-10, o *breakdown* por critério e o feedback adaptado ao modelo
5. Clique em "Copiar" para copiar o prompt sugerido (template otimizado)
6. **Modo Desafio**: Clique em "↻ outro desafio" para ver um prompt ruim e tentar melhorá-lo
7. Use o seletor de cenário para mudar entre os diferentes tipos de prompt

---

## Base Técnica da Avaliação

Os critérios de avaliação têm pesos somando 1.0 (100%):

| Critério | Peso | O que mede |
|----------|------|------------|
| Clareza do objetivo | 20% | Verbo de ação + objetivo + largura do prompt |
| Contexto informado | 12% | Palavras-chave de fundo + largura mínima |
| Formato de saída | 18% | Palavras-chave de formato + uso de delimitadores ``` |
| Restrições/parâmetros | 10% | Palavras de limite/proibido; favorável a prompts curtos |
| Exemplos (few-shot) | 10% | Palavras "exemplo"/"exemplos" + presença de dados |
| Pessoa/persona | 8% | "você é", "atue como", "especialista", etc. |
| Tom/estilo | 7% | Palavras de tom/estilo (profissional, casual, etc.) |
| Eficiência de tokens | 15% | Penaliza <5 palavras ou >300 palavras; faixa ótima 5-300 |

Cada critério recebe um score de 0 a 10, e a nota final é a média ponderada destes scores, **ajustada conforme o perfil técnico de cada modelo** (thresholds de tokens, penalties de verbosidade, bônus de contexto).

---

## Modelos Suportados

| Modelo | Threshold (palavras) | Penalidade de Verbosidade | Tolerância a Prompts Longos |
|--------|----------------------|---------------------------|------------------------------|
| **GPT‑4** | 300 | 0.05 | Alta (pode usar prompts extensos) |
| **GPT‑3.5** | 150 | 0.15 | Baixa (exige concisão) |
| **BigPickle** | 100 | 0.3 | Muito-baixa (máximo rigor) |
| **Nemotron 3.5** | 120 | 0.2 | Baixa |
| **Nemotron 3** | 400 | 0.05 | Alta (consuma contexto longo) |

---

## Tecnologias Utilizadas

- **HTML5** — Estrutura da página
- **CSS3** — Estilização *dark mode*, layout responsivo
- **JavaScript Vanilla** — Lógica completa sem bibliotecas externas
- **Zero dependências** — Nada precisa ser instalado ou rodar servidor

---

## Estrutura de Arquivos

```
PromptPerfeito/
├── index.html      # Estrutura da página (3400 bytes)
├── style.css       # Estilos e layout (5772 bytes)
└── app.js          # Lógica completa (22722 bytes)
    ├── modelProfiles: perfis de cada IA
    ├── scenarios: cenários de programação
    ├── maxScorePrompts: exemplos 10/10 por modelo
    ├── analyzePrompt(): converte prompt em scores 0-10
    ├── applyModelProfile(): ajusta score conforme modelo
    ├── evaluatePrompt(): função principal de avaliação
    └── renderização: popula os elementos do DOM
```

---

## Objetivos do Projeto

- [x] Ajrar usuários a escrever prompts melhores
- [x] Ensinar conceitos de *prompt engineering* de forma prática
- [x] Demonstrar como diferentes modelos reagem a diferentes estilos de prompt
- [x] Ser totalmente offline (sem API key necessária)
- [x] Ser educativo e útil para nível intermediário
- [x] Fornecer exemplos reais de prompts de nota máxima

---

## Próximos Passos (Opcional)

- Conectar a APIs reais (OpenAI/Anthropic) para avaliação real
- Adicionar mais cenários (APIs, SQL, shells, etc.)
- Salvar histórico de avaliações no `localStorage`
- Modo comparador lateral a lado de dois modelos
- Mais prompts de referência 10/10 para outros tópicos

---

**PromptLab** — Aprenda a extrair o máximo da IA com o mínimo de tokens.