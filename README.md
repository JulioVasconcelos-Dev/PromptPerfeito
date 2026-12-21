# PromptLab

Laboratório local (offline) para **avaliar, melhorar e praticar prompts** para IA, com foco em prompts claros, objetivos e eficientes em tokens.

Sem API, sem cadastro, sem dependências. Abre no navegador.

## O que tem

- **Avaliador de prompt (0–10)** com 8 critérios:
  - clareza do objetivo, contexto, formato de saída, restrições, exemplos, persona, tom, eficiência de tokens.
- **Ajuste por modelo** (perfis heurísticos): GPT-4, GPT-3.5, BigPickle (OpenCode Free), Nemotron 3.5, Nemotron 3.
- **Momento do projeto** (alternância de prompt):
  - **Início do projeto**: definir papel/persona, contexto/stack, objetivo, restrições e formato (a IA ainda não tem contexto).
  - **Durante o projeto**: não repetir contexto longo; informar estado atual + mudança desejada (delta) + escopo/arquivos + restrições e critério de aceite.
- **Prompts de referência (10/10)**: 5 por modelo, com explicação técnica e técnica usada (persona, delimitadores, formato, restrições, exemplos etc.).
- **Jogo “Prompt na prática” (10 fases)**:
  - problemas reais de projeto (landing page, API, SQL, bugfix, refatoração, testes, otimização).
  - nota mínima para passar: **8/10**.
  - ao errar, mostra “o que falta” com explicação didática (clicável).
  - opção de ver prompt exemplo (não copiável) e tentar de novo.

## Como usar

1. Abra `index.html` no navegador (duplo clique).
2. Escolha o **modelo** e o **momento do projeto**.
3. Digite seu prompt e clique **Avaliar** (ou `Ctrl+Enter`).
4. Veja a nota, critérios e o prompt sugerido.
5. Desça até **Jogo: Prompt na prática** para treinar com as 10 fases.

> Dica (Opera GX/Chrome): se um JS antigo ficar em cache, abra em janela privada (`Ctrl+Shift+N`) e arraste o `index.html`. O rodapé mostra a build carregada.

## Como a avaliação funciona (base)

- Cada critério recebe **0–10** e a nota final é uma **média ponderada** (0–10).
- A nota é ajustada pelo **perfil do modelo** (tolerância a tamanho, penalidade de verbosidade, bônus de contexto/peso de exemplos).
- Regras de fase (jogo/guia):
  - *Início*: persona + contexto/stack + formato + restrições.
  - *Durante*: estado atual + delta + restrição/critério de aceite + formato (sem repetir persona longa).

> Observação: a avaliação é **heurística local** (regras/palavras-chave), útil para treino e estruturação. Não substitui a avaliação semântica de um modelo de IA.

## Estrutura

```text
.
├── index.html   # UI
├── style.css    # estilos (dark mode, responsivo)
├── app.js       # lógica: avaliação, perfis, jogo, referências
└── README.md
```

## Tecnologias

- HTML5 + CSS3 + JavaScript (vanilla)
- Sem build, sem backend, sem dependências

## Licença

Uso livre para estudo/adaptação.