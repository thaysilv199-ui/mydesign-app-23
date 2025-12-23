
# 🚀 MyDesign AI Pro - Guia de Lançamento

Este projeto está configurado para ser hospedado gratuitamente. Siga os passos abaixo:

## 🌍 Como colocar o site na Internet (Grátis)

Recomendamos o **Render.com** pois ele suporta nosso servidor de segurança para a API Key.

1. **GitHub**: Você já fez! Seus arquivos já estão aqui.
2. **Render**:
   - Crie conta em [render.com](https://render.com).
   - Clique em **New +** > **Web Service**.
   - Conecte seu GitHub e selecione este repositório.
3. **Configuração**:
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
4. **Variável de Ambiente (VITAL)**:
   - Vá em **Advanced** > **Add Environment Variable**.
   - **Key**: `API_KEY`
   - **Value**: `(Sua Chave do Gemini aqui)`
5. **Pronto!** Em 2 minutos seu link estará ativo.

## 💻 Como rodar no seu computador (Local)

1. Instale o [Node.js](https://nodejs.org/).
2. No terminal da pasta do projeto, digite:
   ```bash
   npm install
   npm start
   ```
3. Abra `http://localhost:8080` no seu navegador.

---
*Desenvolvido com foco em alta conversão e design de elite.*
