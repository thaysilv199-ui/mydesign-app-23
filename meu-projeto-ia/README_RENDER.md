
# Guia de Deploy no Render - MyDesign

Siga estes passos para colocar seu aplicativo MyDesign no ar:

## 1. Preparação Local
1. Crie uma pasta no seu computador e coloque todos os arquivos baixados nela.
2. Certifique-se de que o arquivo `package.json` e o `server.js` estão na raiz da pasta.

## 2. GitHub
1. Crie um novo repositório (público ou privado) no seu GitHub.
2. Suba todos os arquivos para este repositório.

## 3. No Dashboard do Render (render.com)
1. Clique em **"New +"** e selecione **"Web Service"**.
2. Conecte sua conta do GitHub e selecione o repositório do MyDesign.
3. Configure os campos:
   - **Name:** `mydesign-seu-nome`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
4. Clique em **"Advanced"** e depois em **"Add Environment Variable"**:
   - **Key:** `API_KEY`
   - **Value:** `COLE_AQUI_SUA_CHAVE_DO_GEMINI`
5. Clique em **"Create Web Service"**.

Aguarde alguns minutos para o build terminar e seu site estará online no link fornecido pelo Render!
