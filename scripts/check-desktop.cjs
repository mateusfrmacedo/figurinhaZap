const { _electron: electron, expect } = require('@playwright/test');
const { mkdtemp, rm, mkdir } = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
(async () => {
  const root = path.resolve(__dirname, '..');
  const dir = await mkdtemp(path.join(os.tmpdir(), 'figurinhazap-ui-'));
  const env = { ...process.env, FIGURINHA_DATA_DIR: dir };
  delete env.ELECTRON_RUN_AS_NODE;
  let app;
  try {
    app = await electron.launch({ ...(process.argv[2] ? { executablePath: path.resolve(process.argv[2]), args: [] } : { args: [root] }), env, timeout: 30000 });
    const page = await app.firstWindow();
    const errors = []; page.on('pageerror', error => errors.push(error.message));
    await expect(page.locator('#status')).toHaveText('Offline');
    await expect(page.locator('#connect')).toHaveText('Conectar');
    expect(await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].isResizable())).toBe(false);
    await mkdir(path.join(root, '.tmp'), { recursive: true });
    await page.screenshot({ path: path.join(root, '.tmp', 'desktop.png') });
    await page.locator('#connect').click();
    await expect(page.locator('#status')).toHaveText('Escaneie o QR Code', { timeout: 45000 });
    await expect(page.locator('#qr')).toBeVisible();
    expect(await page.locator('#qr').evaluate(img => img.complete && img.naturalWidth > 0)).toBeTruthy();
    await expect(page.locator('#connect')).toHaveText('Desconectar');
    await page.locator('#connect').click();
    await expect(page.locator('#status')).toHaveText('Offline', { timeout: 15000 });
    await expect(page.locator('#qr')).toBeHidden();
    await expect(page.locator('#connect')).toBeEnabled();
    expect(errors).toEqual([]);
    console.log('Desktop aprovado: janela pequena e fixa, conexão, QR real, desconexão e limpeza do QR.');
  } finally {
    if (app) await app.close();
    await rm(dir, { recursive: true, force: true });
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
