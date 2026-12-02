const ffprobe = require('@ffprobe-installer/ffprobe');
module.exports = {
  appId: 'com.mateusfrmacedo.figurinhazap', productName: 'FigurinhaZap',
  directories: { output: 'dist', buildResources: 'assets' },
  files: ['desktop/**/*', 'src/**/*', 'package.json', '!node_modules/ffmpeg-static/ffmpeg', '!node_modules/@ffprobe-installer/**/ffprobe'],
  extraResources: [
    { from: 'node_modules/ffmpeg-static/ffmpeg', to: 'bin/ffmpeg' },
    { from: ffprobe.path, to: 'bin/ffprobe' },
    { from: 'assets/THIRD_PARTY_NOTICES.md', to: 'licenses/THIRD_PARTY_NOTICES.md' },
    { from: 'node_modules/ffmpeg-static/ffmpeg.LICENSE', to: 'licenses/FFmpeg.LICENSE' },
    { from: 'LICENSE', to: 'licenses/FigurinhaZap.LICENSE' },
  ],
  mac: { target: [{ target: 'dmg', arch: ['arm64'] }], icon: 'assets/icon.icns', category: 'public.app-category.utilities', identity: '-', hardenedRuntime: false, notarize: false, minimumSystemVersion: '13.0' },
  dmg: { title: 'Instalar FigurinhaZap', window: { width: 540, height: 360 }, contents: [
    { x: 145, y: 165, type: 'file' }, { x: 395, y: 165, type: 'link', path: '/Applications' },
  ] },
  artifactName: 'FigurinhaZap-${version}-macOS-${arch}.${ext}',
};
