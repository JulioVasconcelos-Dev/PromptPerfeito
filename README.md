# PromptPerfeito

**PromptPerfeito** é um laboratório offline (100% no navegador) para avaliar, melhorar e praticar prompts para IA. Foque em prompts claros, objetivos e eficientes em tokens — sem dependências externas, sem cadastro e sem API.

> **Status:** Projeto pessoal de estudo e portfólio · HTML5 + CSS3 + JavaScript vanilla

---

## 🎯 Objetivo

Fornecer um ambiente local e intuitivo para:
- **Avaliar** prompts por modelo (8 critérios + ajuste heurístico)
- **Melhorar** prompts com sugestões e explicações técnicas
- **Praticar** com 10 fases de desafios reais de projeto
- **Referenciar** 100+ prompts de alta qualidade calibrados por modelo

---

## ✨ Funcionalidades

### Avaliador de Prompt (0–10)
- 8 critérios de avaliação: clareza do objetivo, contexto, formato de saída, restrições, exemplos, persona, tom, eficiência de tokens
- Perfis heurísticos para 20+ modelos de IA (DeepSeek, GPT, Gemini, Claude, Qwen, Mistral, MiniMax, Tencent)
- Nota ajustada pelo perfil do modelo (tolerância a tamanho, penalidade de verbosidade, bônus de contexto)
- Feedback detalhado por critério

### Jogo: "Prompt na Prática"
- 10 fases com problemas reais de projeto (landing page, API, SQL, bugfix, refatoração, testes, otimização)
- Nota mínima para passar: 8/10
- Ao errar, mostra o que falta com explicação didática clicável
- Opção de ver prompt exemplo (não copiável) e tentar de novo

### Prompts de Referência (10/10)
- 5 prompts por modelo (100 no total)
- Cada prompt inclui explicação técnica e técnicas usadas (persona, delimitadores, formato, restrições, exemplos)
- Calibrado para atingir 10/10 na rubrica heurística local por modelo

### Cenários de Projeto
- Gerar função Python
- Depurar código JavaScript
- Criar testes Jest (React)
- Refatorar código TypeScript
- E mais cenários comuns no dia a dia

---

## 🚀 Como Usar

1. Abra `index.html` no navegador (duplo clique ou arraste o arquivo para a janela do navegador)
2. Escolha o **modelo** de IA e o **momento do projeto** (início ou durante)
3. Digite seu prompt e clique em **Avaliar** (ou `Ctrl+Enter`)
4. Veja a nota, feedback por critério e o prompt sugerido
5. Desça até **Jogo: Prompt na prática** para treinar com as 10 fases

> **Dica:** Se um JS antigo ficar em cache, abra em janela privada (`Ctrl+Shift+N`) e arraste o `index.html`. O rodapé mostra a build carregada.

---

## 📊 Como a Avaliação Funciona

- Cada critério recebe **0–10** e a nota final é uma **média ponderada** (0–10)
- A nota é ajustada pelo **perfil do modelo** (tolerância a tamanho, penalidade de verbosidade, bônus de contexto/peso de exemplos)
- Regras de fase (jogo/guia):
  - *Início*: definir papel/persona, contexto/stack, objetivo, restrições e formato
  - *Durante*: estado atual + delta + restrição/critério de aceite + formato (sem repetir persona longa)

> **Observação:** A avaliação é **heurística local** (regras/palavras-chave), útil para treinamento e estruturação. Não substitui a avaliação semântica de um modelo de IA.

---

## 🗂️ Estrutura do Projeto

```text
.
├── index.html      # UI e estrutura da página
├── style.css       # Estilização (dark mode, responsivo)
├── app.js          # Lógica: avaliação, perfis, jogo, prompts de referência
└── README.md       # Esta documentação
```

---

## 🛠️ Tecnologias

- **HTML5** + **CSS3** + **JavaScript vanilla** (vanilla JS)
- Sem build system, backend, ou dependências externas
- Funciona totalmente no navegador (offline)
- Dados estáticos definidos nos arquivos JavaScript

---

## 📄 Licença

Uso livre para estudo e adaptação. Projeto pessoal para portfólio e aprendizado em engenharia de prompts.

---

> **PromptPerfeito** — Melhore seus prompts, um de cada vez.