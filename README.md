# Site profissional para dentista

MVP completo em `Node.js + Express + EJS`, com interface em `pt-BR`, formulário de contato com armazenamento em memória e estrutura pronta para deploy no Render.

## Destaques

- Landing page institucional com hero, sobre, serviços, galeria, depoimentos, FAQ e contato
- Visual responsivo e profissional
- Formulário funcional em `/contato`
- Lista simples de leads em `/admin/leads`
- Estrutura preparada para trocar placeholders pelas fotos reais da clínica
- Deploy pronto para Render

## Como rodar localmente

```bash
npm install
npm start
```

Depois, acesse `http://localhost:3000`.

## Personalização rápida

Edite os dados da clínica em `server.js`:

- nome da clínica
- nome da dentista
- CRO
- telefone
- endereço
- serviços
- depoimentos
- FAQ

Para substituir as imagens:

1. coloque os arquivos reais em `public/images`
2. atualize os caminhos dentro do objeto `gallery` em `server.js`
3. troque também `/images/placeholder-hero.svg` pela foto principal da dentista

## Observação sobre os leads

As solicitações enviadas pelo formulário ficam apenas em memória. Isso é suficiente para o MVP e demonstra o fluxo, mas ao reiniciar o servidor os dados são perdidos.

## Deploy no Render

Este projeto já inclui `render.yaml`. No Render:

1. crie um novo `Web Service`
2. conecte o repositório GitHub
3. use as configurações detectadas no `render.yaml`

## Licença

MIT
