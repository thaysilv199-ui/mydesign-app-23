
const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const port = process.env.PORT || 8080;

// Middleware para resolver arquivos .tsx e .ts quando a extensão é omitida
app.use((req, res, next) => {
  const ext = path.extname(req.url);
  
  // Se não tiver extensão, tentamos achar o arquivo .tsx correspondente
  if (!ext && req.url !== '/') {
    const tsxPath = path.join(__dirname, req.url + '.tsx');
    const tsPath = path.join(__dirname, req.url + '.ts');
    
    if (fs.existsSync(tsxPath)) {
      res.type('application/javascript');
      return res.sendFile(tsxPath);
    } else if (fs.existsSync(tsPath)) {
      res.type('application/javascript');
      return res.sendFile(tsPath);
    }
  }

  // Se o arquivo termina em .tsx ou .ts, avisamos ao navegador que é JS (para o Babel processar)
  if (req.url.endsWith('.tsx') || req.url.endsWith('.ts')) {
    res.type('application/javascript');
  }
  next();
});

// Configuração da API Key vinda do ambiente
app.get('/config.js', (req, res) => {
  res.type('application/javascript');
  const apiKey = process.env.API_KEY || '';
  res.send(`window.APP_CONFIG = { API_KEY: "${apiKey}" };`);
});

// Servir arquivos estáticos
app.use(express.static(__dirname));

// Rota principal (SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, () => {
  console.log(`🚀 Servidor rodando na porta ${port}`);
});
