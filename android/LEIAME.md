# Oscila para Android

App pequeno que abre https://mmsps.github.io/oscila/ em tela cheia (Trusted Web Activity).
O conteúdo vem do site: mudou o site, mudou o app. Só é preciso um pacote novo quando algo desta pasta mudar.

- Identificador: `io.github.mmsps.oscila` (não pode mudar depois do primeiro envio)
- Android 7 ou mais novo; feito para o Android 16 (API 36)

## Gerar o pacote

Precisa de Java 17 ou mais novo, Gradle 8.14 e o SDK do Android (`platforms;android-36` e `build-tools;36.0.0`), com `ANDROID_HOME` apontando para ele.

1. Aumente `versionCode` em `app/build.gradle` a cada envio. O `versionName` vem do `package.json`.
2. Crie `android/chave.properties` (fora do git):

       arquivo=/caminho/para/oscila-envio.jks
       apelido=oscila
       senha=...

3. Rode `gradle bundleRelease` nesta pasta. O pacote sai em `app/build/outputs/bundle/release/app-release.aab`.
4. Antes de enviar, instale o APK (`gradle assembleRelease`) num Android e veja se o app abre.

**A chave e a senha nunca entram no repositório, que é público.**

## Ligação com o site

Sem ela, o app abre com a barra do navegador em cima. O arquivo fica em outro repositório, `mmsps.github.io`,
no endereço `https://mmsps.github.io/.well-known/assetlinks.json`:

    [{
      "relation": ["delegate_permission/common.handle_all_urls"],
      "target": {
        "namespace": "android_app",
        "package_name": "io.github.mmsps.oscila",
        "sha256_cert_fingerprints": ["<SHA-256 da chave de assinatura do app>"]
      }
    }]

O código SHA-256 é o da **chave de assinatura do app**, mostrado no Play Console depois do primeiro envio, e não o da chave de envio.
A Play pode assinar com mais de uma chave, e todas precisam estar na lista. Para conferir, baixe o APK universal assinado no Explorador de pacotes do Play Console
e veja as chaves dele com `apksigner verify --print-certs`.
Nesse repositório é preciso também um arquivo vazio `.nojekyll`, ou o GitHub Pages ignora a pasta `.well-known`.
