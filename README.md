# Aplicação Web de Meteorologia (Protótipo)

Aplicação web desenvolvida no âmbito da unidade curricular de **Programação Web (Front-end)** para consulta de informação meteorológica em tempo real e previsão diária através da API pública **Open-Meteo**.

**Autores:**

* Daniel Costa (`A049785`)
* Rodrigo Silva (`A049559`)

## Descrição do Protótipo

Nesta fase inicial (protótipo), a aplicação está implementada em **React** com **Vite** dentro da pasta `app/` e inclui:

* **Listagem inicial de cidades** (Lisboa, Porto, Faro e Braga) com leitura de dados reais da API Open-Meteo (*Forecast API*): temperatura atual (`2 m`), humidade relativa (`2 m`), velocidade do vento (`10 m`), código meteorológico e previsão diária (mínima, máxima e precipitação).
* **Pesquisa e adição de cidades** por nome através do serviço de geocodificação da Open-Meteo (*Geocoding API*).
* **Gestão de estados de interface:** carregamento (*loading*), lista vazia e tratamento de erros de rede com opção para tentar novamente.

### Próximas etapas previstas

* Estruturação em componentes reutilizáveis (`CityCard`, `SearchBar`, `ForecastTable`, `AlertForm`).
* Integração de serviço REST auxiliar para persistência de favoritos e alertas (`GET`, `POST`, `PUT`, `DELETE`).
* Página de detalhe da cidade (previsão a 7 dias) e formulário de alertas com validação.
* Página de apresentação em HTML semântico, CSS responsivo e JavaScript puro (com vídeo/legendas WebVTT e filtro em tempo real).

## Pré-requisitos e Versões

Para executar o projeto localmente são necessárias as seguintes ferramentas (com as versões recomendadas/utilizadas no desenvolvimento):

* **Node.js:** `v20.x` LTS ou `v22.x` LTS (mínimo `v20.19+` ou `v22.12+` recomendado pelo Vite)
* **npm:** `v10.x` ou superior (incluído com o Node.js)
* **Git:** `v2.40+`

### Principais dependências do projeto (`app/package.json`)

* **React:** `^19.x`
* **React DOM:** `^19.x`
* **Vite (`create-vite`):** `^9.4.0` (ou `^6.x` / `^7.x` conforme template instalado)
* **ESLint:** `^9.x`

*(Nota: Caso pretenda confirmar as versões exatas instaladas na sua máquina, execute `node -v`, `npm -v` e consulte `app/package.json`.)*

## Como executar o projeto localmente

1. **Clonar o repositório:**

   ```bash
   git clone https://github.com/a049785/Weather-browser-IPMAIA.git
   cd Weather-browser-IPMAIA
   ```

2. **Entrar na pasta da aplicação React e instalar as dependências:**

   ```bash
   cd app
   npm install
   ```

3. **Iniciar o servidor de desenvolvimento (Vite):**

   ```bash
   npm run dev
   ```

4. **Abrir no browser:**
   Aceda ao endereço local indicado no terminal (habitualmente `http://localhost:5173`).

## APIs Externas Utilizadas

* **Open-Meteo Geocoding API:** `https://geocoding-api.open-meteo.com/v1/search` (gratuita, sem chave de API, CORS ativo).
* **Open-Meteo Forecast API:** `https://api.open-meteo.com/v1/forecast` (gratuita, sem chave de API, CORS ativo).