# FigurinhaZap

Um bot de WhatsApp que transforma fotos e vídeos em figurinhas automaticamente. Disponível como aplicativo para Mac, com QR Code, status de conexão e controles para iniciar e parar.

[**Baixar instalador para Mac · Apple Silicon**](https://github.com/mateusfrmacedo/figurinhaZap/releases/latest) · [Código-fonte](https://github.com/mateusfrmacedo/figurinhaZap) · [Downloads e versões](https://github.com/mateusfrmacedo/figurinhaZap/releases)

## Ícone e aplicativo

<img src="assets/icon.png" alt="Ícone do FigurinhaZap, sem margem branca externa" width="128" height="128">

Print real do aplicativo aberto:

<img src="assets/screenshot.png" alt="FigurinhaZap aberto, em janela pequena e fixa" width="340">

## Instalação no Mac

1. Na página de [Releases](https://github.com/mateusfrmacedo/figurinhaZap/releases/latest), baixe `FigurinhaZap-1.1.3-macOS-arm64.dmg`.
2. Abra o DMG e arraste **FigurinhaZap** para **Aplicativos**.
3. Abra o aplicativo e clique em **Conectar**.
4. No celular, vá a **WhatsApp → Configurações → Aparelhos conectados → Conectar aparelho** e escaneie o QR da janela.
5. Aguarde o status **Online**. De **outro número**, envie uma foto ou um vídeo ao número conectado.

O DMG é para **Mac com Apple Silicon (M1, M2, M3, M4 ou posterior), macOS 13 ou superior**. Ele inclui Electron/Node, FFmpeg e FFprobe: não precisa instalar dependências. Mac Intel pode executar pelo código-fonte com Node 24.

Esta versão possui assinatura ad hoc e **não é notarizada pela Apple**. O macOS pode bloquear a primeira abertura de um download. Se isso ocorrer, confira a origem do arquivo e use **Ajustes do Sistema → Privacidade e Segurança → Abrir Mesmo Assim**, quando essa opção estiver disponível. Não é necessário desativar o Gatekeeper.

Mantenha o aplicativo aberto e o Mac conectado à internet. Fechar a janela encerra o bot depois de finalizar a fila. Sua sessão fica salva apenas neste computador; o aplicativo não roda na nuvem nem continua trabalhando com o Mac desligado.

## O que o bot faz

| Você envia | O bot responde |
| --- | --- |
| Foto PNG/JPEG | Figurinha estática de 512 × 512, até 100 KB, sem bordas adicionadas |
| Vídeo de até 7 segundos | Figurinha animada, até 500 KB, mantendo a duração original |
| Vídeo com som | Figurinha com áudio nativo experimental, conforme a configuração |
| Vídeo acima de 7 segundos | Aviso para cortar o vídeo e reenviar; não corta nem converte automaticamente |
| Mensagem de texto, como “oi” | Instruções para enviar foto ou vídeo |

Antes da conversão, o bot informa **“Estou criando sua figurinha”**. Fotos preenchem o quadrado com **recorte central**, preservando a proporção e a transparência original de PNG. Isso pode cortar as laterais ou o topo da foto. Vídeos preservam o enquadramento com margens transparentes.

Não precisa digitar comando para converter. As legendas opcionais `!sem-audio` e `!audio-separado` substituem o modo de áudio apenas para aquele envio. `!ajuda` também mostra a mensagem: “Envie uma imagem ou um vídeo de até 7 segundos para criar uma figurinha.”

Mensagens próprias, status, transmissões e mídias de visualização única são ignorados. Grupos vêm desativados. O intervalo padrão é de 5 segundos por remetente: novos pedidos durante esse intervalo são ignorados para evitar excesso de respostas.

## Aplicativo simples

A janela tem tamanho fixo de **340 × 440 pixels**. Mostra o QR Code, o botão **Conectar/Cancelar/Desconectar**, o status **Online/Offline** e a opção **Novo QR Code**. É possível cancelar mesmo durante a inicialização.

**Novo QR Code** encerra a tentativa atual, guarda uma cópia da sessão anterior em `session-backup-*` e inicia um novo pareamento. Não exige apagar arquivos manualmente. Uma sessão encerrada pelo WhatsApp também é arquivada para permitir um novo QR na próxima conexão. Tentativas sem QR nem conexão confirmada são interrompidas após 60 segundos; o cancelamento tem encerramento forçado de segurança após 8 segundos, se necessário.

O menu **Opções** permite escolher o áudio (nativo, separado ou sem áudio) e ativar respostas em grupos. Mudanças são aplicadas ao desconectar e conectar novamente. Os registros ficam no menu **FigurinhaZap → Abrir registros no Terminal**.

As configurações, credenciais e registros ficam em `~/Library/Application Support/FigurinhaZap/`, fora do pacote distribuído. O modo Terminal usa `.auth/` na pasta do projeto por padrão; é uma sessão independente. Não execute dois bots ligados à mesma sessão ou número ao mesmo tempo.

## Áudio nativo e velocidade

O modo **Na figurinha · experimental** inclui um áudio Opus na mensagem da figurinha, usando a estrutura de protocolo observada por desenvolvedores do Baileys. Não é uma especificação oficial da Meta. Receber, reproduzir, salvar e reencaminhar com áudio depende da versão do WhatsApp; pode haver envio aceito sem o som tocar no celular destinatário.

Se o som não funcionar, selecione **Opções → Áudio → Enviar separado** e reinicie o bot, ou envie o vídeo com a legenda `!audio-separado`. O bot envia a animação e o áudio em duas mensagens nesse modo.

A versão 1.1 gera WebP e Opus na mesma execução do FFmpeg, usa compressão mais rápida e faz os dois uploads de mídia em paralelo. Em um teste local no mesmo Mac, com um vídeo sintético de 7s/320 × 240 a 15 fps, a conversão passou de **32,4s para 2,6s** (arquivo animado de aproximadamente 418 KB). O novo perfil começa em 12 fps e reduz qualidade/quadros se necessário para respeitar 500 KB. O resultado varia com o conteúdo e o hardware; esses tempos não incluem o envio pelo WhatsApp.

## Abrir pelo código-fonte ou Terminal

Requer **Node.js 24 LTS** e npm (mínimo técnico: Node 22.9). FFmpeg e FFprobe são instalados pelo npm nas plataformas suportadas.

```sh
git clone https://github.com/mateusfrmacedo/figurinhaZap.git
cd figurinhaZap
npm ci
npm run desktop
```

No Mac, depois de baixar ou clonar o código, dê dois cliques em **`Abrir FigurinhaZap.command`** para abrir o aplicativo a partir do projeto. O script instala as dependências se ainda não existirem.

Para usar só o Terminal, dê dois cliques em **`Iniciar no Terminal.command`** ou execute:

```sh
npm start
```

O QR aparece no Terminal e também é atualizado em `.auth/qr.png`. A sessão é reaproveitada nas próximas execuções. Ctrl+C encerra com segurança. Se o Finder não permitir executar um `.command` do código-fonte, use o Terminal com os comandos acima.

Se seu npm bloquear o download do Electron ou FFmpeg, autorize apenas os scripts necessários e reinstale os binários:

```sh
npm approve-scripts electron ffmpeg-static
npm rebuild electron ffmpeg-static
```

Em versões do npm sem `approve-scripts`, esse passo não se aplica. FFprobe vem em um pacote específico da plataforma; seu script apenas ajusta a permissão de execução.

## Configuração avançada do modo Terminal

```sh
cp .env.example .env
```

| Variável | Padrão | Função |
| --- | --- | --- |
| `AUDIO_MODE` | `native` | `native`, `separate` ou `off` |
| `ALLOW_GROUPS` | `false` | Responder automaticamente em grupos |
| `ALLOWED_JIDS` | vazio | Conversas autorizadas separadas por vírgula; vazio autoriza todos os privados |
| `MAX_MEDIA_MB` | `20` | Tamanho máximo de entrada em MB |
| `MAX_QUEUE` | `10` | Máximo de trabalhos, incluindo o ativo |
| `COOLDOWN_SECONDS` | `5` | Intervalo mínimo por remetente/conversa |
| `AUTH_DIR` | `.auth` | Pasta de credenciais do modo Terminal |
| `FFMPEG_PATH` | binário npm | Caminho alternativo de FFmpeg |
| `FFPROBE_PATH` | binário npm | Caminho alternativo de FFprobe |
| `LOG_LEVEL` | `info` | Nível dos registros |

Algumas contas usam JIDs `@lid` em vez de números `@s.whatsapp.net`. Use o identificador real na lista de acesso. `LOG_LEVEL=debug` registra o JID de conversas recusadas; mantenha esses registros privados.

## Docker

```sh
docker compose up --build -d
docker compose logs -f bot
```

Escaneie o QR nos registros. Para parar, `docker compose down`. A sessão persiste no volume `bot-session`; não use `down -v` para preservar o pareamento. Docker não abre a interface gráfica do Mac.

## Testes e build do instalador

```sh
npm run check
npm test
npm run test:desktop
npm run benchmark -- caminho/para/video.mp4
```

Os testes do bot cobrem texto, avisos, limites, fila, duplicatas, visualização única, protocolo de áudio e conversão de arquivos reais com FFmpeg. O teste desktop abre a aplicação, gera um QR real em sessão temporária, valida o cancelamento na inicialização, gera outro QR diferente com backup da sessão e encerra a conexão sem usar sua conta. Para testar o DMG já compilado:

```sh
npm run test:desktop -- "dist/mac-arm64/FigurinhaZap.app/Contents/MacOS/FigurinhaZap"
```

Build em um Mac Apple Silicon com Xcode Command Line Tools:

```sh
./scripts/build-mac.sh
```

O instalador fica em `dist/`. Binários são distribuídos em **Releases → Assets** do GitHub. Não há pacote npm publicado nem credenciais dentro do DMG. A integração contínua executa os testes do bot no GitHub Actions.

## Problemas comuns

- **Fica em “Conectando” sem QR:** clique em **Cancelar** ou **Novo QR Code**. O segundo botão inicia outra sessão, preservando a anterior em backup.
- **QR lido, mas “Não foi possível conectar”:** use o QR mais recente. O bot consulta a versão atual do WhatsApp Web antes de cada conexão. Confira o WhatsApp atualizado e os aparelhos vinculados. QR gerado não significa que o pareamento terminou: aguarde **Online**.
- **Sessão encerrada pelo WhatsApp:** confira o registro e os aparelhos conectados no celular antes de iniciar novamente.
- **Lock antigo após queda forçada:** confirme que não existe outra instância ativa antes de remover apenas `bot.lock` da pasta da sessão. Não apague suas credenciais sem necessidade.
- **Fila cheia:** o bot avisa e a pessoa pode reenviar mais tarde. A fila fica em memória; reiniciar descarta trabalhos pendentes.
- **Falha de conversão:** tente arquivo menor ou vídeo com menos movimento. O bot reduz a compressão em etapas e pode recusar conteúdo que continue acima do limite.
- **Bot parado:** iniciar o aplicativo não ativa a conexão automaticamente; clique em **Conectar**.

## Privacidade e limites

A conexão usa **Baileys**, uma biblioteca não oficial do protocolo WhatsApp Web. Mudanças no WhatsApp podem interromper o funcionamento, e esse tipo de integração pode resultar em restrições à conta. Uma conta dedicada facilita operar o bot.

O código não publica nem envia sua sessão para o GitHub. As credenciais ficam na pasta local da sessão; não compartilhe essas pastas ou seus registros privados. Mídias temporárias são apagadas no sucesso e na falha; uma interrupção forçada pode deixar arquivos na pasta temporária do sistema.

O teste automático confirma a estrutura do áudio e os arquivos gerados, mas **não garante reprodução do som em todos os celulares**. O aplicativo mostra “Online” apenas após a confirmação de conexão pelo WhatsApp.

## Referências

- [Requisitos oficiais de stickers](https://github.com/WhatsApp/stickers/blob/main/Android/README.md).
- [Baileys](https://github.com/WhiskeySockets/Baileys) e [formato experimental de áudio — issue #2932](https://github.com/WhiskeySockets/Baileys/issues/2932).
- [Electron](https://www.electronjs.org/) e [electron-builder](https://www.electron.build/).
- [FFmpeg](https://ffmpeg.org/), [ffmpeg-static](https://github.com/eugeneware/ffmpeg-static) e [FFprobe Installer](https://github.com/SavageCore/node-ffprobe-installer).

Código do projeto sob [licença MIT](LICENSE). Dependências e binários de terceiros mantêm suas próprias licenças.
