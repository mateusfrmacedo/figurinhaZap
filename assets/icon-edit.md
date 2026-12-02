# Ícone do FigurinhaZap

Imagem enviada pelo usuário: IMG_7985.jpg. Edição com a ferramenta integrada ImageGen; exportação e máscara arredondada do macOS com AppKit. O original pessoal não é incluído no projeto.

Prompt utilizado para a versão selecionada:

> Create a faithful app-icon cutout from the attached JPEG. Only OUTSIDE the rounded-square sticker is transparent. Crucial: the entire sticker interior must be SOLID OPAQUE light gray (#D8D8D8), alpha 255; it is NOT a hollow outline or transparent frame. Keep the original rounded-square silhouette, folded bottom-right corner and small dark gray centered download arrow. The contour is a slightly darker gray, the interior is opaque flat light gray. Preserve the simple flat grayscale design, with smooth clean edges and no shadows, haze or particles. Remove the exterior rectangular white background/margin entirely, but keep the whole sticker face solid opaque. Square canvas, centered icon occupying 94% of canvas, all exterior pixels transparent, all interior pixels opaque. No new symbols or text. The final must look like a single solid gray sticker with a dark download arrow, not a floating arrow within a hollow frame.

Arquivos: `icon-source.png` (edição selecionada), `icon.png` (exportação para macOS), `icon.icns` (ícone do aplicativo). O README exibe `icon.png` e a captura real em `screenshot.png`.

Para reconstruir a exportação e o instalador:

```sh
swift scripts/export-icon.swift assets/icon-source.png assets/icon.png
./scripts/build-mac.sh
```
