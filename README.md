# App Nexus v2: passo a passo para colocar no ar

Endereço novo do app: **https://joaovictorsouza-art.github.io/nexus-app/**

A planilha continua sendo o banco de dados. Nada é apagado.

## 1. GitHub (João, 2 minutos)
1. Abra https://github.com/new
2. Repository name: `nexus-app`. Marque **Public**. Não marque README. Clique **Create repository**.
3. Abra https://github.com/apps/claude/installations/select_target, escolha sua conta e dê acesso ao `nexus-app` (ou a todos).
4. Avise o Claude: ele envia os arquivos e liga o GitHub Pages.

Por que público: o GitHub Pages grátis só publica repositório público. Fica público só o código das telas. Os dados continuam na planilha, e o servidor só entrega dados para quem entra com o PIN.

## 2. OneSignal, o serviço que manda as notificações (João, 5 minutos, grátis)
1. Crie a conta em https://onesignal.com (plano Free).
2. **New App/Website** → nome `Nexus` → plataforma **Web**.
3. Integração: **Typical Site**.
   - Site Name: `Nexus`
   - Site URL: `https://joaovictorsouza-art.github.io`
   - Auto Resubscribe: ligado. Default icon: pode enviar o `icons/icon-192.png`.
4. Em **Advanced / Service Worker Settings**, ative a customização e preencha:
   - Path to service worker files: `/nexus-app/`
   - Main service worker filename: `OneSignalSDKWorker.js`
   - Updater service worker filename: `OneSignalSDKWorker.js`
   - Service worker registration scope: `/nexus-app/`
5. Salve. Em **Settings → Keys & IDs**:
   - Copie o **App ID** e mande para o Claude (ele é público, pode mandar no chat).
   - Crie uma **API Key** (App API Key). **Não mande essa no chat.** Ela vai no passo 3.

## 3. Apps Script (João ou Claude pelo navegador)
1. Abra a planilha "Nexus — Organização (banco de dados)" → Extensões → Apps Script.
2. Arquivo **Código.gs**: apague tudo e cole o conteúdo de `Codigo.gs (colar no Apps Script).txt`. Salve. (O arquivo Index pode ficar, não é mais usado.)
3. No topo, escolha a função **instalar** e clique **Executar**. Autorize quando o Google pedir (ele vai pedir para "conectar a serviço externo" e "executar quando você não estiver presente": é o OneSignal e o lembrete das 8h).
   Isso: cria as abas Lançamentos e Metas, coloca a meta de dezembro (R$ 4.000), passa as tarefas abertas do Enzo para o Bruno, apaga o PIN do Enzo e liga os lembretes de hora em hora.
4. **Configurações do projeto** (engrenagem) → **Propriedades do script** → Adicionar:
   - `ONESIGNAL_APP_ID` = o App ID
   - `ONESIGNAL_API_KEY` = a API Key
5. **Implantar → Gerenciar implantações** → lápis na implantação atual → Versão: **Nova versão** → Executar como: **Eu** → Quem pode acessar: **Qualquer pessoa** → Implantar. O link do Apps Script continua o mesmo.

## 4. Cada sócio no iPhone (20 segundos cada)
1. Abra **https://joaovictorsouza-art.github.io/nexus-app/** no **Safari** (não pelo navegador do WhatsApp).
2. Toque em **Compartilhar** (quadrado com seta) → **Adicionar à Tela de Início** → **Adicionar**.
3. Abra pelo **ícone novo**, escolha seu nome, digite o PIN de sempre.
4. Toque no sino → **Ativar notificações** → **Permitir**. Chega uma notificação de teste.

iPhone precisa estar no iOS 16.4 ou mais novo (Ajustes → Geral → Sobre).

## O que chega de notificação
- Tarefa nova passada pra você, tarefa geral nova, tarefa compartilhada com você, comentário nas suas tarefas.
- Cliente novo no funil ou chegando na sua etapa.
- Cliente fechado (todo mundo recebe, com o valor).
- Meta do mês batida (todo mundo).
- 8h: resumo do dia (vencendo hoje + atrasadas + lembrete da reunião das 9h; na quarta, do resumo da semana).
- 15h: lembrete de quem ainda tem tarefa vencendo hoje.
- Silêncio das 22h às 7h: o que acontecer nesse horário chega às 7h.

## Como a meta conta
- **Vendido**: valor único + valor mensal de quem fechou no mês (preenchido no "Fechou! Registrar venda").
- **Recebido**: entradas lançadas no Painel → Lançamentos. Entram sozinhas quando alguém marca "Pago" no funil ou conclui a tarefa de cobrança mensal. A Paula lança o resto (entradas e despesas).
- A barra da meta usa o **recebido**; o vendido aparece junto.
