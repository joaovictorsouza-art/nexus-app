/**
 * Nexus — Organização (versão 2, dezembro/2026)
 * A planilha continua sendo o banco de dados. Agora o app fica no GitHub Pages
 * (ícone na tela do iPhone + notificações) e conversa com este script como API.
 *
 * Abas: Tarefas, Clientes, Clientes Geral, Lançamentos, Metas, Config.
 * NUNCA renomeie abas, cabeçalhos ou a coluna ID.
 *
 * Depois de colar: rode a função "instalar" uma vez (menu Executar).
 */

/* ======================= CONFIGURAÇÃO ======================= */
const APP_URL = 'https://joaovictorsouza-art.github.io/nexus-app/';
const MEMBROS = { joao: 'João', paula: 'Paula', bruno: 'Bruno', antonio: 'Antonio' };
const ETAPA_DONO = { prospeccao: 'bruno', venda: 'bruno', followup: 'bruno', fechado: 'joao', cobranca: 'joao', acompanhamento: 'joao' };
const ETAPA_NOME = { prospeccao: 'Prospecção', venda: 'Venda presencial', followup: 'Follow-up', fechado: 'Fechado', cobranca: 'Cobrança', acompanhamento: 'Acompanhamento', concluido: 'Concluído', perdido: 'Perdido' };
const SILENCIO_INICIO = 22; // sem notificação das 22h…
const SILENCIO_FIM = 7;     // …até as 7h (o que chegar nesse horário sai às 7h)

const TABELAS = {
  tasks: {
    aba: 'Tarefas',
    colunas: [
      ['id', 'ID'], ['title', 'Tarefa'], ['owner', 'Responsável'], ['shared', 'Compartilhada com'],
      ['general', 'Geral'], ['due', 'Prazo'], ['priority', 'Prioridade'], ['clientId', 'Cliente (ID)'],
      ['stage', 'Etapa'], ['area', 'Área'], ['done', 'Concluída'], ['completedAt', 'Concluída em'],
      ['recurring', 'Recorrente'], ['auto', 'Automática'], ['checklist', 'Checklist'],
      ['comments', 'Comentários'], ['createdBy', 'Criada por'], ['createdAt', 'Criada em'],
    ],
  },
  clients: {
    aba: 'Clientes',
    colunas: [
      ['id', 'ID'], ['name', 'Cliente'], ['stage', 'Etapa'], ['stageSince', 'Na etapa desde'],
      ['services', 'Serviços'], ['notes', 'Observações'], ['createdBy', 'Criado por'], ['createdAt', 'Criado em'],
      // novas (v2) — sempre no fim
      ['oneTime', 'Valor único (R$)'], ['monthly', 'Valor mensal (R$)'], ['products', 'Produtos vendidos'],
      ['closedAt', 'Fechado em'], ['summary', 'Resumo (visão CEO)'],
    ],
  },
  geral: {
    aba: 'Clientes Geral',
    colunas: [
      ['id', 'ID'], ['name', 'Cliente'], ['category', 'Categoria'], ['neighborhood', 'Bairro'],
      ['address', 'Endereço'], ['cep', 'CEP'], ['phone', 'Telefone / WhatsApp'], ['contact', 'Contato (quem decide)'],
      ['firstVisit', 'Primeira visita'], ['visitedBy', 'Quem visitou'],
      ['googleRating0', 'Nota Google (1ª visita)'], ['googleReviews0', 'Avaliações Google (1ª visita)'], ['googleDate0', 'Nota da 1ª visita medida em'],
      ['googleRating', 'Nota Google (atual)'], ['googleReviews', 'Avaliações Google (atual)'], ['googleDate', 'Nota atual medida em'],
      ['interest', 'Interesse (0-10)'], ['status', 'Andamento'], ['offered', 'Produto oferecido'],
      ['delivered', 'Serviços realizados'], ['lastVisit', 'Última visita'], ['nextContact', 'Próximo contato'],
      ['funnelId', 'Cliente no funil (ID)'], ['visits', 'Histórico de visitas'], ['notes', 'Observações'],
      ['createdBy', 'Criado por'], ['createdAt', 'Criado em'],
    ],
  },
  // dinheiro que entrou (receita) e que saiu (despesa) — a Paula lança
  money: {
    aba: 'Lançamentos',
    colunas: [
      ['id', 'ID'], ['date', 'Data'], ['type', 'Tipo'], ['amount', 'Valor (R$)'], ['desc', 'Descrição'],
      ['clientId', 'Cliente (ID)'], ['category', 'Categoria'], ['createdBy', 'Lançado por'], ['createdAt', 'Lançado em'],
    ],
  },
  // uma linha por mês (ID = aaaa-mm)
  goals: {
    aba: 'Metas',
    colunas: [
      ['id', 'Mês (aaaa-mm)'], ['revenue', 'Faturamento (R$)'], ['mrr', 'Recorrente ativo (R$)'], ['newClients', 'Clientes novos'],
      ['visits', 'Visitas'], ['nfc', 'Cartões/placas NFC'], ['notes', 'Observações'],
    ],
  },
};
const LISTAS = ['shared', 'services', 'delivered', 'products'];
const JSONS = ['checklist', 'comments', 'visits'];
const BOOLS = ['general', 'done', 'auto'];
const DATAS = ['due', 'firstVisit', 'lastVisit', 'nextContact', 'googleDate0', 'googleDate', 'closedAt', 'date'];
const DONOS = ['owner', 'createdBy', 'visitedBy'];

/* ======================= LINK ANTIGO ======================= */
// Quem abrir o link antigo do Google cai numa página com o botão pro app novo.
function doGet() {
  const html = '<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<style>body{margin:0;background:#0A0614;color:#F4F0FF;font:16px system-ui;display:flex;min-height:100vh;align-items:center;justify-content:center;text-align:center;padding:24px}' +
    'a{display:inline-block;margin-top:18px;background:linear-gradient(135deg,#8B5CF6,#6D28D9);color:#fff;padding:14px 22px;border-radius:12px;text-decoration:none;font-weight:700}</style></head>' +
    '<body><div><h2>O app da Nexus mudou de endereço</h2><p>Agora ele vira ícone na tela do celular e manda notificações.</p>' +
    '<a href="' + APP_URL + '" target="_top">Abrir o app novo</a></div></body></html>';
  return HtmlService.createHtmlOutput(html).setTitle('Nexus — Organização')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/* ======================= API (o app chama aqui) ======================= */
let ATOR_ = '';

function doPost(e) {
  let res;
  try {
    const req = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    res = { ok: true, data: atender_(req) };
  } catch (err) {
    res = { ok: false, error: String(err && err.message || err) };
  }
  return ContentService.createTextOutput(JSON.stringify(res)).setMimeType(ContentService.MimeType.JSON);
}

function atender_(req) {
  const fn = String(req.fn || ''), args = req.args || [];
  // rotas abertas (antes do login)
  if (fn === 'status') return { members: Object.keys(lerPins_()), version: 2 };
  if (fn === 'login') return login_(args[0], args[1]);
  if (fn === 'createPin') return criarPin_(args[0], args[1]);
  // daqui pra baixo precisa estar logado
  const pins = lerPins_();
  if (!MEMBROS[req.me] || !pins[req.me] || pins[req.me] !== req.tok) throw new Error('SESSAO');
  ATOR_ = req.me;
  switch (fn) {
    case 'getAll': return getAll_();
    case 'set': return api_set(args[0], args[1], args[2]);
    case 'update': return api_update(args[0], args[1], args[2]);
    case 'setIfMissing': return api_setIfMissing(args[0], args[1], args[2]);
    case 'delete': return api_delete(args[0], args[1]);
    case 'resetPin': return resetPin_(args[0]);
    case 'testPush': return enviarPush_([req.me], 'Notificações ligadas ✓', 'É assim que os avisos da Nexus vão chegar.', '#hoje', true);
  }
  throw new Error('Função desconhecida: ' + fn);
}

function getAll_() {
  garantirEstrutura_();
  return {
    tasks: lerTudo_('tasks'), clients: lerTudo_('clients'), geral: lerTudo_('geral'),
    money: lerTudo_('money'), goals: lerTudo_('goals'), members: Object.keys(lerPins_()),
  };
}

/* ---------- login ---------- */
function login_(id, hash) {
  if (!MEMBROS[id]) throw new Error('Pessoa desconhecida');
  const cache = CacheService.getScriptCache(), k = 'tent_' + id;
  const n = Number(cache.get(k) || 0);
  if (n >= 8) throw new Error('Muitas tentativas. Espere 15 minutos.');
  const pins = lerPins_();
  if (pins[id] && pins[id] === hash) { cache.remove(k); return true; }
  cache.put(k, String(n + 1), 900);
  return false;
}
function criarPin_(id, hash) {
  if (!MEMBROS[id]) throw new Error('Pessoa desconhecida');
  if (!/^[0-9a-f]{64}$/.test(String(hash))) throw new Error('PIN inválido');
  return comTrava_(() => {
    const pins = lerPins_();
    if (pins[id]) return false; // já tem PIN: tem que entrar com ele
    pins[id] = hash;
    gravarPins_(pins);
    return true;
  });
}
function resetPin_(id) {
  if (ATOR_ !== 'joao') throw new Error('Só o João pode redefinir PIN');
  return comTrava_(() => { const p = lerPins_(); delete p[id]; gravarPins_(p); return true; });
}

/* ---------- gravações (com avisos) ---------- */
function api_set(tabela, id, dados) {
  let antes = null;
  comTrava_(() => {
    antes = lerUm_(tabela, id);
    gravar_(tabela, id, dados || {});
  });
  avisar_(tabela, id, antes, dados || {});
  return true;
}
function api_update(tabela, id, parcial) {
  let antes = null, depois = null;
  const ok = comTrava_(() => {
    antes = lerUm_(tabela, id);
    if (!antes) return false;
    depois = Object.assign({}, antes, parcial || {});
    gravar_(tabela, id, depois);
    return true;
  });
  if (ok) avisar_(tabela, id, antes, depois);
  return ok;
}
function api_setIfMissing(tabela, id, dados) {
  const criou = comTrava_(() => {
    if (linhaDoId_(aba_(tabela), id) > 0) return false;
    gravar_(tabela, id, dados || {});
    return true;
  });
  if (criou) avisar_(tabela, id, null, dados || {});
  return criou;
}
function api_delete(tabela, id) {
  return comTrava_(() => {
    const sh = aba_(tabela), r = linhaDoId_(sh, id);
    if (r > 0) sh.deleteRow(r);
    return true;
  });
}

/* ======================= NOTIFICAÇÕES ======================= */
function nome_(id) { return MEMBROS[id] || 'Alguém'; }
function brl_(v) { const n = Number(String(v || '').replace(',', '.')) || 0; return 'R$ ' + n.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

// Decide quem recebe aviso a partir do que mudou. Nunca avisa quem fez a mudança.
function avisar_(tabela, id, antes, depois) {
  try {
    const eu = ATOR_;
    const para = (ids, t, b, u) => { const l = ids.filter(x => x && x !== eu && MEMBROS[x]); if (l.length) notificar_(l, t, b, u); };
    if (tabela === 'tasks') {
      const titulo = depois.title || (antes && antes.title) || 'Tarefa';
      if (depois.done && !(antes && antes.done)) return; // concluir não avisa
      const donoNovo = depois.owner && (!antes || antes.owner !== depois.owner);
      // tarefa automática de etapa do funil já é avisada pelo aviso do cliente
      if (donoNovo && !(depois.auto && depois.stage && !antes)) para([depois.owner], 'Nova tarefa pra você', titulo + ' · de ' + nome_(eu) + (depois.due ? ' · prazo ' + dataBR_(depois.due) : ''), '#t=' + id);
      if (depois.general && !(antes && antes.general)) para(Object.keys(MEMBROS).filter(x => x !== depois.owner), 'Nova tarefa geral', titulo + ' · de ' + nome_(eu), '#t=' + id);
      const sAntes = (antes && antes.shared) || [], sDepois = depois.shared || [];
      para(sDepois.filter(x => sAntes.indexOf(x) < 0 && x !== depois.owner), 'Tarefa compartilhada com você', titulo + ' · por ' + nome_(eu), '#t=' + id);
      const cA = (antes && antes.comments) || [], cD = depois.comments || [];
      if (antes && cD.length > cA.length) {
        const c = cD[cD.length - 1];
        para([depois.owner].concat(sDepois), nome_(eu) + ' comentou', titulo + ': ' + String(c.text || '').slice(0, 120), '#t=' + id);
      }
    }
    if (tabela === 'clients' && !antes && ETAPA_DONO[depois.stage]) {
      para([ETAPA_DONO[depois.stage]], 'Novo cliente no funil: ' + depois.name, 'Colocado por ' + nome_(eu) + '. A tarefa já está no seu app.', '#funil');
    }
    if (tabela === 'clients' && antes && depois.stage && antes.stage !== depois.stage) {
      const etapa = ETAPA_NOME[depois.stage] || depois.stage;
      if (depois.stage === 'fechado') {
        const v = [];
        if (Number(depois.oneTime)) v.push(brl_(depois.oneTime));
        if (Number(depois.monthly)) v.push(brl_(depois.monthly) + '/mês');
        para(Object.keys(MEMBROS), '🎉 Fechamos ' + depois.name + '!', (v.length ? v.join(' + ') + ' · ' : '') + 'por ' + nome_(eu), '#painel');
      } else if (ETAPA_DONO[depois.stage]) {
        para([ETAPA_DONO[depois.stage]], depois.name + ' chegou em ' + etapa, 'Movido por ' + nome_(eu) + '. A tarefa já está no seu app.', '#funil');
      }
    }
    if (tabela === 'money' && depois.type === 'receita') verificarMeta_();
  } catch (e) { console.warn('aviso falhou', e); }
}

function verificarMeta_() {
  const tz = Session.getScriptTimeZone(), ym = Utilities.formatDate(new Date(), tz, 'yyyy-MM');
  const meta = lerUm_('goals', ym); const alvo = meta ? Number(meta.revenue) : 0;
  if (!alvo) return;
  const props = PropertiesService.getScriptProperties();
  if (props.getProperty('meta_ok_' + ym)) return;
  const recebido = lerTudo_('money').filter(m => m.type === 'receita' && String(m.date).slice(0, 7) === ym)
    .reduce((s, m) => s + (Number(String(m.amount).replace(',', '.')) || 0), 0);
  if (recebido >= alvo) {
    props.setProperty('meta_ok_' + ym, '1');
    ATOR_ = '';
    notificar_(Object.keys(MEMBROS), '🏆 Meta do mês batida!', brl_(recebido) + ' recebidos de ' + brl_(alvo) + '. Parabéns, time!', '#painel');
  }
}

function emSilencio_() {
  const h = Number(Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'H'));
  return h >= SILENCIO_INICIO || h < SILENCIO_FIM;
}

// Manda já, ou guarda até as 7h se for horário de silêncio
function notificar_(ids, titulo, texto, rota) {
  if (emSilencio_()) {
    comTrava_(() => {
      const p = PropertiesService.getScriptProperties();
      const fila = JSON.parse(p.getProperty('fila') || '[]');
      fila.push({ ids: ids, t: titulo, b: texto, u: rota });
      p.setProperty('fila', JSON.stringify(fila.slice(-60)));
    });
    return;
  }
  enviarPush_(ids, titulo, texto, rota);
}

// OneSignal: cada pessoa entra no OneSignal com o id dela (joao, paula…)
function enviarPush_(ids, titulo, texto, rota, devolverErro) {
  const p = PropertiesService.getScriptProperties();
  const app = p.getProperty('ONESIGNAL_APP_ID'), key = p.getProperty('ONESIGNAL_API_KEY');
  if (!app || !key) { if (devolverErro) throw new Error('OneSignal ainda não configurado no Apps Script'); return false; }
  const r = UrlFetchApp.fetch('https://api.onesignal.com/notifications?c=push', {
    method: 'post', contentType: 'application/json', muteHttpExceptions: true,
    headers: { Authorization: 'Key ' + key },
    payload: JSON.stringify({
      app_id: app, target_channel: 'push',
      include_aliases: { external_id: ids },
      headings: { en: titulo, pt: titulo }, contents: { en: texto, pt: texto },
      url: APP_URL + (rota || ''),
    }),
  });
  const code = r.getResponseCode();
  if (code >= 300) { console.warn('OneSignal', code, r.getContentText()); if (devolverErro) throw new Error('OneSignal recusou: ' + r.getContentText().slice(0, 200)); return false; }
  return true;
}

/* ---------- rotina de hora em hora (gatilho criado por "instalar") ---------- */
function rotinaHoraria() {
  const tz = Session.getScriptTimeZone(), agora = new Date();
  const h = Number(Utilities.formatDate(agora, tz, 'H'));
  const dow = Number(Utilities.formatDate(agora, tz, 'u')); // 1=seg … 7=dom
  const hoje = Utilities.formatDate(agora, tz, 'yyyy-MM-dd');
  const props = PropertiesService.getScriptProperties();
  ATOR_ = '';

  // 7h: solta o que ficou guardado durante a noite
  if (h >= SILENCIO_FIM && h < SILENCIO_INICIO) {
    const fila = JSON.parse(props.getProperty('fila') || '[]');
    if (fila.length) {
      props.deleteProperty('fila');
      fila.forEach(n => enviarPush_(n.ids, n.t, n.b, n.u));
    }
  }

  // 8h: resumo do dia de cada um (vencendo hoje + atrasadas)
  if (h === 8 && props.getProperty('resumo_dia') !== hoje) {
    props.setProperty('resumo_dia', hoje);
    const tarefas = lerTudo_('tasks').filter(t => !t.done && t.due);
    Object.keys(MEMBROS).forEach(id => {
      const minhas = tarefas.filter(t => t.owner === id || (t.shared || []).indexOf(id) >= 0);
      const venc = minhas.filter(t => t.due === hoje), atr = minhas.filter(t => t.due < hoje);
      const reuniao = dow <= 6 ? (dow === 3 ? 'Reunião de quarta às 9h: o resumo da semana está no Painel.' : 'Reunião às 9h.') : '';
      if (!venc.length && !atr.length) {
        if (reuniao) enviarPush_([id], 'Bom dia, ' + MEMBROS[id] + '!', 'Nada vencendo hoje. ' + reuniao, '#hoje');
        return;
      }
      const partes = [];
      if (venc.length) partes.push(venc.length + ' vence' + (venc.length > 1 ? 'm' : '') + ' hoje');
      if (atr.length) partes.push(atr.length + ' atrasada' + (atr.length > 1 ? 's' : ''));
      const ex = (atr[0] || venc[0]).title;
      enviarPush_([id], 'Bom dia, ' + MEMBROS[id] + ': ' + partes.join(' e '), ex + (minhas.length > 1 ? ' e mais…' : '') + (reuniao ? ' · ' + reuniao : ''), '#hoje');
    });
  }

  // 15h: lembrete só de quem ainda tem tarefa vencendo hoje
  if (h === 15 && props.getProperty('lembrete_tarde') !== hoje) {
    props.setProperty('lembrete_tarde', hoje);
    const tarefas = lerTudo_('tasks').filter(t => !t.done && t.due === hoje);
    Object.keys(MEMBROS).forEach(id => {
      const l = tarefas.filter(t => t.owner === id);
      if (l.length) enviarPush_([id], 'Ainda vence hoje: ' + l.length + ' tarefa' + (l.length > 1 ? 's' : ''), l[0].title, '#hoje');
    });
  }
}

/* ======================= INSTALAÇÃO (rodar uma vez) ======================= */
function instalar() {
  garantirEstrutura_(true);
  // gatilho de hora em hora
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'rotinaHoraria').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('rotinaHoraria').timeBased().everyHours(1).create();
  // Enzo saiu: tarefas abertas dele vão pro Bruno e o PIN dele é apagado
  comTrava_(() => {
    const sh = aba_('tasks'), t = TABELAS.tasks, n = sh.getLastRow();
    if (n >= 2) {
      const iOwner = t.colunas.findIndex(c => c[0] === 'owner'), iDone = t.colunas.findIndex(c => c[0] === 'done');
      const vals = sh.getRange(2, 1, n - 1, t.colunas.length).getValues();
      vals.forEach((r, i) => {
        if (String(r[iOwner]).trim().toLowerCase() === 'enzo' && !daCelula_('done', r[iDone])) sh.getRange(i + 2, iOwner + 1).setValue('bruno');
      });
    }
    const pins = lerPins_(); if (pins.enzo) { delete pins.enzo; gravarPins_(pins); }
  });
  // meta de dezembro/2026
  if (!lerUm_('goals', '2026-12')) gravar_('goals', '2026-12', { revenue: '4000', notes: 'Meta definida pelo João em 01/12/2026' });
  console.log('Pronto. Agora confira em Configurações do projeto > Propriedades do script: ONESIGNAL_APP_ID e ONESIGNAL_API_KEY.');
}

// cria abas novas e completa cabeçalhos que faltam (sem renomear nada)
function garantirEstrutura_(forcar) {
  const p = PropertiesService.getScriptProperties();
  if (!forcar && p.getProperty('estrutura') === '2') return;
  Object.keys(TABELAS).forEach(k => {
    const t = TABELAS[k], sh = aba_(k), atual = sh.getRange(1, 1, 1, Math.max(sh.getLastColumn(), 1)).getValues()[0];
    t.colunas.forEach((c, i) => { if (!String(atual[i] || '').trim()) sh.getRange(1, i + 1).setValue(c[1]).setFontWeight('bold'); });
  });
  p.setProperty('estrutura', '2');
}

/* ======================= PLANILHA ======================= */
function aba_(tabela) {
  const t = TABELAS[tabela];
  if (!t) throw new Error('Tabela desconhecida: ' + tabela);
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(t.aba);
  if (!sh) {
    sh = ss.insertSheet(t.aba);
    sh.getRange(1, 1, 1, t.colunas.length).setValues([t.colunas.map(c => c[1])]).setFontWeight('bold');
    sh.setFrozenRows(1);
    sh.getRange('A:Z').setNumberFormat('@');
  }
  return sh;
}
function paraCelula_(campo, v) {
  if (v === undefined || v === null) return '';
  if (LISTAS.indexOf(campo) >= 0) return (v || []).join(', ');
  if (JSONS.indexOf(campo) >= 0) return (v && v.length) ? JSON.stringify(v) : '';
  if (BOOLS.indexOf(campo) >= 0) return v ? 'SIM' : 'NÃO';
  return String(v);
}
function daCelula_(campo, v) {
  if (v instanceof Date) {
    const dia = DATAS.indexOf(campo) >= 0;
    const fmt = dia ? 'yyyy-MM-dd' : "yyyy-MM-dd'T'HH:mm:ss'Z'";
    return Utilities.formatDate(v, dia ? Session.getScriptTimeZone() : 'UTC', fmt);
  }
  const s = (v === null || v === undefined) ? '' : String(v).trim();
  if (LISTAS.indexOf(campo) >= 0) return s ? s.split(',').map(x => x.trim().toLowerCase()).filter(String) : [];
  if (JSONS.indexOf(campo) >= 0) { try { return s ? JSON.parse(s) : []; } catch (e) { return []; } }
  if (BOOLS.indexOf(campo) >= 0) return ['SIM', 'TRUE', 'VERDADEIRO', 'X', '1'].indexOf(s.toUpperCase()) >= 0;
  if (DONOS.indexOf(campo) >= 0) return s.toLowerCase();
  return s;
}
function lerTudo_(tabela) {
  const t = TABELAS[tabela], sh = aba_(tabela);
  const n = sh.getLastRow();
  if (n < 2) return [];
  const vals = sh.getRange(2, 1, n - 1, t.colunas.length).getValues();
  return vals.filter(r => String(r[0]).trim()).map(r => {
    const o = {};
    t.colunas.forEach((c, i) => { o[c[0]] = daCelula_(c[0], r[i]); });
    if (o.id instanceof Date || tabela === 'goals') o.id = String(r[0] instanceof Date ? Utilities.formatDate(r[0], Session.getScriptTimeZone(), 'yyyy-MM') : r[0]).trim();
    return o;
  });
}
function lerUm_(tabela, id) { return lerTudo_(tabela).filter(o => o.id === id)[0] || null; }
function linhaDoId_(sh, id) {
  const n = sh.getLastRow();
  if (n < 2) return -1;
  const ids = sh.getRange(2, 1, n - 1, 1).getDisplayValues();
  for (let i = 0; i < ids.length; i++) if (String(ids[i][0]).trim() === id) return i + 2;
  return -1;
}
function gravar_(tabela, id, dados) {
  const t = TABELAS[tabela], sh = aba_(tabela);
  const linha = t.colunas.map(c => c[0] === 'id' ? id : paraCelula_(c[0], dados[c[0]]));
  let r = linhaDoId_(sh, id);
  if (r < 0) r = sh.getLastRow() + 1;
  sh.getRange(r, 1, 1, linha.length).setNumberFormat('@').setValues([linha]);
}
function comTrava_(fn) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try { return fn(); } finally { lock.releaseLock(); }
}
function dataBR_(s) { const m = String(s).match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? m[3] + '/' + m[2] : s; }

/* ---------- PINs (aba Config) ---------- */
function abaConfig_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName('Config');
  if (!sh) {
    sh = ss.insertSheet('Config');
    sh.getRange(1, 1, 1, 2).setValues([['Chave', 'Valor']]).setFontWeight('bold');
  }
  return sh;
}
function lerPins_() {
  const sh = abaConfig_(), n = sh.getLastRow(), pins = {};
  if (n < 2) return pins;
  sh.getRange(2, 1, n - 1, 2).getValues().forEach(r => {
    const k = String(r[0]).trim();
    if (k.indexOf('pin_') === 0 && String(r[1]).trim() && MEMBROS[k.slice(4)]) pins[k.slice(4)] = String(r[1]).trim();
  });
  return pins;
}
function gravarPins_(pins) {
  const sh = abaConfig_(), n = sh.getLastRow();
  const outras = n >= 2 ? sh.getRange(2, 1, n - 1, 2).getValues().filter(r => String(r[0]).indexOf('pin_') !== 0 && String(r[0]).trim()) : [];
  const linhas = outras.concat(Object.keys(pins || {}).map(k => ['pin_' + k, pins[k]]));
  if (n >= 2) sh.getRange(2, 1, n - 1, 2).clearContent();
  if (linhas.length) sh.getRange(2, 1, linhas.length, 2).setNumberFormat('@').setValues(linhas);
  return true;
}
