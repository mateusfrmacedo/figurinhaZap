const $ = id => document.getElementById(id);
const statuses = { stopped: 'Offline', starting: 'Conectando…', connecting: 'Conectando…', qr: 'Escaneie o QR Code', connected: 'Online', stopping: 'Desconectando…', error: 'Falha ao conectar' };
let currentState;
function render(state) {
  currentState = state;
  $('status').textContent = statuses[state.status] || 'Offline';
  $('status').dataset.state = state.status;
  $('status').title = state.detail;
  const qrVisible = state.status === 'qr' && state.qr;
  $('qr').hidden = !qrVisible;
  if (qrVisible) $('qr').src = state.qr;
  else $('qr').removeAttribute('src');
  $('placeholder').hidden = Boolean(qrVisible);
  $('connect').textContent = state.running ? 'Desconectar' : 'Conectar';
  $('connect').disabled = ['starting', 'stopping'].includes(state.status);
}
$('connect').addEventListener('click', async () => {
  $('connect').disabled = true;
  try {
    render(await (currentState?.running ? window.figurinha.stop() : window.figurinha.start(currentState?.settings || { audioMode: 'native', allowGroups: false })));
  } catch (error) {
    $('status').textContent = 'Falha ao conectar';
    $('status').title = error.message;
    $('connect').disabled = false;
  }
});
window.figurinha.onUpdate(render);
window.figurinha.state().then(render);
