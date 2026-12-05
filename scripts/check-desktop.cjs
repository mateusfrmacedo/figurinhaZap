const { _electron: electron, expect } = require('@playwright/test');
const { mkdtemp, rm, mkdir, writeFile, readdir, readFile } = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
(async () => {
  const root = path.resolve(__dirname, '..');
  const dir = await mkdtemp(path.join(os.tmpdir(), 'figurinhazap-ui-'));
  const env = { ...process.env, FIGURINHA_DATA_DIR: dir };
  delete env.ELECTRON_RUN_AS_NODE;
  let app, frozenPid;
  try {
    app = await electron.launch({ ...(process.argv[2] ? { executablePath: path.resolve(process.argv[2]), args: [] } : { args: [root] }), env, timeout: 30000 });
    const page = await app.firstWindow();
    const errors = []; page.on('pageerror', error => errors.push(error.message));
    await expect(page.locator('#status')).toHaveText('Offline');
    await expect(page.locator('#connect')).toHaveText('Conectar');
    expect(await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].isResizable())).toBe(false);
    await mkdir(path.join(root, '.tmp'), { recursive: true });
    await page.screenshot({ path: path.join(root, '.tmp', 'desktop.png') });
    // Cancelar continua disponível mesmo enquanto o worker está inicializando.
    await page.locator('#connect').click();
    await expect(page.locator('#connect')).toHaveText('Cancelar');
    await expect(page.locator('#connect')).toBeEnabled();
    await page.locator('#connect').click();
    await expect(page.locator('#status')).toHaveText('Offline', { timeout: 12000 });
    await page.locator('#connect').click();
    await expect(page.locator('#status')).toHaveText('Escaneie o QR Code', { timeout: 45000 });
    await expect(page.locator('#qr')).toBeVisible();
    expect(await page.locator('#qr').evaluate(img => img.complete && img.naturalWidth > 0)).toBeTruthy();
    await expect(page.locator('#connect')).toHaveText('Cancelar');
    const firstQR = await page.locator('#qr').getAttribute('src');
    await writeFile(path.join(dir, 'session', 'reset-marker'), 'sessão de teste');
    await page.locator('#new-qr').click();
    await expect(page.locator('#status')).toHaveText('Escaneie o QR Code', { timeout: 45000 });
    await expect(page.locator('#qr')).not.toHaveAttribute('src', firstQR);
    await expect(page.locator('#new-qr')).toBeEnabled();
    const backups = (await readdir(dir)).filter(name => name.startsWith('session-backup-'));
    expect(backups.length).toBe(1);
    expect(await readFile(path.join(dir, backups[0], 'reset-marker'), 'utf8')).toBe('sessão de teste');
    await page.locator('#connect').click();
    await expect(page.locator('#status')).toHaveText('Offline', { timeout: 15000 });
    await expect(page.locator('#qr')).toBeHidden();
    await expect(page.locator('#connect')).toBeEnabled();
    // Simula um worker realmente travado: cancelar deve recuperar a janela em até 8s.
    await page.locator('#connect').click();
    await expect.poll(async () => {
      frozenPid = await app.evaluate(({ app }) => app.getAppMetrics().find(item => item.name === 'FigurinhaZap Bot')?.pid);
      return frozenPid || 0;
    }).toBeGreaterThan(0);
    process.kill(frozenPid, 'SIGSTOP');
    await expect(page.locator('#connect')).toBeEnabled();
    await page.locator('#connect').click();
    await expect(page.locator('#status')).toHaveText('Offline', { timeout: 12000 });
    expect(() => process.kill(frozenPid, 0)).toThrow();
    frozenPid = undefined;
    expect(errors).toEqual([]);
    console.log('Desktop aprovado: cancelar na inicialização, QR real, novo QR diferente com backup, parada, recuperação de processo travado e janela fixa.');
  } finally {
    if (frozenPid) { try { process.kill(frozenPid, 'SIGCONT'); } catch {} }
    if (app) await app.close();
    await rm(dir, { recursive: true, force: true });
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
