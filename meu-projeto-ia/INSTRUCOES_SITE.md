
# 🛠 Resolvendo o Erro 254 no Render

Se você viu o erro 254, siga estes passos exatos no painel do Render:

1. Vá em **Settings** do seu serviço no Render.
2. Localize **Build Command** e verifique se está exatamente assim: `npm install` (em letras minúsculas).
3. Localize **Start Command** e verifique se está: `node server.js`.
4. **IMPORTANTE:** Vá na aba **Environment** e verifique se a sua `API_KEY` está lá. Sem ela, o site pode falhar ao iniciar.
5. Se o erro persistir, vá em **Events** e clique em **Manual Deploy** -> **Clear Build Cache & Deploy**. Isso força o Render a apagar os erros antigos e tentar do zero.

---
*Dica: O erro 254 no build geralmente é resolvido limpando o cache (Clear Build Cache).*
