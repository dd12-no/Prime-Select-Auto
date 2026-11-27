# Prime Selec Auto

Site de uma loja de veículos, nas cores preta, vermelha e branca, com banco de dados em SQL.

## Funcionalidades

- 30 carros com fotos e filtro por categoria.
- Catálogo ao clicar na foto (marca, categoria, preço e acessórios), sem cadastro.
- Login e cadastro exigidos apenas ao clicar em **Quero comprar** (demonstração).
- Compra iniciada por uma mensagem pronta no WhatsApp.
- Botão **Tenho interesse**, que preenche a mensagem de contato.
- Boas-vindas, troca de texto, **Saiba mais / Ocultar** e modo escuro.
- Formulário com validação.
- Layout para computador, tablet e celular, com menu mobile.

## Tecnologias

HTML5, CSS3, JavaScript e SQL (MySQL 8).

## Como abrir o site

1. Extraia o arquivo ZIP.
2. Abra `index.html` no navegador, mantendo todos os arquivos na mesma pasta.

Não é preciso instalar nada para ver o site. O link do WhatsApp precisa de internet.

## Estrutura

```
prime-selec-auto/
├── index.html          Página principal e catálogo
├── login.html          Tela de login e cadastro
├── style.css           Aparência e responsividade
├── script.js           Interações da página principal
├── carros.js           Marca, preço e acessórios de cada carro
├── conta.js            Funções da conta do cliente
├── login.js            Funções da tela de login
├── banco_de_dados.sql  Banco de dados
├── README.md           Este arquivo
└── imagens/            Fotos dos carros
```

## Como alterar preços e acessórios

Abra `carros.js` em um editor de texto. Exemplo (valores fictícios):

```js
"Fiat Argo": { marca: "Fiat", preco: "R$ 00.000", acessorios: ["Ar-condicionado", "Câmera de ré"] },
```

Salve o arquivo e atualize a página. Mantenha o nome do carro, as aspas e as vírgulas.

Faixas de preço:

| Categoria | Preços |
|---|---|
| Hatch | R$ 50 mil a R$ 78 mil |
| Sedã | R$ 82 mil a R$ 100 mil |
| Minivan | R$ 96 mil |
| Picape | R$ 95 mil a R$ 117 mil |
| SUV | R$ 120 mil a R$ 150 mil |

A lista de acessórios é um **exemplo igual para todos** e deve ser conferida em cada veículo.

## Banco de dados

| Tabela | Conteúdo |
|---|---|
| `carros_estoque` | ID, marca e modelo |
| `contratos_venda` | ID do contrato, CPF do cliente, ID e modelo do carro e forma de pagamento |

A consulta salva `estoque_disponivel` mostra os carros sem contrato.

Para criar o banco, execute `banco_de_dados.sql` uma vez no MySQL 8 (pelo MySQL Workbench, por exemplo). O arquivo cadastra um veículo de cada modelo das fotos; ajuste conforme o estoque real.

Formas de pagamento aceitas: `PIX`, `DINHEIRO`, `CARTAO`, `FINANCIAMENTO` e `CONSORCIO`.

O site **não está conectado** ao banco de dados: mudanças em um não aparecem no outro.

## Limitações

- O cadastro fica salvo apenas no navegador do cliente. A loja não o recebe e não há recuperação de senha. **Não é um login seguro para uso real.**
- O formulário valida os dados, mas não envia a mensagem.
- O banco confere o tamanho do CPF, mas não se ele é válido.
- Para publicar com login e envio reais, é necessário um servidor ligado ao banco de dados.
- O SQL foi testado em uma versão adaptada para SQLite; falta testar o arquivo original no MySQL.
- Antes de publicar, confirme a permissão de uso das fotos.

## Contato

- **Endereço:** Rua Belterra, 291 – Santo Amaro
- **Telefone:** (11) 98298-8102
- **E-mail:** primeteam@gmai.com (confirmar se o correto é `@gmail.com`)
