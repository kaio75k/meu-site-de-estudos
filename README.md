# Meu site de estudos — InspiRED

## 🌐 Acessar o site

👉 [CLIQUE AQUI PARA ABRIR O SITE](https://kaio75k.github.io/meu-site-de-estudos/)

O link acima abre a versão pública do GitHub Pages. Nela, o tutor local continua disponível; a IA Gemini online precisa da função segura publicada pelo Netlify.

## Publicar a IA pelo Netlify

1. No Netlify, escolha **Add new project → Import an existing project** e conecte sua conta do GitHub, caso ainda não tenha feito isso.
2. Selecione `kaio75k/meu-site-de-estudos`. O arquivo `netlify.toml` já configura a publicação da página e da função.
3. Na configuração do site Netlify, abra **Environment variables** e crie `GEMINI_API_KEY` com sua chave Gemini.
4. Faça o deploy. A página chamará `/api/gemini`; a função no Netlify enviará as perguntas ao Google usando a chave secreta.

Não coloque a chave no `index.html`, no GitHub ou em mensagens. A função limita chamadas por endereço IP, mas configure cotas/alertas no Google AI Studio ou Google Cloud para monitorar o consumo da API.
