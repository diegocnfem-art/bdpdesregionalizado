// Gera data/respostas_ser_5_14.json a partir da resposta JSON de
// spreadsheets.values.get da aba Respostas_5.14 (intervalo A:EO).
// Mantém só as colunas quantificáveis e a Regional; descarta toda
// identificação dos servidores (horário, e-mail, vínculo, liderança,
// tempo de SER, vínculo anterior) e todas as respostas abertas.
// Uso: node scripts/extrair_respostas.js <valores.json> [saida.json]
const fs = require('fs');
const [, , entrada, saida = 'data/respostas_ser_5_14.json'] = process.argv;
if (!entrada) { console.error('Uso: node scripts/extrair_respostas.js <valores.json> [saida.json]'); process.exit(1); }

const SECS = ['SEAS','SEJUCEL','SEDUC','SESAU','SEDAM','SEPAT','SEDEC','SEAGRI','SEPOG','SEFIN','SETIC','SESDEC','SEJUS'];
const COLUNAS = [
  'Regional',
  'Eixo1_Inclusao_Social','Eixo2_Educacao','Eixo3_Saude','Eixo4_Gestao_Ambiental',
  'Eixo5_Desenvolvimento_Economico','Eixo6_Governanca','Eixo7_Justica_Seguranca','Eixo8_Territorio_Demografia',
  ...[...SECS, 'Territorio'].flatMap(s => ['Freq_','Clareza_','Recept_','Impacto_'].map(p => p + s)),
  'Canais_Comunicacao',
  ...SECS.map(s => 'Presenca_' + s),
  'Descentralizacao','Canais_Demanda',
  'Freq_Canal_Prefeitos','Freq_Canal_Conselhos','Freq_Canal_Audiencias','Freq_Canal_Oficio',
  'Freq_Canal_Liderancas','Freq_Canal_Indicadores','Freq_Canal_Outro',
  'PDES_Importancia','PDES_Monitoramento','Fator_Desigualdade','Posicao_Regional','Pior_Regional',
  'PDES_Aderencia','PDES_Relatorios'
];

const bruto = JSON.parse(fs.readFileSync(entrada, 'utf8'));
const v = Array.isArray(bruto.values) ? bruto.values : bruto;
const cab = v[0];
const idx = COLUNAS.map(c => {
  const i = cab.indexOf(c);
  if (i < 0) throw new Error('Coluna não encontrada na planilha: ' + c);
  return i;
});
const linhas = v.slice(1)
  .filter(r => Array.isArray(r) && r.some(c => c !== '' && c != null))
  .map(r => idx.map(i => {
    const x = r[i];
    if (x === undefined || x === null || String(x).trim() === '') return null;
    const s = String(x).trim();
    return /^\d+$/.test(s) ? Number(s) : s;
  }));

// Envios repetidos: mesmas respostas em todas as colunas, menos horário e e-mail.
const ignorar = new Set([cab.indexOf('Timestamp'), cab.indexOf('Email')]);
const assin = v.slice(1).filter(r => Array.isArray(r) && r.some(c => c !== '' && c != null))
  .map(r => JSON.stringify(cab.map((_, i) => ignorar.has(i) ? '' : (r[i] ?? ''))));
const duplicados = assin.filter((s, i) => assin.indexOf(s) !== i).length;

const saidaObj = {
  fonte: 'Planilha "Respostas questionario SER 5-1x", aba Respostas_5.14',
  extraido_em: new Date().toISOString(),
  envios: linhas.length,
  envios_repetidos: duplicados,
  colunas: COLUNAS,
  linhas
};
fs.writeFileSync(saida, JSON.stringify(saidaObj));
console.log(`${linhas.length} envios, ${duplicados} repetidos, ${COLUNAS.length} colunas -> ${saida}`);
