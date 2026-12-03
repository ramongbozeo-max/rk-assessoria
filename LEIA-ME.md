# Como editar o site da RK

Este guia é para quem cuida do site da RK. Não precisa saber programar. Todos os textos do site estão em arquivos de texto comuns, e você pode corrigir qualquer coisa neles.

## Jeito mais fácil: editar clicando no texto

1. Abra o site com `?editar` no final do endereço:
   - Página inicial: https://ramongbozeo-max.github.io/rk-assessoria/?editar
   - Serviços: https://ramongbozeo-max.github.io/rk-assessoria/servicos.html?editar
2. Os textos que podem ser mudados ficam com uma borda dourada. Clique e escreva, como num documento.
3. Quando terminar, clique em **Baixar página editada** (barra preta no rodapé). O arquivo `index.html` (ou `servicos.html`) vai para a sua pasta Downloads.
4. Para publicar: entre em https://github.com/ramongbozeo-max/rk-assessoria, clique em **Add file** e depois em **Upload files**, arraste o arquivo baixado e clique em **Commit changes**.
5. Em cerca de 1 minuto o site mostra a mudança.

Ou simplesmente peça para o Claude: ele faz a mudança e publica.

O que esse modo não muda: número do WhatsApp dos botões, links, cores e logo. Para isso, use a tabela abaixo ou peça ao Claude.

As mudanças só valem depois do passo 4. Quem visita o site e coloca `?editar` só muda a própria tela, não o site.

## Os arquivos principais

- **index.html**: página inicial (topo, serviços, como funciona, quem somos, cidades, dúvidas e contato).
- **servicos.html**: página com cada serviço (CR, CRAF, Guia de Tráfego, apostilamento, posse e porte, atiradores).
- **css/estilo.css**: cores, tamanhos e espaçamentos. Mexa aqui só se quiser mudar o visual.
- **assets/logo.png**: o logo. Para trocar, substitua o arquivo por outro com o mesmo nome.
- **sitemap.xml** e **robots.txt**: arquivos técnicos para o Google. Não precisa mexer.

## Como abrir e editar (no seu computador)

1. Abra a pasta `rk-assessoria`.
2. Clique com o botão direito no arquivo que quer corrigir (por exemplo, `index.html`).
3. Escolha **Abrir com** e depois **Bloco de Notas**.
4. Procure o texto que quer trocar (use **Ctrl + F** no Bloco de Notas).
5. Troque o texto, deixando as aspas e os sinais `<` e `>` como estão.
6. Salve com **Ctrl + S**.
7. Para ver como ficou, dê dois cliques no arquivo `index.html`. Ele abre no navegador.

**Dica:** só mude o texto que está entre os sinais `>` e `<`. Exemplo: em `<p>Atendemos Macaé</p>`, você troca só "Atendemos Macaé".

## Onde fica cada coisa

| O que você quer mudar | Onde mudar |
| --- | --- |
| Número de WhatsApp | Procure `5522998836132` e `99883-6132` (aparece em vários lugares) |
| E-mail | Procure `rkassessoria@outlook.com.br` |
| Instagram | Procure `rk_assessoria` |
| Título e frase do topo | `index.html`, logo depois de `class="hero"` |
| Lista de cidades | `index.html`, no bloco `class="cidades"` |
| Perguntas frequentes | `index.html`, blocos `<details>` (em "Dúvidas frequentes") |
| Textos de cada serviço | `servicos.html`, cada seção (CR, CRAF, etc.) |
| Texto "Quem somos" | `index.html`, seção `id="sobre"` |
| Aviso dos prazos | Rodapé, em todas as páginas |
| Cores do site | `css/estilo.css`, no começo do arquivo (linhas com `--dourado`, `--preto`) |

## Trocar o número de WhatsApp (ou outro dado repetido)

O número aparece em vários lugares. Para trocar tudo de uma vez:

1. Abra o arquivo no Bloco de Notas.
2. Aperte **Ctrl + H** (substituir).
3. Em "Localizar", coloque o número antigo.
4. Em "Substituir por", coloque o número novo.
5. Clique em **Substituir tudo**.
6. Repita para `index.html` e `servicos.html`.

Para o link do WhatsApp, o número fica no formato `5522998836132` (código do país, DDD e número, sem espaços).

## Como publicar as mudanças (depois que o site estiver no ar)

Quando o site estiver publicado no GitHub, você pode corrigir pelo próprio navegador, sem instalar nada:

1. Entre no site do GitHub com a sua conta.
2. Abra o repositório `rk-assessoria`.
3. Clique no arquivo que quer corrigir (por exemplo, `index.html`).
4. Clique no ícone de lápis (**Edit**).
5. Corrija o texto.
6. Role a página e clique em **Commit changes**.
7. Em cerca de 1 a 2 minutos, o site já mostra a correção.

## Endereço do site

O site já está publicado. Se o endereço mudar (por exemplo, para um domínio próprio), o endereço antigo precisa ser trocado em todos os arquivos com Ctrl + H.

## Cuidados ao editar

- Não coloque endereço residencial, nome de cliente, número de processo, CPF, foto de processo concluído nem valores de serviço.
- Não prometa aprovação, prazo fixo ou resultado.
- Não use travessão (o traço longo). Use vírgula, dois-pontos ou ponto.
- Não tire as aspas, os sinais `<` e `>` nem as palavras entre eles. Isso pode quebrar a página.

## Se algo quebrar

Desfaça a última mudança com **Ctrl + Z** no Bloco de Notas. Se já tiver salvo, me avise e eu corrijo o arquivo para você.


## Depoimentos (quando tiver)

Na página inicial, procure `DEPOIMENTOS (ainda não publicados)`. Apague as duas linhas de comentário que estão em volta do bloco e troque o texto de exemplo por um depoimento real, com permissão do cliente. Use só o nome abreviado e a cidade.

## Consulta rápida

O formulário da página inicial não guarda nenhum dado. Ao enviar, ele abre o WhatsApp com a mensagem pronta para você responder.

## Ainda para fazer por você

- Número de registro profissional e CNPJ, para colocar no rodapé.
- Páginas separadas por cidade (ex.: Rio das Ostras, Macaé), se quiser aparecer nas buscas de cada cidade. Isso precisa de revisão de texto antes.

## O que ainda precisa ser feito por você

- **Ficha do Google (Google Business Profile)**: confirmar nome, área de atendimento e link do site.
- **Google Search Console**: cadastrar o site e enviar o sitemap.
- **Revisão jurídica**: confirmar as frases sobre Guia de Tráfego e transporte antes de divulgar.
- **Endereço público**: decidir se o endereço da sede aparece no site. Hoje aparece só a cidade (Macaé/RJ).
