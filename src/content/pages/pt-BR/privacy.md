---
title: "Política de Privacidade"
description: "O que o app BibleGuard guarda sobre você, o que fica no seu celular, quem mais recebe dados, por quanto tempo e como exercer seus direitos."
updated: 2026-12-09
draft: true
---

Esta política explica quais dados pessoais o app BibleGuard e seus servidores tratam, por quê, quem os recebe, por quanto tempo são guardados e quais direitos você tem. Ela vale para o app BibleGuard para iPhone e Android e para as páginas de suporte e de exclusão deste site.

Em resumo:

- **Boa parte do que o BibleGuard sabe nunca sai do seu celular.** Os apps que você escolhe pausar, seus dados de Tempo de Uso ou de uso de apps, suas respostas da configuração inicial e seu ponto de leitura ficam no aparelho.
- **Não pedimos seu nome nem seu e-mail** para criar uma conta.
- **Seu histórico de leitura só vai para os nossos servidores se você entrar na sua conta e ativar a sincronização.** Perguntamos antes, porque num app da Bíblia ele pode mostrar a sua fé.
- **Relatórios de erros, estatísticas de uso e rastreamento são opcionais.** Cada um fica desativado até você ativá-lo, e você pode desativá-lo a qualquer momento.

## 1. Quem somos

O controlador dos seus dados pessoais é:

**Oleksandr Yashchuk, empresário individual**
NIP: 6793258161; REGON: 524238339
ul. Na Zjeździe 11/5, 30-527 Kraków, Poland

O BibleGuard é operado a partir da Polônia, na União Europeia. Nesta política, “nós” e “nosso” se referem ao controlador acima.

Contato: [{{email}}](mailto:{{email}}). Para dúvidas e pedidos sobre privacidade, use o assunto “Privacidade”. <!-- REVIEW: contact e-mail pending -->

<!-- REVIEW: no data protection officer is named. The earlier draft (T7) says one is probably not required for this scale; confirm. No Art. 27 representative is needed while the controller is established in the EU. -->

## 2. O que esta política cobre

- O app BibleGuard (ID de pacote `com.bibleguard.app`), na [App Store](https://apps.apple.com/app/id6832543963) e no [Google Play](https://play.google.com/store/apps/details?id=com.bibleguard.app).
- Nossos servidores, que cuidam da sua conta, da sincronização e do status da assinatura.
- Os e-mails que você envia ao nosso endereço de suporte.

A Apple e o Google têm as próprias lojas, o próprio login e os próprios sistemas de pagamento. O que eles fazem com seus dados está descrito nas políticas de privacidade deles, não aqui.

## 3. Dados que ficam no seu celular

O seguinte fica apenas no seu dispositivo. Nenhuma requisição do app leva esses dados até nós, e nenhum serviço de análise, de relatório de erros ou de atribuição os recebe.

| O quê | Detalhes |
| --- | --- |
| Os apps que você escolhe pausar, e a atividade de bloqueio | Seus horários de bloqueio, o status e os eventos do bloqueio, e quaisquer contagens tiradas deles (por exemplo, quantas vezes um app pausado foi aberto) ficam no celular. |
| iPhone: Tempo de Uso | O BibleGuard usa o framework Tempo de Uso da Apple. Você escolhe os apps no seletor da própria Apple, e a Apple esconde do BibleGuard quais apps você escolheu. A seleção nunca sai do seu celular. |
| Android: acesso ao uso | Para pausar os apps que você escolhe, o app lê, no seu celular, qual app está aberto e por quanto tempo você usou cada app hoje. Como o app avisa antes de você permitir: “Dados de uso ficam neste celular. Nunca os coletamos nem os compartilhamos.” |
| Android: sobrepor a outros apps | Usado só para mostrar seus versículos sobre o app que você abriu. Nada é coletado nem compartilhado por meio dele. |
| Suas respostas às perguntas da configuração inicial | Por exemplo, seu tempo de tela, seus objetivos, quanto você conhece a Bíblia e sua faixa de idade. Ficam na memória enquanto você responde e nunca são guardadas nem enviadas. |
| Seu ponto de leitura e as traduções recentes | Ficam no banco de dados do app, no celular. |
| O texto das notificações | Lembretes como “Leia antes de rolar a tela” são criados e mostrados pelo celular. |
| Textos da Bíblia | A World English Bible já vem no app. As outras traduções que você baixa ficam guardadas no celular. |

Se você é visitante (não entrou na sua conta), seus versículos salvos e sua sequência também ficam no celular.

**Backups do celular.** No iPhone, os bancos de dados do app no aparelho entram no backup do próprio celular (por exemplo, o Backup do iCloud), que fica na sua conta Apple, não na nossa. Os dados de bloqueio ficam de fora desse backup. No Android, os bancos de dados e o armazenamento seguro do app ficam de fora de backups e transferências de dispositivo.

## 4. Dados que tratamos quando você usa o app

### 4.1 Sua conta anônima

Quando o app se conecta ao nosso servidor pela primeira vez, ele registra um ID de usuário aleatório, criado pelo seu celular, junto com um segredo que seu celular guarda no armazenamento seguro. Guardamos:

- o ID de usuário aleatório, que não é seu nome nem seu e-mail;
- um hash irreversível (SHA-256) desse segredo, e quando a conta foi criada;
- as sessões que mantêm seu celular conectado (quando abriram, terminaram ou foram revogadas) e os hashes dos tokens que as renovam;
- um ID de instalação que seu celular cria, e sua plataforma (iOS ou Android).

Cada requisição ao nosso servidor também leva a versão do app.

### 4.2 Entrar com a Apple ou o Google

Entrar na sua conta é opcional. Você pode entrar com a Apple (no iPhone) ou com o Google (no iPhone e no Android).

- **Apple.** O app não pede à Apple nenhum nome nem e-mail. Recebemos e guardamos o ID da conta que a Apple dá ao app (o “sub”) e quando ele foi vinculado. Para podermos revogar o acesso do app ao seu Apple ID quando você excluir sua conta, também guardamos, criptografado (AES-256-GCM), o refresh token que a Apple emite. No iPhone, o sistema também confere com a Apple, cerca de uma vez a cada abertura do app, se o seu Apple ID ainda permite o app, para que você saia da conta se retirou essa permissão.
- **Google.** O login do Google entrega ao app um token que contém o ID, o nome e o e-mail da sua conta Google. Nosso servidor confere o token e guarda só o ID da conta (“sub”) e quando ele foi vinculado. Não guardamos seu nome nem seu e-mail.

### 4.3 Sincronização dos seus dados de leitura (dados sensíveis, só com o seu consentimento)

Se você entra na sua conta, o app pergunta se deve sincronizar sua leitura. A sincronização fica desativada a menos que você a ative. Como o app avisa: “Esses dados podem mostrar suas crenças.” Por isso só os tratamos com o seu consentimento explícito (Art. 9(2)(a) do GDPR).

Com a sincronização ativa, guardamos junto com a sua conta:

- os versículos que você salva, com a tradução, e os versículos que você remove (como um marcador de remoção, para que seus outros celulares saibam);
- seus dias de leitura: para cada dia e celular, quantos versículos você leu, por quantos segundos, se atingiu sua meta diária e se o dia foi de pausa;
- o fuso horário do seu celular, enviado com cada dia de leitura. Ele indica mais ou menos onde você estava;
- os versículos que você abriu no dia dentro do limite diário grátis;
- a tradução que você escolheu e seu recorde de sequência;
- sua escolha de sincronização: se está ativa, com qual texto você concordou e quando.

Você pode desativar a sincronização a qualquer momento em **Você → Privacidade**. Ao desativá-la, a cópia nos nossos servidores é excluída na hora (as cópias em backups são apagadas quando os backups expiram; veja a seção 13). Os dados no seu celular continuam lá.

### 4.4 Assinaturas e compras

O BibleGuard Premium é vendido pela App Store e pelo Google Play. A Apple ou o Google recebe seu pagamento; nunca vemos seu cartão nem seus dados bancários.

As compras são gerenciadas pela nossa prestadora de serviço, a **RevenueCat**. O app entrega à RevenueCat seu ID de usuário aleatório, e o software da RevenueCat envia a ela seu histórico de compras, com seu idioma e sua moeda, e o recibo da loja ou o token de compra de cada compra, que a RevenueCat confere com a loja. O app não deixa a RevenueCat coletar identificadores do dispositivo. A RevenueCat guarda um registro de cliente para cada instalação em que o app roda, inclusive de visitantes.

No nosso servidor, guardamos o status da sua assinatura: o direito de acesso, o produto, a validade e quando a RevenueCat os confirmou, para que seus outros celulares saibam que você tem o Premium. Também recebemos as notificações da RevenueCat sobre eventos de assinatura e processamos cada uma uma única vez.

### 4.5 Lembretes e notificações

Os lembretes são criados no seu celular. Se você está conectado à sua conta, tem a sincronização ativa, tem o lembrete de sequência ativo e permite notificações, o app também pode registrar seu celular para que nosso servidor envie o lembrete de sequência. Então ele envia ao nosso servidor um token de notificação push e seus ajustes de lembrete: ID de instalação, plataforma, fuso horário, idioma, horário do lembrete, meta de sequência, pausas planejadas e a data em que o bloqueio volta.

Para obter um token push, o celular registra o app no **Apple Push Notification service** (iPhone) ou no **Google Firebase Cloud Messaging** (Android). No Android, o Firebase cria um ID de instalação aleatório e o envia ao Google junto com os identificadores do app no Firebase, o pacote e a versão. Um lembrete enviado pelo servidor leva apenas um texto genérico.

<!-- REVIEW: per the inventory, server-sent reminders are not switched on yet; until they are, our server keeps no push token and reminders are local only. The text describes the feature as it will run. -->

### 4.6 Baixar traduções da Bíblia

A World English Bible já vem no app. As outras traduções são baixadas de um servidor de arquivos que usamos, o **Cloudflare R2**: quando você escolhe uma tradução e, uma vez, numa instalação nova, se o idioma do seu celular corresponde a uma tradução que não vem no app. Cada download é uma requisição simples de um arquivo. Ele não leva nenhum ID de conta, de dispositivo ou de instalação, nem cookie. Como qualquer servidor web, o host vê seu endereço IP e o arquivo pedido, o que mostra qual tradução (e portanto qual idioma) você pediu.

<!-- REVIEW: Cloudflare R2 request-log retention for the edition host is not recorded in the inventory ("Unknown until the production host is chosen"). The host currently configured is an r2.dev address. -->

### 4.7 Logs do nosso servidor, registros de segurança e relatórios de erros

- **Logs de requisições.** Para cada requisição, nosso servidor registra seu endereço IP, o user agent, o método e a rota (nunca a URL completa nem o corpo da requisição), um ID da requisição e seu ID de usuário. Usamos esses dados para rastrear falhas e abusos.
- **Log de segurança.** Eventos de segurança (por exemplo, um login, uma conta vinculada ou uma exclusão) com seu ID de usuário, o ID da sessão e a hora, para investigar invasão de conta ou abuso.
- **Relatórios de erros do servidor** vão para a **Sentry**, na região da UE: seu ID de usuário, o ID da requisição, o método e a rota, e a mensagem de erro e o stack. Sem endereço IP, cabeçalhos, cookies, corpos nem query strings.
- **Registros de exclusão** e um hash de um ID de usuário excluído, veja a seção 14.

### 4.8 Quando você fala com a gente

Se você nos escreve, tratamos seu e-mail, sua mensagem e tudo o que você incluir, como seu ID de suporte, o modelo do celular ou a versão do app, para responder a você.

<!-- REVIEW: retention of support e-mails is not set in any source. The text below (section 13) uses a conservative general statement. -->

## 5. Compartilhamento opcional de dados

O app oferece três escolhas opcionais. Cada uma fica desativada até você ativá-la, em todos os países, e o app pergunta antes de qualquer um desses serviços começar. Um celular que nunca responde não envia nada. Você pode mudar cada escolha a qualquer momento em **Você → Privacidade → Compartilhar dados**, que também tem **Desativar tudo**.

Como o app diz: “O BibleGuard é um app da Bíblia, então os dados compartilhados por meio de ‘Estatísticas de uso’ ou ‘Rastreamento’ podem indicar a sua fé. Ative-os apenas se você concordar.” Nenhuma dessas escolhas inclui suas respostas da configuração inicial, o que você lê ou salva, nem os apps que você bloqueia.

<!-- REVIEW: the store-answers file says a store build ships these purposes only after a release-build test shows each can be granted and withdrawn independently. Confirm the shipping build offers them before publishing. -->

| Escolha | Serviço | O que é enviado | O que não é enviado |
| --- | --- | --- | --- |
| **Relatórios de erros** | Sentry (região da UE) | Um relatório limpo de um erro no app: o tipo do erro, os locais do código do próprio app, a versão e o build do app, a plataforma, e o ID e a hora do relatório. | A mensagem de erro, qualquer ID de usuário, detalhes do dispositivo ou seu endereço IP (a Sentry é instruída a não guardá-lo). |
| **Estatísticas de uso** | PostHog, região da UE | Cinco eventos: app aberto, tela de assinatura vista, compra iniciada, resultado da compra (comprada, cancelada, pendente, falhou) e resultado da restauração; a versão do app e do sistema; um ID aleatório que o software da PostHog cria para esta instalação. | Qualquer ID de conta, perfil de pessoa, consulta de localização, gravação de tela ou texto que você escreveu. |
| **Rastreamento** (atribuição de instalação) | AppsFlyer | Que o app foi instalado e aberto, com o ID da AppsFlyer para esta instalação, metadados do app e do dispositivo, o tipo de rede e, no Android, a referência de instalação do Google Play. A AppsFlyer deduz uma localização aproximada pelo seu endereço IP. No iPhone, só se você também tocar em “Permitir” no pedido de rastreamento da Apple: o identificador de publicidade (IDFA) e o identificador de fornecedor (IDFV). | No Android, nenhum ID de publicidade, Android ID nem detalhes do chip. O app não envia à AppsFlyer nenhuma compra, ID de conta nem dado de leitura. |

Cada serviço também vê o endereço IP do seu celular, como em qualquer requisição pela internet.

**Rastreamento e RevenueCat.** Enquanto o Rastreamento está ativo, o app entrega à RevenueCat o ID de instalação da AppsFlyer, para que eventos de teste e de assinatura possam ser atribuídos à instalação. Onde essa conexão estiver ativada na RevenueCat, ela pode enviar esses eventos à AppsFlyer junto com esse ID e seu ID de usuário aleatório. Desativar o Rastreamento limpa o ID.

<!-- REVIEW: per the inventory, the RevenueCat-to-AppsFlyer integration stays off until a device test passes, and whether AppsFlyer passes attribution data to ad networks is an open point for the owner. Disclosed here as the more complete statement. -->

**Relatórios de instalação da Apple.** Para instalações que vieram de um anúncio, a própria Apple envia à AppsFlyer cópias dos seus postbacks de instalação (SKAdNetwork e AdAttributionKit). Eles são enviados pelo iOS, não pelo app, não levam nenhum identificador seu nem do seu celular, e não são afetados pelas suas escolhas no app.

**Desativar uma escolha.** O serviço para. Para Estatísticas de uso e Rastreamento, o app também pede ao nosso servidor que a PostHog ou a AppsFlyer apague o que receberam com o ID usado. Os fornecedores concluem a exclusão no próprio prazo, e dados já incluídos em relatórios não podem ser recolhidos. Você também pode pedir por e-mail; a tela Compartilhar dados lista seus IDs com um botão Compartilhar para nos ajudar a encontrá-los.

## 6. Finalidades e bases legais

| Finalidade | Dados | Base legal (GDPR) |
| --- | --- | --- |
| Manter sua conta, manter você conectado, entrar com a Apple ou o Google | Seções 4.1, 4.2 | Execução do nosso contrato com você (Art. 6(1)(b)) |
| Sincronizar seu histórico de leitura entre celulares | Seção 4.3 | Seu consentimento explícito (Art. 9(2)(a) e Art. 6(1)(a)) |
| Vender e restaurar o Premium, mostrar o status da sua assinatura | Seção 4.4 | Contrato (Art. 6(1)(b)) |
| Lembretes de sequência enviados pelo servidor | Seção 4.5 | Contrato (Art. 6(1)(b)), só enquanto seu consentimento à sincronização estiver ativo |
| Entregar a tradução que você escolhe | Seção 4.6 | Contrato (Art. 6(1)(b)) |
| Log de segurança, logs de requisições, relatórios de erros do servidor | Seção 4.7 | Nosso interesse legítimo em manter o serviço seguro e funcionando (Art. 6(1)(f)) |
| Impedir que um ID de usuário excluído seja reutilizado | Seção 14 | Interesse legítimo (Art. 6(1)(f)) |
| Registrar que uma exclusão de conta foi feita | Seção 14 | Obrigação legal de tratar e documentar seu pedido (Art. 6(1)(c), Art. 12(3)) |
| Responder às suas mensagens | Seção 4.8 | Contrato, ou nosso interesse legítimo em responder a você (Art. 6(1)(b) ou (f)) |
| Relatórios de erros, estatísticas de uso, rastreamento | Seção 5 | Seu consentimento (Art. 6(1)(a)); como dados de um app da Bíblia podem indicar a sua fé, pedimos o consentimento como explícito (Art. 9(2)(a)) |

Você pode retirar um consentimento a qualquer momento, tão facilmente quanto o deu. A retirada não afeta o tratamento feito antes dela.

<!-- REVIEW: legal bases follow decision T7 and the inventory; needs the customer's legal review, including whether the Art. 9(2)(a) framing for usage statistics and tracking is the chosen position (store-answers "Open" item) and the basis for Apple's install postbacks, which the inventory leaves unsettled. -->

## 7. Quem recebe dados

Não vendemos seus dados pessoais. Só os compartilhamos com os fornecedores abaixo, que agem em nosso nome (operadores), salvo indicação em contrário.

| Destinatário | Função | O que recebe | Local |
| --- | --- | --- | --- |
| Render | Hospedagem do nosso servidor, do worker e do banco de dados | Tudo o que está nas seções 4.1 a 4.5 e 4.7 e fica guardado no nosso servidor | Frankfurt, Alemanha (UE) |
| RevenueCat | Gestão de assinaturas | Seu ID de usuário aleatório, histórico de compras e recibos da loja; seu ID da AppsFlyer enquanto o Rastreamento está ativo | Estados Unidos |
| Sentry | Relatórios de erros (do servidor, e do app se você permitir) | Seção 4.7 e seção 5 | Região da UE |
| PostHog | Estatísticas de uso, só se você permitir | Seção 5 | Região da UE |
| AppsFlyer | Atribuição de instalação, só se você permitir o Rastreamento | Seção 5 | Pode ser fora do EEE <!-- REVIEW: AppsFlyer data location not recorded in the sources --> |
| Cloudflare (R2) | Servidor de arquivos das traduções da Bíblia | Seu endereço IP e o arquivo pedido (seção 4.6) | Pode ser fora do EEE <!-- REVIEW: R2 bucket location not recorded --> |
| Google (Firebase Cloud Messaging) | Entrega de notificações push no Android | ID de instalação do Firebase, identificadores do app, token push, texto do lembrete | Pode ser fora do EEE |
| Apple (Push Notification service) | Entrega de notificações push no iPhone | Token do dispositivo, texto do lembrete | Pode ser fora do EEE |
| Apple e Google, como lojas e provedores de login | Controladores independentes | Suas compras, seu Apple ID ou conta Google e seu login, conforme as políticas de privacidade deles | Termos próprios |

Também podemos divulgar dados quando a lei exigir, por exemplo a um tribunal ou a uma autoridade com uma ordem válida.

## 8. Transferências internacionais

Nosso servidor e nosso banco de dados ficam hospedados na UE (Frankfurt), e a Sentry e a PostHog recebem dados nas regiões da UE. Alguns fornecedores, como a RevenueCat, a Cloudflare, a AppsFlyer, a Apple e o Google, podem tratar dados fora do Espaço Econômico Europeu, inclusive nos Estados Unidos. Quando isso acontece, contamos com as decisões de adequação da Comissão Europeia (incluindo o Marco de Privacidade de Dados UE-EUA para empresas certificadas) ou com as Cláusulas Contratuais Padrão aprovadas pela Comissão. Você pode nos pedir uma cópia das salvaguardas correspondentes.

<!-- REVIEW: confirm, per provider, which mechanism applies (DPF certification or SCCs in its DPA) and that a DPA is signed with each processor. Not recorded in the sources. -->

## 9. Permissões do celular

| Permissão | Plataforma | Por quê |
| --- | --- | --- |
| Tempo de Uso (Family Controls) | iPhone | Para pausar os apps que você escolhe. A Apple esconde do app quais apps você escolheu. |
| Acesso ao uso | Android | Para ver, no celular, qual app está aberto e por quanto tempo você usou cada app hoje. |
| Sobrepor a outros apps | Android | Para mostrar seus versículos sobre um app pausado. |
| Rodar em segundo plano (bateria) | Android | Para que os blocos continuem funcionando. Um serviço em segundo plano fica de olho nos apps pausados enquanto a tela está ligada. |
| Notificações | Ambas | Lembretes e avisos de liberação. Opcional. |
| Rastreamento (App Tracking Transparency) | iPhone | Pedido só se você ativar o Rastreamento. |

O app não pede seus contatos, sua localização nem suas fotos.

## 10. Decisões automatizadas

Não tomamos decisões sobre você baseadas unicamente em tratamento automatizado que tenham efeitos jurídicos ou outros efeitos igualmente significativos.

## 11. Crianças

O BibleGuard é feito para pessoas de 13 anos ou mais. Não coletamos conscientemente dados pessoais de crianças com menos de 13 anos. Se você acredita que uma criança com menos de 13 anos nos deu dados, escreva para nós e vamos excluí-los.

Se você tem menos de 16 anos, ou menos que a idade de consentimento digital do seu país, peça a um dos pais ou a um responsável antes de ativar a sincronização ou qualquer compartilhamento opcional de dados.

<!-- REVIEW: age 13+ is decided (T7). Poland and several EU countries set 16 as the age for consent to online services (Art. 8 GDPR); confirm how consent-based features should be described for 13–15-year-olds. -->

## 12. Segurança

- Todo o tráfego entre o app e o nosso servidor usa HTTPS.
- O segredo do seu celular e os tokens de sessão ficam no Keychain do iOS ou no Keystore do Android.
- Nosso servidor guarda só hashes de segredos e de tokens, e o refresh token da Apple criptografado.
- Corpos de requisições, tokens e segredos nunca são escritos nos logs.
- O acesso aos servidores e aos painéis dos fornecedores é limitado às pessoas que operam o serviço.

Nenhum sistema é perfeitamente seguro. Se uma violação puser seus direitos em risco, avisaremos você e a autoridade supervisora, como a lei exige.

## 13. Por quanto tempo guardamos os dados

| Dados | Guardados |
| --- | --- |
| Conta (ID de usuário aleatório, hash do segredo), ID da conta Apple ou Google vinculada, status da assinatura | Enquanto sua conta existir |
| Dados de leitura sincronizados (versículos salvos, dias de leitura, ajustes) | Até você desativar a sincronização ou excluir sua conta |
| Versículos abertos dentro do limite diário grátis (sincronizados) | 32 a 33 dias; excluídos na hora se você desativar a sincronização |
| Marcadores de remoção de versículos salvos | Até você desativar a sincronização ou excluir sua conta, e no máximo 400 dias |
| Sessões | Até 30 dias depois que a sessão termina ou é revogada |
| Tokens de renovação usados (com hash) | 60 dias depois de criados |
| Registro da instalação e do token push | Instalação: enquanto a conta existir. Token push: até você sair da conta, desativar o lembrete ou a sincronização, ou a sessão terminar |
| Registro de cada lembrete enviado pelo servidor | 8 dias |
| Log de segurança | 1 ano, também depois que uma conta é excluída |
| Logs de requisições e de tarefas (Render) | 7 dias |
| Relatórios de erros (Sentry) | 30 dias |
| Estatísticas de uso (PostHog) | Até 1 ano, a menos que sejam excluídas antes a pedido |
| Dados de rastreamento (AppsFlyer) | Conforme definido na nossa conta da AppsFlyer, a menos que sejam excluídos a pedido |
| Registro de cliente na RevenueCat | Até sua conta ser excluída |
| Eventos de assinatura da RevenueCat | Os detalhes até serem processados; o registro, sem seu ID de usuário, 90 dias |
| Backups do banco de dados | Até 3 dias |
| E-mails de suporte | Pelo tempo necessário para tratar seu pedido; depois são excluídos, a menos que precisemos deles para mostrar como tratamos o caso |

Se você nunca entra na sua conta e para de usar o app, nosso servidor mantém o registro do seu ID de usuário aleatório, mas não o registro do seu celular, que é removido cerca de 90 dias depois do último uso do app. Excluir sua conta (seção 14) o remove.

<!-- REVIEW: Render log retention (7 days) and backup window (3 days) assume the Hobby plan; the plan in the Render account was not verified (T10). Sentry 30 days assumes the Developer plan; PostHog "1 year" is the organisation setting checked on 22.11 (T10). AppsFlyer retention and support e-mail retention are not recorded in any source. -->

## 14. Excluir sua conta

Você pode excluir sua conta no app a qualquer momento: **Você → Conta → Excluir conta**. Os passos completos, e a opção por e-mail, estão na página [Excluir sua conta]({{base}}/delete-account).

A exclusão apaga sua conta e, numa só etapa, suas sessões, a conta Apple ou Google vinculada, os dados de leitura sincronizados, as instalações e o status da assinatura no nosso servidor. A partir de alguns minutos depois, excluímos seu registro de cliente na RevenueCat e revogamos o acesso do app ao seu Apple ID. Excluir a conta também desativa o compartilhamento opcional de dados no celular e pede à PostHog e à AppsFlyer que apaguem o que receberam.

Alguns registros ficam por um tempo limitado: o log de segurança (1 ano), um registro de que a exclusão foi feita (1 ano depois de terminar), tarefas de curta duração em segundo plano (até 14 dias), logs e backups até expirarem, e um hash irreversível do seu ID de usuário excluído, guardado para que ninguém mais possa assumir esse ID. O hash não pode ser ligado de volta a você.

Excluir sua conta não cancela uma assinatura. Cancele-a antes na App Store ou no Google Play (veja [Suporte]({{base}}/support)).

## 15. Seus direitos

Segundo o GDPR, você tem o direito de:

- **acessar** seus dados e receber uma cópia;
- **corrigir** dados incorretos;
- **apagar** seus dados;
- **restringir** o tratamento;
- **portabilidade** dos dados que você nos deu com base em contrato ou consentimento;
- **se opor** ao tratamento baseado no nosso interesse legítimo;
- **retirar o consentimento** a qualquer momento, no app ou escrevendo para nós;
- **apresentar uma reclamação** a uma autoridade supervisora (seção 17).

Para exercer um direito, escreva para [{{email}}](mailto:{{email}}) com o assunto “Privacidade”. Como não sabemos seu nome nem seu e-mail, inclua seu **ID de suporte** (veja [Suporte]({{base}}/support)) para acharmos sua conta, e podemos pedir mais provas de que a conta é sua, como o número do pedido de uma compra. Respondemos em até um mês; se o pedido for complexo, podemos prorrogar por mais dois meses e explicaremos o motivo. <!-- REVIEW: contact e-mail pending -->

<!-- REVIEW: the internal support procedure (support-data-requests.md) currently sends no copy of account data until the app offers one, and binds a person to an account only by a store order ID plus a reply from the Apple or Google account's e-mail. The one-month answer is the GDPR Art. 12(3) duty; align the procedure or this text before publishing. -->

## 16. Mudanças nesta política

Podemos atualizar esta política quando o app ou a lei mudarem. A data no alto mostra a versão mais recente. Se uma mudança for importante para você, por exemplo um novo tipo de dado ou um novo destinatário, avisaremos você no app antes de ela entrar em vigor e pediremos o consentimento de novo quando a lei exigir.

## 17. Contato e reclamações

Escreva para [{{email}}](mailto:{{email}}) (assunto “Privacidade”), ou por correio para Oleksandr Yashchuk, ul. Na Zjeździe 11/5, 30-527 Kraków, Poland. <!-- REVIEW: contact e-mail pending -->

Você também pode reclamar à autoridade supervisora polonesa, o Presidente do Escritório de Proteção de Dados Pessoais (Prezes Urzędu Ochrony Danych Osobowych, UODO), ul. Stawki 2, 00-193 Warszawa, [uodo.gov.pl](https://uodo.gov.pl), ou à autoridade do país da UE onde você mora ou trabalha.

<!-- REVIEW: UODO street address (ul. Stawki 2, 00-193 Warszawa) is general knowledge, not from the brief; verify or remove. -->

Veja também: [Termos de Uso]({{base}}/terms) · [Suporte]({{base}}/support) · [Excluir sua conta]({{base}}/delete-account)
