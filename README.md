# Andrade & Salles Advocacia — Site

Site genérico para escritório de advocacia (dados fictícios, prontos para edição).

## Editar dados do escritório
Tudo fica centralizado em **`config.js`**: nome, WhatsApp, telefone, e-mail, endereço, horário, OAB, redes sociais e lista de áreas de atuação. Edite lá e o site inteiro atualiza automaticamente.

Imagens em `assets/images/` são placeholders — substitua por fotos reais.

## Deploy no GitHub Pages
1. Crie um repositório no GitHub e suba todos os arquivos desta pasta.
2. Vá em **Settings > Pages** → Source: branch `main`, pasta `/root`.
3. O site ficará em `https://seuusuario.github.io/nome-repo/`.

## Domínio próprio (Registro.br)
1. Compre o domínio em registro.br (ex: `.adv.br`, exclusivo para advogados).
2. No painel do domínio, crie os registros DNS tipo **A** apontando para os IPs do GitHub Pages:
   - 185.199.108.153 / .109.153 / .110.153 / .111.153
3. Crie um arquivo `CNAME` na raiz do repositório com o domínio (ex: `www.andradesalles.adv.br`).
4. Em Settings > Pages, adicione o "Custom domain" e marque **Enforce HTTPS**.

## Google Search Console
1. Acesse https://search.google.com/search-console e adicione a propriedade.
2. Verifique via DNS TXT ou meta tag.
3. Envie o sitemap: `https://seudominio.adv.br/sitemap.xml`.

## Antes de publicar
- Atualizar `config.js` com dados reais, incluindo número da OAB.
- Trocar imagens placeholder por fotos reais do escritório.
- Revisar textos conforme regras de publicidade da OAB (evitar promessas de resultado).
- Ajustar `latitude`/`longitude` e o link do mapa em `index.html`.
