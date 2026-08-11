const $ = (id) => document.getElementById(id);
const state = { module: null, file: null, daeBytes: null, glbBytes: null, lang: 'en' };

const I18N = {
  en: {
    eyebrow:'Local conversion · WebAssembly', lead:'Your FBX is processed locally in the browser. It is never uploaded to a server.',
    guideButton:'User Guide', aboutButton:'About', dropStrong:'Drop an FBX file here', dropSub:'or click to select one', noFile:'No file selected.',
    geoEyebrow:'Georeferencing', geoTitle:'Coordinates and placement', clamp:'Clamp to ground', lat:'WGS84 latitude', lon:'WGS84 longitude', alt:'Altitude (m)', altMode:'Altitude mode', heading:'Heading / Z rotation (°)', tilt:'Tilt / X rotation (°)', roll:'Roll / Y rotation (°)', scale:'Uniform scale',
    geoHint:'Coordinates are embedded in the Google Earth Pro KMZ. For Google Earth Web, a reference KML point is generated to help place the GLB.',
    outputEyebrow:'Output', outputTitle:'Convert and download', engineLoading:'Loading engine…', engineReady:'Engine ready', engineError:'WASM load error', convert:'Convert FBX', selectFile:'Select an FBX file.',
    genericTitle:'Generic model', downloadDae:'Download DAE', downloadKmz:'Download KMZ', kmzHint:'Contains a Google Earth compatible DAE with polygon lists converted to triangles.', downloadGlb:'Download GLB', downloadPointKml:'Download reference KML', downloadWebPack:'Download GLB + KML ZIP', webHint:'Import the reference KML point and the GLB separately, then use the point as the placement reference.',
    notesTitle:'Compatibility notes', notePro:'<strong>Google Earth Pro:</strong> use KMZ. The app normalizes COLLADA polygon lists to triangles for better compatibility.', noteWeb:'<strong>Google Earth Web:</strong> use GLB. The reference KML contains only a placemark at your coordinates; it does not embed the GLB.', noteTextures:'<strong>Textures:</strong> this version focuses on geometry and basic materials. External or embedded FBX textures may need additional handling.',
    guideTitle:'User Guide', aboutTitle:'About', close:'Close',
    guideHtml:`<ol><li>Select or drop an <strong>FBX</strong> file.</li><li>Enter WGS84 latitude/longitude and, if needed, altitude, orientation and scale.</li><li>Click <strong>Convert FBX</strong>. The browser creates both DAE and GLB locally.</li><li>For <strong>Google Earth Pro</strong>, download the KMZ. It contains the georeferenced KML model plus a COLLADA file normalized to triangles.</li><li>For <strong>Google Earth Web</strong>, download the GLB and the reference KML (or the combined ZIP). Import the KML point and GLB separately, then use the point as the geographic placement reference.</li></ol><p>No FBX data is uploaded to a server.</p>`,
    aboutHtml:`Developed by <a href="https://www.linkedin.com/in/diegogonzalezpascual/" target="_blank" rel="noopener noreferrer"><strong>Diego González Pascual</strong></a> with ChatGPT. The application uses Assimp compiled to WebAssembly to perform 3D conversion locally in the browser.`,
    invalidFbx:'Please select an .fbx file.', ready:'Ready to convert.', reading:'Reading FBX…', convertingDae:'Converting FBX to DAE…', convertingGlb:'Converting FBX to GLB…', completed:'Conversion completed. DAE and GLB are ready.', wasmFail:'Assimp WebAssembly could not be loaded. Check the browser console.',
    invalidLat:'Invalid latitude (-90 to 90).', invalidLon:'Invalid longitude (-180 to 180).', invalidScale:'Scale must be greater than 0.', exportError:'Export error: ', conversionError:'Error: '
  },
  es: {
    eyebrow:'Conversión local · WebAssembly', lead:'Tu FBX se procesa localmente en el navegador. No se sube a ningún servidor.',
    guideButton:'Guía de uso', aboutButton:'Acerca de', dropStrong:'Arrastra un archivo FBX aquí', dropSub:'o haz clic para seleccionarlo', noFile:'Ningún archivo seleccionado.',
    geoEyebrow:'Georreferenciación', geoTitle:'Coordenadas y colocación', clamp:'Ajustar al terreno', lat:'Latitud WGS84', lon:'Longitud WGS84', alt:'Altitud (m)', altMode:'Modo de altitud', heading:'Heading / giro Z (°)', tilt:'Tilt / giro X (°)', roll:'Roll / giro Y (°)', scale:'Escala uniforme',
    geoHint:'Las coordenadas se incluyen en el KMZ para Google Earth Pro. Para Google Earth Web se genera un punto KML de referencia para ayudar a colocar el GLB.',
    outputEyebrow:'Salida', outputTitle:'Convertir y descargar', engineLoading:'Cargando motor…', engineReady:'Motor listo', engineError:'Error al cargar WASM', convert:'Convertir FBX', selectFile:'Selecciona un archivo FBX.',
    genericTitle:'Modelo genérico', downloadDae:'Descargar DAE', downloadKmz:'Descargar KMZ', kmzHint:'Incluye un DAE compatible con Google Earth, convirtiendo las listas de polígonos a triángulos.', downloadGlb:'Descargar GLB', downloadPointKml:'Descargar KML de referencia', downloadWebPack:'Descargar ZIP GLB + KML', webHint:'Importa por separado el punto KML y el GLB, y utiliza el punto como referencia de colocación.',
    notesTitle:'Notas de compatibilidad', notePro:'<strong>Google Earth Pro:</strong> usa KMZ. La app normaliza las listas de polígonos COLLADA a triángulos para mejorar la compatibilidad.', noteWeb:'<strong>Google Earth Web:</strong> usa GLB. El KML de referencia contiene únicamente un marcador en tus coordenadas; no incluye el GLB.', noteTextures:'<strong>Texturas:</strong> esta versión está orientada a geometría y materiales básicos. Las texturas externas o embebidas del FBX pueden requerir tratamiento adicional.',
    guideTitle:'Guía de uso', aboutTitle:'Acerca de', close:'Cerrar',
    guideHtml:`<ol><li>Selecciona o arrastra un archivo <strong>FBX</strong>.</li><li>Introduce latitud/longitud WGS84 y, si hace falta, altitud, orientación y escala.</li><li>Pulsa <strong>Convertir FBX</strong>. El navegador crea localmente DAE y GLB.</li><li>Para <strong>Google Earth Pro</strong>, descarga el KMZ. Incluye el modelo KML georreferenciado y un COLLADA normalizado a triángulos.</li><li>Para <strong>Google Earth Web</strong>, descarga el GLB y el KML de referencia (o el ZIP conjunto). Importa el punto KML y el GLB por separado y utiliza el punto como referencia geográfica para colocar el modelo.</li></ol><p>Ningún dato del FBX se sube a un servidor.</p>`,
    aboutHtml:`Desarrollada por <a href="https://www.linkedin.com/in/diegogonzalezpascual/" target="_blank" rel="noopener noreferrer"><strong>Diego González Pascual</strong></a> con ChatGPT. La aplicación utiliza Assimp compilado a WebAssembly para realizar la conversión 3D localmente en el navegador.`,
    invalidFbx:'Selecciona un archivo .fbx.', ready:'Listo para convertir.', reading:'Leyendo FBX…', convertingDae:'Convirtiendo FBX a DAE…', convertingGlb:'Convirtiendo FBX a GLB…', completed:'Conversión completada. DAE y GLB están listos.', wasmFail:'No se pudo cargar Assimp WebAssembly. Revisa la consola del navegador.',
    invalidLat:'Latitud inválida (-90 a 90).', invalidLon:'Longitud inválida (-180 a 180).', invalidScale:'La escala debe ser mayor que 0.', exportError:'Error de exportación: ', conversionError:'Error: '
  }
};

function t(key){ return I18N[state.lang][key] ?? key; }
function applyLanguage(){
  document.documentElement.lang = state.lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{ el.textContent=t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-html]').forEach(el=>{ el.innerHTML=t(el.dataset.i18nHtml); });
  $('langBtn').textContent = state.lang === 'en' ? 'ESPAÑOL' : 'ENGLISH';
  if(state.module){ $('engineStatus').textContent=t('engineReady'); }
  if(!state.file){ $('fileMeta').textContent=t('noFile'); }
}

function humanSize(bytes){ const units=['B','KB','MB','GB']; let n=bytes,i=0; while(n>=1024&&i<units.length-1){n/=1024;i++;} return `${n.toFixed(i?1:0)} ${units[i]}`; }
function stem(name){ return name.replace(/\.[^.]+$/, '') || 'model'; }
function xmlEscape(v){ return String(v).replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[c])); }
function val(id){ return Number($(id).value); }

function geo(){
  const latitude=val('latitude'), longitude=val('longitude'), altitude=val('altitude');
  const heading=val('heading'), tilt=val('tilt'), roll=val('roll'), scale=val('scale');
  let altitudeMode=$('altitudeMode').value;
  if($('clampToGround').checked) altitudeMode='clampToGround';
  if(!Number.isFinite(latitude)||latitude<-90||latitude>90) throw new Error(t('invalidLat'));
  if(!Number.isFinite(longitude)||longitude<-180||longitude>180) throw new Error(t('invalidLon'));
  if(!Number.isFinite(scale)||scale<=0) throw new Error(t('invalidScale'));
  return {latitude,longitude,altitude:Number.isFinite(altitude)?altitude:0,heading:Number.isFinite(heading)?heading:0,tilt:Number.isFinite(tilt)?tilt:0,roll:Number.isFinite(roll)?roll:0,scale,altitudeMode};
}

function makeModelKml(modelHref){
  const g=geo(), modelName=xmlEscape(stem(state.file?.name || 'model'));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2">\n  <Document>\n    <name>${modelName}</name>\n    <Placemark>\n      <name>${modelName}</name>\n      <Model>\n        <altitudeMode>${g.altitudeMode}</altitudeMode>\n        <Location><longitude>${g.longitude}</longitude><latitude>${g.latitude}</latitude><altitude>${g.altitude}</altitude></Location>\n        <Orientation><heading>${g.heading}</heading><tilt>${g.tilt}</tilt><roll>${g.roll}</roll></Orientation>\n        <Scale><x>${g.scale}</x><y>${g.scale}</y><z>${g.scale}</z></Scale>\n        <Link><href>${xmlEscape(modelHref)}</href></Link>\n      </Model>\n    </Placemark>\n  </Document>\n</kml>`;
}

function makePointKml(){
  const g=geo(), modelName=xmlEscape(stem(state.file?.name || 'model'));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2">\n  <Document>\n    <name>${modelName} - GLB reference</name>\n    <Placemark>\n      <name>${modelName} - GLB placement reference</name>\n      <description>Reference point for placing ${modelName}.glb in Google Earth Web. Heading=${g.heading}, Tilt=${g.tilt}, Roll=${g.roll}, Scale=${g.scale}</description>\n      <Point><altitudeMode>${g.altitudeMode}</altitudeMode><coordinates>${g.longitude},${g.latitude},${g.altitude}</coordinates></Point>\n    </Placemark>\n  </Document>\n</kml>`;
}

function normalizeColladaForGoogleEarth(bytes){
  const text=new TextDecoder('utf-8').decode(bytes);
  const doc=new DOMParser().parseFromString(text,'application/xml');
  if(doc.querySelector('parsererror')) throw new Error('COLLADA XML parse error.');
  const polylists=[...doc.getElementsByTagNameNS('*','polylist')];
  for(const poly of polylists){
    const inputs=[...poly.getElementsByTagNameNS('*','input')];
    const stride=Math.max(0,...inputs.map(i=>Number(i.getAttribute('offset')||0)))+1;
    const vcountEl=poly.getElementsByTagNameNS('*','vcount')[0];
    const pEl=poly.getElementsByTagNameNS('*','p')[0];
    if(!vcountEl||!pEl||!stride) continue;
    const counts=vcountEl.textContent.trim().split(/\s+/).filter(Boolean).map(Number);
    const src=pEl.textContent.trim().split(/\s+/).filter(Boolean);
    let cursor=0, triCount=0; const out=[];
    for(const count of counts){
      const tuples=[];
      for(let v=0;v<count;v++){ tuples.push(src.slice(cursor,cursor+stride)); cursor+=stride; }
      if(count<3) continue;
      for(let k=1;k<count-1;k++){ out.push(...tuples[0],...tuples[k],...tuples[k+1]); triCount++; }
    }
    const triangles=doc.createElementNS(poly.namespaceURI,'triangles');
    for(const attr of [...poly.attributes]) if(attr.name!=='count') triangles.setAttribute(attr.name,attr.value);
    triangles.setAttribute('count',String(triCount));
    for(const input of inputs) triangles.appendChild(input.cloneNode(true));
    const newP=doc.createElementNS(poly.namespaceURI,'p'); newP.textContent=out.join(' '); triangles.appendChild(newP);
    poly.parentNode.replaceChild(triangles,poly);
  }
  const xml='<?xml version="1.0" encoding="utf-8"?>\n'+new XMLSerializer().serializeToString(doc);
  return new TextEncoder().encode(xml);
}

function crc32(bytes){ let crc=0xffffffff; for(let i=0;i<bytes.length;i++){crc^=bytes[i];for(let j=0;j<8;j++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);} return (crc^0xffffffff)>>>0; }
function u16(v){const b=new Uint8Array(2);new DataView(b.buffer).setUint16(0,v,true);return b;} function u32(v){const b=new Uint8Array(4);new DataView(b.buffer).setUint32(0,v>>>0,true);return b;}
function concatBytes(parts){const len=parts.reduce((n,p)=>n+p.length,0),out=new Uint8Array(len);let o=0;for(const p of parts){out.set(p,o);o+=p.length;}return out;}
function makeStoredZip(entries){
  const enc=new TextEncoder(),locals=[],centrals=[];let offset=0;
  for(const entry of entries){const name=enc.encode(entry.name),data=entry.data instanceof Uint8Array?entry.data:enc.encode(entry.data),crc=crc32(data);const local=concatBytes([u32(0x04034b50),u16(20),u16(0x0800),u16(0),u16(0),u16(0),u32(crc),u32(data.length),u32(data.length),u16(name.length),u16(0),name,data]);locals.push(local);const central=concatBytes([u32(0x02014b50),u16(20),u16(20),u16(0x0800),u16(0),u16(0),u16(0),u32(crc),u32(data.length),u32(data.length),u16(name.length),u16(0),u16(0),u16(0),u16(0),u32(0),u32(offset),name]);centrals.push(central);offset+=local.length;}
  const centralBytes=concatBytes(centrals),localBytes=concatBytes(locals),end=concatBytes([u32(0x06054b50),u16(0),u16(0),u16(entries.length),u16(entries.length),u32(centralBytes.length),u32(localBytes.length),u16(0)]);return concatBytes([localBytes,centralBytes,end]);
}
function downloadBlob(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);}

async function initEngine(){
  try{ state.module=await AssimpModule({locateFile:p=>p.endsWith('.wasm')?'assimp.wasm':p}); $('engineStatus').textContent=t('engineReady');$('engineStatus').classList.add('ok');$('convertBtn').disabled=!state.file; }
  catch(err){console.error(err);$('engineStatus').textContent=t('engineError');$('engineStatus').classList.add('error');$('status').textContent=t('wasmFail');}
}
function selectFile(file){
  if(!file)return;if(!file.name.toLowerCase().endsWith('.fbx')){$('status').textContent=t('invalidFbx');return;}
  state.file=file;state.daeBytes=null;state.glbBytes=null;$('fileMeta').textContent=`${file.name} · ${humanSize(file.size)}`;$('status').textContent=t('ready');$('downloads').hidden=true;$('convertBtn').disabled=!state.module;
}
function assimpError(M,rc){const ptr=M.ccall('assimp_last_error','number',[],[]);return ptr?M.UTF8ToString(ptr):`Assimp returned code ${rc}`;}
async function convert(){
  if(!state.file||!state.module)return;const M=state.module,FS=M.FS,input='/input.fbx',dae='/output.dae',glb='/output.glb';$('convertBtn').disabled=true;$('progress').hidden=false;$('progressBar').style.width='12%';$('status').textContent=t('reading');
  try{
    const bytes=new Uint8Array(await state.file.arrayBuffer());for(const p of [input,dae,glb])try{FS.unlink(p)}catch{}FS.writeFile(input,bytes);
    $('progressBar').style.width='30%';$('status').textContent=t('convertingDae');await new Promise(r=>setTimeout(r,20));let rc=M.ccall('convert_fbx_to_dae','number',['string','string'],[input,dae]);if(rc!==0)throw new Error(assimpError(M,rc));state.daeBytes=new Uint8Array(FS.readFile(dae,{encoding:'binary'}));
    $('progressBar').style.width='65%';$('status').textContent=t('convertingGlb');await new Promise(r=>setTimeout(r,20));rc=M.ccall('convert_fbx_to_glb','number',['string','string'],[input,glb]);if(rc!==0)throw new Error(assimpError(M,rc));state.glbBytes=new Uint8Array(FS.readFile(glb,{encoding:'binary'}));
    $('progressBar').style.width='100%';$('status').textContent=t('completed');$('downloads').hidden=false;
  }catch(err){console.error(err);$('status').textContent=t('conversionError')+err.message;state.daeBytes=null;state.glbBytes=null;}
  finally{$('convertBtn').disabled=false;setTimeout(()=>{$('progress').hidden=true;$('progressBar').style.width='0'},700);}
}
async function exportKind(kind){
  try{
    const base=stem(state.file.name);
    if(kind==='dae'){if(!state.daeBytes)return;return downloadBlob(new Blob([state.daeBytes],{type:'model/vnd.collada+xml'}),`${base}.dae`);}
    if(kind==='glb'){if(!state.glbBytes)return;return downloadBlob(new Blob([state.glbBytes],{type:'model/gltf-binary'}),`${base}.glb`);}
    if(kind==='pointkml'){const kml=makePointKml();return downloadBlob(new Blob([kml],{type:'application/vnd.google-earth.kml+xml'}),`${base}-GLB-reference.kml`);}
    if(kind==='webzip'){if(!state.glbBytes)return;const zip=makeStoredZip([{name:`${base}.glb`,data:state.glbBytes},{name:`${base}-GLB-reference.kml`,data:makePointKml()}]);return downloadBlob(new Blob([zip],{type:'application/zip'}),`${base}-Google-Earth-Web.zip`);}
    if(kind==='kmz'){if(!state.daeBytes)return;const geDae=normalizeColladaForGoogleEarth(state.daeBytes);const zip=makeStoredZip([{name:'doc.kml',data:makeModelKml('models/model.dae')},{name:'models/model.dae',data:geDae}]);return downloadBlob(new Blob([zip],{type:'application/vnd.google-earth.kmz'}),`${base}.kmz`);}
  }catch(err){console.error(err);$('status').textContent=t('exportError')+err.message;}
}

$('fbxFile').addEventListener('change',e=>selectFile(e.target.files[0]));const dz=$('dropzone');['dragenter','dragover'].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.add('drag')}));['dragleave','drop'].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.remove('drag')}));dz.addEventListener('drop',e=>selectFile(e.dataTransfer.files[0]));
$('convertBtn').addEventListener('click',convert);$('downloads').addEventListener('click',e=>{const kind=e.target.dataset.export;if(kind)exportKind(kind)});$('clampToGround').addEventListener('change',e=>{if(e.target.checked){$('altitudeMode').value='clampToGround';$('altitudeMode').disabled=true;$('altitude').disabled=true}else{$('altitudeMode').disabled=false;$('altitude').disabled=false}});
$('langBtn').addEventListener('click',()=>{state.lang=state.lang==='en'?'es':'en';applyLanguage();});$('guideBtn').addEventListener('click',()=>$('guideDialog').showModal());$('aboutBtn').addEventListener('click',()=>$('aboutDialog').showModal());
applyLanguage();initEngine();
