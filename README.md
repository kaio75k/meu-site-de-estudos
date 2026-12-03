# Meu site de estudos — InspiRED

O código-fonte fica no GitHub. Para que todos usem a IA sem inserir uma chave no navegador, publique o site pelo Netlify conectado a este repositório. O GitHub Pages sozinho não executa a função de servidor que protege a chave Gemini.

## Publicar pelo Netlify

1. No Netlify, escolha **Add new project → Import an existing project** e conecte sua conta do GitHub.
2. Selecione `kaio75k/meu-site-de-estudos`. O arquivo `netlify.toml` já configura a publicação da página e da função.
3. Na configuração do site Netlify, abra **Environment variables** e crie `GEMINI_API_KEY` com sua chave Gemini.
4. Faça o deploy. A página chamará `/api/gemini`; a função no Netlify enviará as perguntas ao Google usando a chave secreta.

Não coloque a chave no `index.html`, no GitHub ou em mensagens. A função limita chamadas por endereço IP, mas configure cotas/alertas no Google AI Studio ou Google Cloud para monitorar o consumo da API.

## GitHub Pages

O endereço antigo do GitHub Pages continua sendo uma hospedagem estática e não oferece a função protegida. Use o endereço publicado pelo Netlify para que a IA online funcione.
