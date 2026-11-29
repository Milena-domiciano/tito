# Instalação, atualização e cópias de segurança

> ## 📱 Endereço da aplicação
> ### **https://milena-domiciano.github.io/tito/**
> Abra este endereço no **Safari** do iPhone ou do iPad e siga os passos da secção 2 para o pôr no ecrã principal.
> A aplicação já está publicada: não precisa de fazer a secção 1.

A aplicação é um conjunto de ficheiros estáticos (pasta `app/`). Para a instalar no iPhone, esses ficheiros têm de estar num endereço **HTTPS**. O iPhone só descarrega os ficheiros uma vez. A partir daí a aplicação funciona sem Internet, e **o progresso da criança nunca sai do dispositivo**.

## 1. Publicar gratuitamente (uma única vez)

### Opção recomendada: GitHub Pages (gratuito, sem publicidade, sem limite de tempo)

1. Crie uma conta gratuita em <https://github.com>.
2. Crie um repositório novo, por exemplo `tito`. Pode ser público, porque não contém dados pessoais, só o código da aplicação.
3. Carregue o **conteúdo** da pasta `app/` para o repositório:
   - Use o botão *Add file › Upload files*.
   - Arraste os ficheiros e as pastas `index.html`, `manifest.webmanifest`, `sw.js`, `css/`, `js/` e `icons/`.
   - As pastas `tests/` e `tools/` são opcionais.
4. Vá a *Settings › Pages*. Em *Branch*, escolha `main` e a pasta `/ (root)` e carregue em *Save*.
5. Ao fim de 1 a 2 minutos, a aplicação fica disponível em `https://<o-seu-utilizador>.github.io/tito/`.

### Alternativas igualmente gratuitas

- **Netlify Drop** (<https://app.netlify.com/drop>): arraste a pasta `app/` para a página. Recebe logo um endereço HTTPS. Convém criar conta para o endereço não expirar.
- **Cloudflare Pages**: *Workers & Pages › Create › Pages › Upload assets* e envie a pasta `app/`.

> **Privacidade:** o serviço de alojamento só entrega os ficheiros da aplicação. Não recebe respostas, progresso, nomes nem textos da criança. A aplicação não tem publicidade, estatísticas, contas, cookies nem ligações a serviços externos. A política de segurança do `index.html` impede, aliás, qualquer ligação a outros domínios.

## 2. Instalar no iPhone ou iPad

1. Abra **https://milena-domiciano.github.io/tito/** no **Safari**. Tem de ser o Safari: no iOS, a instalação no ecrã principal funciona melhor a partir dele.
2. Espere que o ecrã inicial da «Aventura do Saber» apareça. Navegue 2 a 3 segundos para os ficheiros ficarem guardados para uso offline.
3. Toque no botão **Partilhar** (o quadrado com a seta para cima).
4. Escolha **Adicionar ao ecrã principal**. Se não aparecer, deslize a lista para baixo ou toque em *Editar ações*.
5. Confirme o nome «Aventura» e toque em **Adicionar**.
6. Abra a aplicação pelo ícone do mocho («Aventura»). Ela abre em ecrã inteiro, como uma aplicação normal.

**Primeira utilização (adulto):**
- Entre na *Área dos Pais* e crie um PIN de 4 algarismos.
- Em *Matérias*, desative o que ainda não foi lecionado.
- Em *Definições*, ajuste a duração da Missão do Dia.

**Voz portuguesa (ditados e leitura em voz alta):**
1. Vá a *Definições do iPhone › Acessibilidade › Conteúdo falado › Vozes › Português › Português (Portugal)*.
2. Descarregue uma voz, por exemplo «Joana» (melhorada).
3. Teste a voz em *Área dos Pais › Definições › Testar a voz*.

Se não houver voz portuguesa, a aplicação continua a funcionar. Nos ditados aparece a indicação para um adulto ler a palavra em voz alta.

## 3. Usar no computador

- **Pelo endereço publicado:** abra o mesmo endereço no Chrome, Edge, Safari ou Firefox. No Chrome e no Edge pode instalar a aplicação pelo ícone «Instalar» na barra de endereço.
- **Sem publicar (só no computador):** com o [Node.js](https://nodejs.org) instalado, execute na pasta `app/`:

```powershell
node tools/serve.mjs 8080
```

  Depois abra <http://localhost:8080/>.

> O progresso fica guardado **em cada dispositivo e navegador separadamente**. Para passar o progresso do iPhone para o computador, ou ao contrário, use a cópia de segurança (secção 5).

## 4. Atualizar a aplicação

1. Substitua os ficheiros no alojamento. No GitHub, carregue os ficheiros novos por cima dos antigos.
2. Se alterou ficheiros, gere primeiro o `sw.js` dentro da pasta `app/`. Assim a nova versão é detetada:

```powershell
node tools/build-sw.mjs
```

3. Da próxima vez que a aplicação for aberta com Internet, aparece a barra **«Há uma nova versão da aplicação — Atualizar agora»**.
4. Toque em *Atualizar agora*. O progresso da criança **mantém-se**, porque fica guardado à parte dos ficheiros da aplicação.

### Da versão 1 («Aprender com o Tito») para a versão 2 («Aventura do Saber»)

- **Não é preciso desinstalar nada.** Abra a aplicação no iPhone com Internet e espere uns segundos.
  - Na versão 1, a barra «Atualizar agora» só aparece se a atualização for descarregada durante essa visita.
  - Se a barra não aparecer: **feche a aplicação por completo** (deslizar de baixo para cima e afastar a aplicação) e **volte a abri-la**. A versão nova fica ativa e passa a chamar-se «Aventura do Saber». Se ainda não mudar, repita uma vez.
  - A partir da versão 2, a barra aparece sempre que houver uma atualização à espera.
- **O progresso é migrado automaticamente para o primeiro perfil.** Isto inclui as estrelas, as medalhas, os níveis, o TPC, os textos e o PIN. O Tito continua a ser o companheiro de quem já usava a aplicação.
- **Por precaução, faça antes uma cópia de segurança.** Vá a *Área dos Pais › Dados › Exportar*.
- **O ícone que já está no ecrã principal continua a funcionar.** Para ver o nome novo «Aventura» por baixo do ícone, remova o ícone antigo e volte a adicioná-lo pelo Safari. Remover o ícone não apaga o progresso enquanto não apagar os dados do Safari. Mesmo assim, faça primeiro a cópia de segurança.
- **Várias crianças:** em *Área dos Pais › Crianças › Acrescentar criança*, ou no ecrã «Quem vai aprender hoje?».

## 5. Cópias de segurança

O progresso fica no armazenamento local do dispositivo. Para não o perder (troca de telemóvel, limpeza de dados do Safari, etc.):

1. *Área dos Pais › Dados › Exportar cópia de segurança*.
2. No iPhone abre-se a folha de partilha. Escolha **Guardar em Ficheiros**, por exemplo na iCloud Drive, ou envie o ficheiro para si próprio.
3. O ficheiro chama-se `tito-copia-AAAA-MM-DD.json` e tem o progresso de **todas as crianças** do aparelho, sem fotografias nem contactos.

Recomenda-se **uma cópia por semana**. O separador *Dados* mostra a data da última cópia.

**Recuperar:**
1. *Área dos Pais › Dados › Recuperar cópia*.
2. Escolha o ficheiro `.json` e confirme.
3. O progresso atual desse dispositivo é substituído pelo da cópia.

**Relatórios:** no mesmo separador pode exportar:
- um relatório de evolução (HTML, pode ser impresso ou guardado em PDF);
- o histórico de respostas (CSV, abre no Excel).

## 6. Resolução de problemas

| Problema | Solução |
|---|---|
| Não aparece «Adicionar ao ecrã principal» | Abra no Safari, não noutro navegador. Verifique que o endereço começa por `https://`. |
| Não fala nos ditados | Instale uma voz pt-PT (secção 2) e confirme que o som não está em silêncio. |
| Esqueci o PIN | *Área dos Pais › Esqueci-me do PIN*: responda a uma multiplicação de adulto e defina um PIN novo. Os dados mantêm-se. |
| Não abre sem Internet | Abra-a uma vez com Internet e espere uns segundos. Os ficheiros ficam guardados na primeira visita. |
| Apareceu uma versão antiga | Feche a aplicação por completo (deslizar para cima) e volte a abrir com Internet. Depois aceite «Atualizar agora». |
