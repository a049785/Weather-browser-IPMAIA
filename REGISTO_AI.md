# Registo de IA · Projeto (M3) · Aplicação Web de Meteorologia

Daniel Costa (`A049785`)
Rodrigo Silva (`A049559`)

Nível de IA permitido: **3 — IA colaborativa**. A IA pode sugerir e explicar código e comandos; a decisão, a verificação e a explicação são de quem entrega.

## 1. Ferramentas usadas

- Gemini

## 2. Pedidos feitos

1. Verificar se a API pública Open-Meteo é gratuita e quais as condições de utilização para projetos não comerciais.
2. Definir os primeiros passos para o protótipo em React (Vite) ligado à Open-Meteo com listagem de dados reais, consoante a proposta de trabalho.
3. Gerar o esqueleto inicial dos ficheiros `src/services/meteoApi.js` e `src/App.jsx` para consumir os endpoints de Geocoding e Forecast da Open-Meteo e tratar os estados de carregamento, vazio e erro.

## 3. O que aceitei, o que alterei e o que rejeitei

| Sugestão da IA | Aceitei / alterei / rejeitei | Porquê |
|----------------|------------------------------|--------|
| Criação do projeto Vite + React numa subpasta `app/` dentro do repositório Git | Aceitei | Mantém o repositório organizado para separar a aplicação React da futura página de apresentação em HTML/CSS/JS puro. |
| Estrutura de `src/services/meteoApi.js` com `fetch` aos endpoints de Geocoding e Forecast da Open-Meteo | Aceitei | Corresponde exatamente aos endpoints e variáveis (`temperature_2m`, `relative_humidity_2m`, `wind_speed_10m`, `weather_code` e previsão diária) definidos na proposta. |
| Protótipo inicial em `src/App.jsx` com listagem inicial de cidades (Lisboa, Porto, Faro, Braga), pesquisa e estados de carregamento/erro | Aceitei | Cumpre os requisitos mínimos do protótipo (listagem com dados reais da API e tratamento de erros) de forma simples e fácil de explicar. |
| Escolha do linter `ESLint` e recusa de opções experimentais na inicialização do `create-vite` | Aceitei | Garante estabilidade e verificação estática padrão no projeto React. |
| Sugestão de divisão imediata em múltiplos componentes (`CityCard`, `SearchBar`, etc.) | Adiei (rejeitei nesta fase) | Para o protótipo inicial (P2), mantivemos a estrutura simples num único componente principal para validar primeiro a ligação real à API e os estados de erro. |

## 4. Como verifiquei

- **Pacotes sugeridos pela IA:** Não foram instalados pacotes externos adicionais além do template oficial `react` do `create-vite` (`npm create vite@latest`).
- **Comandos sugeridos:** Todos os comandos (`git clone`, `npm create vite@latest`, `npm install`, `npm run dev`, `git status`, `git add .`, `git commit`, `git push`, `git rev-parse HEAD`) foram lidos e executados passo a passo no terminal integrado do VS Code, confirmando o resultado de cada um.
- **Testes feitos no browser com `npm run dev`:**
  - Confirmou-se que a listagem inicial carrega dados meteorológicos reais (temperatura, humidade, vento e previsão diária) da Open-Meteo para Lisboa, Porto, Faro e Braga.
  - Compararam-se os valores devolvidos com a documentação/interface web da Open-Meteo.
  - Testou-se o estado de erro desligando a ligação à internet e recarregando a página no browser, confirmando a apresentação da mensagem de erro e do botão de nova tentativa.
- **Sincronização Git:** Confirmou-se no GitHub que o commit foi enviado corretamente e obteve-se o respetivo hash.

## 5. Um erro ou limitação da IA

- O exemplo inicial sugerido pela IA incluiu estilos *inline* diretamente no `App.jsx` e manteve toda a lógica num só ficheiro, o que terá de ser refatorado nas próximas etapas para componentes reutilizáveis (`CityCard`, `SearchBar`, `ForecastTable`, `AlertForm`) e folhas de estilo adequadas aos requisitos R4 e R6.