# Prime Selec Auto

Site de uma loja de veículos, nas cores preta, vermelha e branca, com banco de dados em SQL.

## Funcionalidades

- 30 carros com fotos e filtro por categoria.
- Catálogo ao clicar na foto (marca, categoria, preço e acessórios), sem cadastro.
- Login e cadastro pelo Supabase, exigidos apenas ao clicar em **Quero comprar**.
- Estoque e preços carregados da nuvem.
- Compra iniciada por uma mensagem pronta no WhatsApp.
- Botão **Tenho interesse**, que preenche a mensagem de contato.
- Boas-vindas, troca de texto, **Saiba mais / Ocultar** e modo escuro.
- Formulário com validação.
- Layout para computador, tablet e celular, com menu mobile.

## Tecnologias

HTML5, CSS3, JavaScript e Supabase (PostgreSQL).

## Como abrir o site

1. Extraia o arquivo ZIP.
2. Abra `index.html` no navegador, mantendo todos os arquivos na mesma pasta.

Não é preciso instalar nada para ver o site. O estoque, o login e o WhatsApp precisam de internet e do Supabase configurado.

## Estrutura

```
prime-selec-auto/
├── index.html          Página principal e catálogo
├── login.html          Tela de login e cadastro
├── style.css           Aparência e responsividade
├── script.js           Interações da página principal
├── carros.js           Marca, preço e acessórios de cada carro
├── config.js           URL e chave publicável do Supabase
├── conta.js            Comunicação com o Supabase
├── login.js            Funções da tela de login
├── banco_de_dados.sql  Banco de dados
├── clientes.sql        Tabela com os dados das contas
├── README.md           Este arquivo
└── imagens/            Fotos dos carros
```

## Como alterar preços e acessórios

Os preços exibidos vêm do Supabase (coluna `preco`). Os acessórios ficam em `carros.js` e a lista atual é um **exemplo igual para todos**, que deve ser conferido em cada veículo.

## Banco de dados (Supabase)

| Tabela | Conteúdo | Acesso pelo site |
|---|---|---|
| `carros_estoque` | ID, marca, modelo, preço e situação (vendido) | Somente leitura dos não vendidos |
| `contratos_venda` | ID, CPF do cliente, ID e modelo do carro e forma de pagamento | Nenhum |
| `clientes` | ID da conta, nome, e-mail, telefone e data do cadastro | Cliente logado só pode ler o próprio registro |

As contas ficam no **Supabase Auth** (Authentication > Users). A tabela `clientes` recebe uma cópia de nome, e-mail e telefone; a senha não é copiada. Altere os dados na conta, e não só na tabela, para não ficarem diferentes. Apagar a conta apaga o registro em `clientes`.

### Configuração

1. Crie um projeto novo em supabase.com.
2. Em **SQL Editor**, cole todo o `banco_de_dados.sql` e clique em **Run** (uma única vez). Depois, faça o mesmo com `clientes.sql`.
3. Copie a **Project URL** e a **Publishable key** (botão **Connect** ou **Settings > API Keys**).
4. Cole as duas no arquivo `config.js`.
5. Publique a pasta do site em uma hospedagem com HTTPS.
6. Em **Authentication > URL Configuration**, informe o endereço do site em **Site URL** e adicione o endereço completo de `login.html` em **Redirect URLs**.
7. Para clientes receberem o e-mail de confirmação, configure um **SMTP próprio**. O serviço padrão só envia para e-mails da equipe do projeto e tem limite baixo.

**Nunca** coloque no site a chave `sb_secret_...`, a `service_role` ou a senha do banco.

### Uso no dia a dia

- Preços: edite a coluna `preco` no **Table Editor**.
- Venda: crie uma linha em `contratos_venda`; o carro é marcado como vendido e sai do site ao recarregar a página. Não altere `vendido` manualmente.
- Novo modelo: além da linha no banco, é preciso adicionar a foto e o cartão no `index.html` e os dados em `carros.js`. Marca e modelo devem ser escritos da mesma forma.
- Acessórios continuam no arquivo `carros.js`.

Formas de pagamento aceitas: `PIX`, `DINHEIRO`, `CARTAO`, `FINANCIAMENTO` e `CONSORCIO`.

## Limitações

- Não há tela de recuperação de senha.
- O formulário de contato valida os dados, mas não envia nem salva a mensagem.
- O banco confere se o CPF tem 11 números, mas não os dígitos verificadores.
- Contratos são cadastrados pela loja no painel do Supabase; o site não tem área administrativa.
- Se houver várias unidades de um modelo, o site mostra um cartão com o menor preço.
- A integração foi testada com respostas simuladas; falta testar no projeto Supabase real.
- Antes de publicar, confirme a permissão de uso das fotos.

## Contato

- **Endereço:** Rua Belterra, 291 – Santo Amaro
- **Telefone:** (11) 98298-8102
- **E-mail:** primeteam@gmai.com (confirmar se o correto é `@gmail.com`)
