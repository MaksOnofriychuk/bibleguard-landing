---
title: "Excluir sua conta do BibleGuard"
description: "Como excluir sua conta e seus dados do BibleGuard, no app ou por e-mail, o que é apagado, o que é mantido e por quanto tempo."
updated: 2026-12-09
draft: true
---

Esta página explica como excluir sua conta no **BibleGuard**, o app de leitura da Bíblia e de pausa de apps publicado por **Oleksandr Yashchuk, empresário individual** (Kraków, Polônia), e o que acontece com seus dados.

Você pode excluir sua conta de duas formas: no app, o que vale na hora, ou por e-mail.

## 1. Antes de começar: cancele sua assinatura

**Excluir sua conta não cancela o BibleGuard Premium.** As assinaturas são cobradas pela Apple ou pelo Google. Se a sua se renova, cancele-a antes:

- iPhone: [Cancelar uma assinatura da Apple](https://support.apple.com/en-us/118428)
- Android: [Cancelar, pausar ou alterar uma assinatura no Google Play](https://support.google.com/googleplay/answer/7018481)

Desinstalar o app também não cancela a assinatura, nem exclui sua conta.

## 2. Exclua sua conta no app

1. Abra o BibleGuard e vá para a aba **Você**.
2. Role até a seção **Conta** e toque em **Excluir conta**.
3. Leia a mensagem e toque em **Excluir conta** para confirmar. Se você tem o Premium, a janela também mostra **Gerenciar assinatura**, para você cancelar a cobrança antes.

Sua conta é excluída na hora e o app recomeça do zero. Se o app mostrar **“Falha ao excluir a conta”**, verifique sua conexão e tente de novo; nada foi apagado. Se mostrar **“Falha ao confirmar a exclusão”**, ele exibe seu ID de suporte: envie esse ID para nós e vamos conferir e concluir a exclusão.

Isso vale tanto se você entrou na sua conta quanto se usa o BibleGuard como visitante.

## 3. Exclua sua conta por e-mail

Se você não tem mais o app, pode pedir a exclusão por e-mail.

1. No app, se ainda puder, encontre seu **ID de suporte**: abra a aba **Você**, role até o fim e toque na linha com o nome e a versão do app. A tela de compartilhamento do celular abre com o ID.
2. Envie um e-mail para **[{{email}}](mailto:{{email}})** com o assunto **“Excluir conta”**. Inclua seu ID de suporte e diga se você usou iPhone ou Android. <!-- REVIEW: contact e-mail pending -->
3. Não sabemos seu nome nem seu e-mail. Por isso, podemos pedir uma prova de que a conta é sua, por exemplo o número do pedido no recibo da App Store ou do Google Play, ou uma resposta enviada do e-mail da conta Apple ou Google com a qual você entrou.
4. Confirmamos por e-mail quando a conta for excluída.

Concluímos os pedidos de exclusão por e-mail **em até 30 dias, em geral em poucos dias**. Respondemos a todo e-mail em até 2 dias úteis.

<!-- REVIEW: decision T9 says e-mail deletion needs the Support ID and confirmation from the same address; the internal support procedure (support-data-requests.md) requires both a matching store order ID and a reply from the Apple/Google account's e-mail, and says a person with no purchase cannot be verified by e-mail. The text names both as examples; align the procedure and this page. -->

## 4. O que é apagado

Quando sua conta é excluída, o seguinte é apagado dos nossos servidores na hora, em uma só etapa:

- sua conta: o ID de usuário aleatório e o hash do segredo do seu celular;
- suas sessões e seus tokens de login;
- o ID da sua conta Apple ou Google vinculada;
- seus dados de leitura sincronizados: versículos salvos, dias de leitura, versículos abertos dentro do limite diário grátis, sua escolha de tradução, seu recorde de sequência e sua escolha de sincronização;
- seus celulares registrados e os tokens de notificação push, e o registro dos lembretes enviados;
- o status da sua assinatura.

Depois, a partir de alguns minutos mais tarde:

- seu registro de cliente na **RevenueCat**, nossa provedora de assinaturas, é excluído (com novas tentativas automáticas até dar certo);
- se você entrou com a Apple, o acesso do app ao seu Apple ID é revogado;
- o compartilhamento opcional de dados é desativado no seu celular, e pedimos à **PostHog** e à **AppsFlyer** que apaguem o que receberam deste app com os IDs que seu celular usou (só se você tinha ativado Estatísticas de uso ou Rastreamento). A PostHog conclui a exclusão em cerca de duas semanas e guarda backups por mais cerca de duas semanas; a AppsFlyer segue o próprio prazo.

No celular de onde você excluiu, o app apaga seus versículos salvos, seu histórico de leitura, sua sequência e seus ajustes, e recomeça como um novo visitante.

## 5. O que é mantido, e por quanto tempo

| O quê | Por quê | Por quanto tempo |
| --- | --- | --- |
| Registros do log de segurança (seu ID de usuário, ID da sessão, o tipo e a hora dos eventos de segurança) | Para investigar invasão de conta ou abuso | 1 ano a partir do evento |
| Registro da exclusão (seu ID de usuário, quando foi pedida e quando terminou) | Para concluir e comprovar a exclusão | 1 ano depois que a exclusão termina |
| Um hash irreversível do seu ID de usuário excluído, sem mais nada | Para que ninguém mais possa assumir esse ID | Para sempre; não pode ser ligado de volta a você |
| Tarefas em segundo plano que executam a exclusão | Para concluir as etapas acima | Até 14 dias |
| O token criptografado de login com a Apple | Para revogar o acesso do app ao seu Apple ID | Até a Apple confirmar a revogação, depois 1 dia |
| Logs do servidor (endereço IP, user agent, ID de usuário) | Os logs não são editados depois de escritos | Até expirarem, 7 dias |
| Relatórios de erros (Sentry) | Relatórios já enviados | Até expirarem, 30 dias |
| Backups do banco de dados | Backups não podem ser editados | Até expirarem, até 3 dias |
| Registros de eventos de assinatura da RevenueCat | Já processados; não guardam mais seu ID de usuário | 90 dias |

A Apple e o Google mantêm os próprios registros das suas compras e do seu Apple ID ou conta Google, conforme os termos de cada um. Excluir sua conta do BibleGuard não os exclui.

<!-- REVIEW: log (7 days) and backup (up to 3 days) periods assume the Render Hobby plan and Sentry 30 days the Developer plan; the Render plan was not verified (T10). Re-check after the production plans are fixed. -->

## 6. Dados que ficam só no seu celular

Alguns dados nunca saem do seu celular, então não podemos excluí-los por você: por exemplo, os apps que você escolheu pausar, seus dados de Tempo de Uso ou de uso de apps, seus ajustes de bloqueio e as traduções da Bíblia que você baixou. Eles somem quando você **desinstala o app**.

- No iPhone, uma cópia dos dados do app pode estar no backup do próprio celular (por exemplo, o Backup do iCloud). Ela é removida quando você apaga esses backups.
- Em outro celular que ainda esteja conectado à conta excluída, os dados ficam nesse celular e deixam de sincronizar. Desinstale o app lá também, se quiser apagá-los.

## 7. Só uma parte dos seus dados?

Você não precisa excluir a conta para remover alguns dados:

- **Dados de leitura sincronizados:** desative a sincronização em **Você → Privacidade**. Isso exclui a cópia nos nossos servidores; seus dados continuam no celular.
- **Compartilhamento opcional de dados:** desative Relatórios de erros, Estatísticas de uso ou Rastreamento em **Você → Privacidade → Compartilhar dados**. Desativar Estatísticas de uso ou Rastreamento também pede à PostHog ou à AppsFlyer que apaguem o que receberam; você também pode escrever para nós, com os IDs mostrados nessa tela.

## 8. Dúvidas

Escreva para [{{email}}](mailto:{{email}}). Se a nossa resposta não satisfizer você, pode reclamar à autoridade polonesa de proteção de dados (UODO, [uodo.gov.pl](https://uodo.gov.pl)) ou à autoridade do seu país da UE. <!-- REVIEW: contact e-mail pending -->

Veja também: [Política de Privacidade]({{base}}/privacy) · [Suporte]({{base}}/support) · [Termos de Uso]({{base}}/terms)
