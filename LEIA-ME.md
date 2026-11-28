# Demo público para o Upwork — "Ops Console"

Aplicativo de demonstração com dados fictícios (empresa inventada "Acme Supply Co."), em inglês,
para mostrar a clientes do Upwork o tipo de sistema que eu construo. Não usa nenhum dado real.

## Telas

| Caminho | O que mostra |
|---|---|
| `/` | Resultado por canal, com gráficos dos últimos 12 meses |
| `/inventory` | Estoque por produto, dias de cobertura, filtro e busca |
| `/onboarding` | Fila de cadastro de cliente, checagens e botão de aprovar (gravação no ERP é simulada) |
| `/close` | Fechamento do mês: extrato classificado, linhas para revisar, totais por conta |
| `/about` | Explicação do demo e link do perfil no Upwork |

## Rodar no Mac

```
npm install
npm run dev        # abre em http://localhost:3000
```

Para a versão de produção: `npm run build` e depois `npm run start -- -p 3210`.

## Como é feito

- Next.js 16 (App Router), TypeScript, Tailwind 4 e Recharts.
- Sem banco de dados: `src/lib/data.ts` gera tudo a partir de uma semente fixa, então todo
  visitante vê os mesmos números.
- As telas com interação ficam em `src/components/`.
- Antes de mexer no código, ler o `AGENTS.md`: esta versão do Next tem mudanças em relação às antigas.

## Publicar

Hospedado no GitHub Pages, na conta pessoal: https://maleskii.github.io/ops-console-demo/

Para atualizar o site depois de mudar o código:

1. `GITHUB_PAGES=1 npm run build` gera a pasta `out/`.
2. O conteúdo de `out/` (mais um arquivo vazio `.nojekyll`) vai para o ramo `gh-pages` do repositório.

O repositório é público. Não colocar aqui nenhum dado real, de cliente ou de empregador.
