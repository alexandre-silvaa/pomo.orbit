# Pomo Space

Timer Pomodoro com tema espacial. Cada modo do timer tem a sua luz: o foco é um
sol âmbar, a pausa curta é gelo e a pausa longa é rosa-aurora. A tela inteira
muda de cor junto com o modo.

## Funcionalidades

- **Timer** com três modos: foco (25 min), pausa curta (5 min) e pausa longa
  (15 min). Permite iniciar, pausar, continuar e reiniciar.
- **Ciclos:** a cada 4 focos concluídos vem a pausa longa. O início automático do
  próximo ciclo é opcional.
- **Aviso ao terminar:** um beep curto ao fim de cada ciclo, e o título da aba
  mostra a contagem regressiva enquanto o timer roda.
- **Histórico** dos últimos 7 dias como um mapa estelar: cada foco concluído é uma
  estrela. Uma tabela escondida entrega os mesmos dados a leitores de tela.
- **Configurações** de duração, de quantidade de focos até a pausa longa e de
  início automático, com validação.
- **Persistência local:** configurações e histórico ficam no `localStorage` do
  navegador. Não há backend nem conta de usuário.

## Rotas

| Rota             | Tela                    |
| ---------------- | ----------------------- |
| `/`              | Timer                   |
| `/historico`     | Histórico               |
| `/configuracoes` | Configurações           |

## Stack

- React 19 e TypeScript, com o React Compiler ativado
- Vite 8
- Tailwind CSS 4, com os tokens de design definidos em `@theme`
- React Router, React Hook Form e Yup
- Vitest e Testing Library
- Fontes locais via `@fontsource`: Bricolage Grotesque e Figtree

## Como rodar

```bash
npm install
npm run dev
```

O app abre em `http://localhost:5173`.

| Script               | O que faz                                  |
| -------------------- | ------------------------------------------ |
| `npm run dev`        | Servidor de desenvolvimento                |
| `npm run build`      | Typecheck e build de produção em `dist/`   |
| `npm run preview`    | Serve o build de produção localmente       |
| `npm run lint`       | ESLint                                     |
| `npm test`           | Roda os testes uma vez                     |
| `npm run test:watch` | Testes em modo de observação               |

## Arquitetura

O projeto é organizado por **features**: cada funcionalidade guarda dentro da
própria pasta tudo o que é só dela.

```
src/
├── App.tsx              # Providers + Outlet, sem regra de negócio
├── main.tsx             # Monta a aplicação
├── app/                 # Providers e rotas
├── features/
│   ├── timer/           # Timer, modos, ciclos e aviso sonoro
│   ├── history/         # Histórico diário de focos
│   └── settings/        # Configurações e persistência
├── shared/
│   ├── components/      # Button, Field, Toggle, PageShell
│   ├── config/          # Constantes do app e chaves de storage
│   ├── styles/          # index.css: único lugar com os tokens de design
│   └── utils/           # Tempo, storage, beep
└── test/                # Setup do Vitest
```

Dentro de cada feature:

```
container.tsx      # Estado e regras de negócio, sem HTML
presentation.tsx   # Layout e renderização, sem estado
types.ts           # Tipos da tela
schema.ts          # Validação Yup, só quando há formulário
components/        # Componentes locais, usados na presentation
hooks/             # Hooks locais, usados no container
utils/             # Lógica pura da feature
*.test.ts(x)       # Testes ao lado do código
index.ts           # API pública da feature
```

Regras que valem no projeto:

- **Container → presentation → types.** A presentation só recebe props tipadas e
  renderiza.
- **Uma feature só importa de outra pelo `index.ts`**, nunca por arquivos
  internos.
- **Só vai para `shared/` o que é usado por duas ou mais features.**
- **Design em um lugar só:** cores, fontes e sombras ficam em
  `src/shared/styles/index.css`. Os componentes só usam classes do Tailwind, sem
  hex nem CSS próprio.
- **Variáveis de ambiente** só entram pelo `shared/config`. Hoje o app não usa
  nenhuma.

## Como o timer funciona

- O tempo restante é calculado pelo **horário de término** (`Date.now()`), e não
  somando intervalos. Por isso o timer não atrasa quando a aba fica em segundo
  plano.
- A lógica pura (duração por modo e próximo modo do ciclo) fica em
  `features/timer/utils/timer.ts`, separada da interface e coberta por testes.
- O modo atual é gravado em `data-mode` no `<html>`. O CSS global usa esse
  atributo para trocar a cor da atmosfera da tela.

## Testes

```bash
npm test
```

Cobrem a lógica do timer, o hook `useTimer`, os containers das três features, a
validação das configurações e os utilitários de tempo e storage.

## Deploy

O projeto é um site estático e está pronto para a Vercel. O `vercel.json`
redireciona qualquer rota para o `index.html`, o que permite abrir `/historico`
e `/configuracoes` diretamente pela URL.

- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Variáveis de ambiente:** nenhuma
