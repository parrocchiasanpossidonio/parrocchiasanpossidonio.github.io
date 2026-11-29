import test from "node:test";
import assert from "node:assert/strict";
import { adapt } from "../src/data/adapter.mjs";
test("schema vuoto resta vuoto", () => {
  const d = {schema_version:1, messe:[], avvisi:[], volantini:[], contatti:{email:"",telefono:"",instagram:"",facebook:"",whatsapp:""}};
  assert.deepEqual(adapt(d).messe, []);
});
test("rifiuta chiavi sconosciute e tipi errati", () => {
  assert.throws(() => adapt({schema_version:1, messe:"", avvisi:[], volantini:[], contatti:{email:"",telefono:"",instagram:"",facebook:"",whatsapp:""}, extra:1}));
});
test("mappa dati autentici e rifiuta collegamenti pericolosi", () => {
 const base = {schema_version:1,messe:[{giorno:'Domenica',ora:'10:00',luogo:'Chiesa'}],avvisi:[{titolo:'Notizia',testo:'Testo'}],volantini:[{titolo:'Foglio',file:'documenti/foglio.pdf'}],contatti:{email:'a@example.org',telefono:'+39 123456789',instagram:'https://www.instagram.com/profilo/',facebook:'',whatsapp:''}};
 assert.equal(adapt(base).messe[0].ora, '10:00');
 assert.throws(() => adapt({...base, volantini:[{titolo:'X',file:'../segreto'}]}));
 assert.throws(() => adapt({...base, contatti:{...base.contatti,instagram:'javascript:alert(1)'}}));
});

test("allinea file e domini al validatore canonico", () => {
 const d={schema_version:1,messe:[],avvisi:[],volantini:[],contatti:{email:'',telefono:'',instagram:'',facebook:'',whatsapp:''}};
 for(const file of ['documenti/pagina.html','documenti/.private/foglio.pdf','documenti/foglio\u007f.pdf']) {
  assert.throws(()=>adapt({...d,volantini:[{titolo:'Documento sintetico',file}]}),file);
 }
 for(const whatsapp of ['https://wa.me/000','https://chat.whatsapp.com/esempio']) {
  assert.throws(()=>adapt({...d,contatti:{...d.contatti,whatsapp}}),whatsapp);
 }
 assert.throws(()=>adapt({...d,contatti:{...d.contatti,instagram:'https://instagram.com/\nprofilo'}}));
 assert.equal(adapt({...d,volantini:[{titolo:'Documento',file:'documenti/foglio.PDF'}]}).volantini.length,1);
});

test("schema canonico attuale e varianti non sicure", async () => {
 const {readFile} = await import('node:fs/promises');
 const d = JSON.parse(await readFile(new URL('../../contenuti.json', import.meta.url),'utf8'));
 assert.deepEqual(adapt(d), d);
 for (const file of ['/assoluto.pdf','cartella/../file.pdf','cartella\\file.pdf','https://example.org/a.pdf','%2e%2e/x']) assert.throws(() => adapt({...d,volantini:[{titolo:'X',file}]}));
 for (const url of ['http://instagram.com/a','https://instagram.com.evil.test/a','javascript:alert(1)','https://user@instagram.com/a']) assert.throws(() => adapt({...d,contatti:{...d.contatti,instagram:url}}));
 assert.throws(() => adapt({...d,contatti:{...d.contatti,email:42}}));
 assert.throws(() => adapt({...d,messe:[{giorno:'X',ora:'X',luogo:'X',extra:true}]}));
});

test("supporta messe senza luogo, avvisi come immagine ed eventi con data", () => {
 const base = {
  schema_version: 1,
  messe: [{giorno: 'Domenica', ora: '10:30'}, {giorno: 'Santo rosario prima di ogni celebrazione', ora: ''}],
  avvisi: [{titolo: 'Avviso settimanale', file: 'avvisi/settimana.webp', data: '2026-11-29'}],
  volantini: [{titolo: 'Festa patronale', file: 'eventi/festa.jpg', data: '2026-12-08'}],
  contatti: {email: '', telefono: '', instagram: '', facebook: '', whatsapp: ''}
 };
 assert.equal(adapt(base).avvisi[0].file, 'avvisi/settimana.webp');
 assert.equal(adapt(base).volantini[0].data, '2026-12-08');
 assert.throws(() => adapt({...base, avvisi: [{titolo: 'Vuoto'}]}));
 assert.throws(() => adapt({...base, avvisi: [{titolo: 'Cattivo', file: '../segreto.png'}]}));
 assert.throws(() => adapt({...base, volantini: [{titolo: 'Data errata', file: 'eventi/a.png', data: '2026-02-30'}]}));
});
