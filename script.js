const formFields = document.getElementById('formFields');
const reportPreview = document.getElementById('reportPreview');
const printBtn = document.getElementById('printBtn');

const data = {
  company: '', cnpj: '',
  responsible: 'ROBERTO PAULO DOS REIS MACHADO',
  crea: '2009118535', cbmerj: '02-400', artNumber: '',
  owner: '', ownerCnpj: '', address: '',
  classification: '', floors: '', area: '',
  process: 'E27/16670/11210/2021', laudoExigencias: '',
  lePrint: null,
  extintoresFotos: null,
  hrFotos: null,
  huAddress: 'Rua Ewbank da Câmara, 113 - Madureira, Rio de Janeiro - RJ, 21310-150',
  huDistance: '86',
  schoolAddress: 'R. Mario Pederneiras, 35 - Humaitá, Rio de Janeiro - RJ, 22261-020',
  huMapFotos: null, huLocalFotos: null,
  hidrantesFotos: null,
  cmiFotos: null,
  pumpQty: '', pumpManufacturer: 'WEG', pumpSerial: '',
  pumpModel: 'W22 112M', pumpFlow: '200 L/MIN',
  pumpPressure: '39,09 MCA', pumpRpm: '3525 RPM',
  pumpRotor: '1 1/2', pumpPower: '5cv',
  pumpFotos: null, pumpCurve: null,
  alarmeFotos: null,
  sprinklersFotos: null,
  sinalizacaoFotos: null,
  iluminacaoSpecs: '', iluminacaoFotos: null,
  escadasFotos: null,
  riscosFotos: null,
  visaoGeralFotos: null,
  conclusionLe: '',
  conclusionDateDay: '', conclusionDateMonth: '', conclusionDateYear: '',
};

// ---------- Form ----------
function renderForm() {
  const F = (label, id, type, ph) => {
    const val = data[id] || '';
    if (type === 'textarea') {
      return `<label>${label}</label><textarea id="${id}" placeholder="${ph || ''}">${escAttr(val)}</textarea>`;
    }
    return `<label>${label}</label><input type="${type || 'text'}" id="${id}" value="${escAttr(val)}" placeholder="${ph || ''}">`;
  };

  const IMG = (id) => {
    const has = data[id];
    return `
      <div class="img-upload" id="upload-${id}" style="${has ? 'display:none' : ''}">
        Clique para adicionar imagem
        <input type="file" accept="image/*" data-id="${id}">
      </div>
      <div class="img-preview" id="prev-${id}" style="${has ? 'display:block' : 'display:none'}">
        <img src="${has || ''}">
        <button class="rm-img" data-id="${id}">Remover imagem</button>
      </div>`;
  };

  formFields.innerHTML = `
    <div class="editor-section">
      <h3 onclick="toggleSec(this)">Identificação</h3>
      <div class="sec-body">
        ${F('Razão Social', 'company', 'text', 'Ex: SISTEMA PH DE ENSINO LTDA')}
        ${F('CNPJ', 'cnpj', 'text', 'Ex: 40.345.365/0001-72')}
        ${F('Responsável Técnico', 'responsible', 'text')}
        <div class="field-row">
          <div>${F('CREA-RJ', 'crea', 'text')}</div>
          <div>${F('Registro CBMERJ', 'cbmerj', 'text')}</div>
        </div>
        ${F('ART de Manutenção CREA-RJ Nº', 'artNumber', 'text')}
      </div>
    </div>

    <div class="editor-section">
      <h3 onclick="toggleSec(this)">Características da Edificação</h3>
      <div class="sec-body">
        ${F('Proprietário', 'owner', 'text', 'Razão Social')}
        ${F('CNPJ do Proprietário', 'ownerCnpj', 'text')}
        ${F('Localização', 'address', 'text', 'Endereço completo')}
        ${F('Classificação COSCIP', 'classification', 'text', 'Ex: E-1 - Escolar em geral')}
        <div class="field-row">
          <div>${F('Nº Pavimentos', 'floors', 'text')}</div>
          <div>${F('Área Total (m²)', 'area', 'text')}</div>
        </div>
        ${F('Processo', 'process', 'text')}
        ${F('Laudo de Exigências nº', 'laudoExigencias', 'text', 'Ex: LE-05880/22')}
      </div>
    </div>

    <div class="editor-section">
      <h3 onclick="toggleSec(this)">Bombas (Especificações)</h3>
      <div class="sec-body">
        ${F('Quantidade de bombas', 'pumpQty', 'text', 'Ex: 2 (duas)')}
        <div class="field-row">
          <div>${F('Fabricante', 'pumpManufacturer', 'text')}</div>
          <div>${F('Nº de Série', 'pumpSerial', 'text')}</div>
        </div>
        ${F('Modelo', 'pumpModel', 'text')}
        <div class="field-row">
          <div>${F('Vazão Nominal', 'pumpFlow', 'text')}</div>
          <div>${F('Pressão Nominal', 'pumpPressure', 'text')}</div>
        </div>
        <div class="field-row">
          <div>${F('RPM', 'pumpRpm', 'text')}</div>
          <div>${F('Diâmetro do Rotor', 'pumpRotor', 'text')}</div>
        </div>
        ${F('Potência (CV)', 'pumpPower', 'text')}
      </div>
    </div>

    <div class="editor-section">
      <h3 onclick="toggleSec(this)">Fotos - LE / Extintores / HR</h3>
      <div class="sec-body">
        <label>Print do Laudo de Exigências</label>${IMG('lePrint')}
        <label>Fotos dos Extintores</label>${IMG('extintoresFotos')}
        <label>Fotos do Hidrante de Recalque</label>${IMG('hrFotos')}
        <label>Hidrante Urbano - Endereço</label>
        <textarea id="huAddress" placeholder="Endereço do HU">${escAttr(data.huAddress)}</textarea>
        <div class="field-row">
          <div>${F('Distância (m)', 'huDistance', 'text')}</div>
        </div>
        <label>Endereço da Edificação</label>
        <textarea id="schoolAddress">${escAttr(data.schoolAddress)}</textarea>
        <label>Fotos do HU + Google Maps</label>${IMG('huMapFotos')}
        <label>Fotos do HU (local)</label>${IMG('huLocalFotos')}
      </div>
    </div>

    <div class="editor-section">
      <h3 onclick="toggleSec(this)">Fotos - Hidrantes / CMI</h3>
      <div class="sec-body">
        <label>Fotos dos Hidrantes (caixas)</label>${IMG('hidrantesFotos')}
        <label>Fotos da CMI</label>${IMG('cmiFotos')}
        <label>Fotos do Sistema de Pressurização</label>${IMG('pumpFotos')}
        <label>Curva de Desempenho da Bomba</label>${IMG('pumpCurve')}
      </div>
    </div>

    <div class="editor-section">
      <h3 onclick="toggleSec(this)">Fotos - Alarme / Sprinklers / Sinalização</h3>
      <div class="sec-body">
        <label>Fotos do Alarme de Incêndio</label>${IMG('alarmeFotos')}
        <label>Fotos do Sistema de Sprinklers</label>${IMG('sprinklersFotos')}
        <label>Fotos da Sinalização de Segurança</label>${IMG('sinalizacaoFotos')}
      </div>
    </div>

    <div class="editor-section">
      <h3 onclick="toggleSec(this)">Fotos - Iluminação / Escadas / Riscos / Geral</h3>
      <div class="sec-body">
        <label>Especificação Técnica (Ilum. Emergência)</label>
        <textarea id="iluminacaoSpecs" placeholder="Descreva o equipamento...">${escAttr(data.iluminacaoSpecs)}</textarea>
        <label>Fotos da Iluminação de Emergência</label>${IMG('iluminacaoFotos')}
        <label>Fotos das Escadas e Saídas</label>${IMG('escadasFotos')}
        <label>Fotos - Riscos Específicos</label>${IMG('riscosFotos')}
        <label>Fotos - Visão Geral (fachada, acesso)</label>${IMG('visaoGeralFotos')}
      </div>
    </div>

    <div class="editor-section">
      <h3 onclick="toggleSec(this)">Conclusão e Assinatura</h3>
      <div class="sec-body">
        ${F('LE nº (no texto da conclusão)', 'conclusionLe', 'text', 'Ex: LE-05880/22')}
        <label>Data</label>
        <div class="field-row">
          <input type="text" id="conclusionDateDay" placeholder="Dia" value="${escAttr(data.conclusionDateDay)}">
          <input type="text" id="conclusionDateMonth" placeholder="Mês" value="${escAttr(data.conclusionDateMonth)}">
          <input type="text" id="conclusionDateYear" placeholder="Ano" value="${escAttr(data.conclusionDateYear)}">
        </div>
      </div>
    </div>
  `;

  bindInputs();
  bindImages();
}

function toggleSec(el) {
  el.parentElement.classList.toggle('collapsed');
}

function bindInputs() {
  document.querySelectorAll('#formFields input, #formFields textarea').forEach(el => {
    if (el.type === 'file') return;
    el.addEventListener('input', () => {
      data[el.id] = el.value;
      renderPreview();
    });
  });
}

function bindImages() {
  document.querySelectorAll('.img-upload input[type="file"]').forEach(el => {
    el.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const id = el.dataset.id;
      const reader = new FileReader();
      reader.onload = (ev) => {
        data[id] = ev.target.result;
        document.getElementById(`upload-${id}`).style.display = 'none';
        const prev = document.getElementById(`prev-${id}`);
        prev.querySelector('img').src = ev.target.result;
        prev.style.display = 'block';
        renderPreview();
      };
      reader.readAsDataURL(file);
    });
  });

  document.querySelectorAll('.rm-img').forEach(el => {
    el.addEventListener('click', () => {
      const id = el.dataset.id;
      data[id] = null;
      document.getElementById(`prev-${id}`).style.display = 'none';
      document.getElementById(`upload-${id}`).style.display = 'block';
      renderPreview();
    });
  });
}

// ---------- Preview ----------
function renderPreview() {
  const d = data;

  function imgHTML(id, caption) {
    if (!d[id]) return '';
    return `<div class="report-img"><img src="${d[id]}"><figcaption>${caption || ''}</figcaption></div>`;
  }

  function photoPlaceholder(text) {
    return `<div class="photo-placeholder">${escHtml(text)}</div>`;
  }

  const dateStr = [d.conclusionDateDay, d.conclusionDateMonth, d.conclusionDateYear].filter(Boolean).join(' de ');

  reportPreview.innerHTML = `
    <h1>LAUDO TÉCNICO<br>CIRCUNSTANCIADO</h1>
    <div class="header-company">${escHtml(d.company) || 'RAZÃO SOCIAL'}</div>
    <div class="header-cnpj">${d.cnpj ? 'CNPJ: ' + escHtml(d.cnpj) : ''}</div>
    <div class="header-meta">
      ${d.responsible ? `<p><strong>RESPONSÁVEL TÉCNICO:</strong> ${escHtml(d.responsible)}</p>` : ''}
      ${d.crea ? `<p><strong>CREA-RJ:</strong> ${escHtml(d.crea)}</p>` : ''}
      ${d.cbmerj ? `<p><strong>REGISTRO CBMERJ:</strong> ${escHtml(d.cbmerj)}</p>` : ''}
      ${d.artNumber ? `<p><strong>ART DE MANUTENÇÃO CREA-RJ:</strong> Nº ${escHtml(d.artNumber)}</p>` : ''}
    </div>

    <div class="sec-title">INTRODUÇÃO</div>
    <p>O Laudo Técnico circunstanciado é a descrição minuciosa do funcionamento e manutenção das estruturas, equipamentos e engenhos, atestando as condições de operacionalidade e de qualidade técnica de montagem e instalação dos mesmos.</p>
    <p>Elaborado conforme a NT 1-01 (Procedimentos administrativos para regularização e fiscalização – Parte 1 Regularização) do Corpo de Bombeiros Militar do Estado do Rio de Janeiro.</p>

    <div class="sec-title">CARACTERÍSTICAS DA EDIFICAÇÃO</div>
    <p><strong>Proprietário:</strong> ${escHtml(d.owner) || '____________________'}</p>
    <p><strong>CNPJ:</strong> ${escHtml(d.ownerCnpj) || '____________________'}</p>
    <p><strong>Localização:</strong> ${escHtml(d.address) || '____________________'}</p>
    <p><strong>Classificação conforme COSCIP (Dec. 897/76):</strong> ${escHtml(d.classification) || '____________________'}</p>
    <p><strong>Número de Pavimentos:</strong> ${escHtml(d.floors) || '____________________'}</p>
    <p><strong>Área Total Construída:</strong> ${escHtml(d.area) || '____________________'}</p>
    <p><strong>Dispositivos preventivos existentes:</strong> conforme projeto aprovado</p>
    <p><strong>Processo:</strong> ${escHtml(d.process) || '____________________'}</p>
    <p><strong>Laudo de exigências nº:</strong> ${escHtml(d.laudoExigencias) || '____________________'}</p>
    <p><strong>Representante técnico do laudo:</strong></p>
    <p>${escHtml(d.responsible) || '____________________'}</p>
    <p>CREA ${escHtml(d.crea) || '____________________'}</p>

    <div class="sec-title">MANUTENÇÃO</div>
    <p>O responsável pela edificação é também responsável pela previsão de manutenção dos equipamentos que deve incluir tudo o que concerne ao controle de prazos, reparos, inspeções visuais, etc.</p>
    <p>As obras de manutenção, modificação e reformas também deverão ser observadas, antes de sua execução, pela ótica da prevenção contra incêndio e pânico especialmente se implicarem no funcionamento dos sistemas de prevenção e combate a incêndio existentes.</p>

    <div class="sec-title">METODOLOGIA</div>
    <p>Os profissionais compareceram ao imóvel do solicitante, para a realização de vistoria e inspeção dos sistemas de segurança contra incêndio e pânico em conformidade com o projeto aprovado pelo CBMERJ. Nesta oportunidade realizaram-se levantamentos visuais meticulosos na edificação, que em conjunto com cópias do projeto aprovado pelo CBMERJ através do Laudo de Exigências foi possível confrontar a situação de legalização junto ao CBMERJ com atual do arranjo arquitetônico e o estado geral dos sistemas contra incêndio e pânico.</p>
    <p>A metodologia precipuamente utilizada para observar o levantamento arquitetônico das áreas comuns assim como de inconformidades dos sistemas contra incêndio e pânico e/ou áreas de riscos específicos é consagrada universalmente como metodologia de inspeção visual em visita técnica para elaboração de relatório técnico.</p>
    <p>O processo clássico consiste em observação cuidadosa tanto da compatibilidade arquitetônica quanto da instalação e operação das medidas de segurança contra incêndio aplicáveis, que tem como resultado a análise técnica do fato ou da condição relativa à utilização, mediante a verificação "in loco" dos sistemas e condições que se enquadram no escopo construtivo, utilizando-se as Norma especificas de segurança contra incêndio e pânico e subsidiariamente as diretrizes de Inspeção Predial do Instituto Brasileiro de Avaliações e Perícias de Engenharia - IBAPE.</p>

    <div class="sec-title">MEDIDAS DE SEGURANÇA CONTRA INCÊNDIO</div>
    ${imgHTML('lePrint', 'Print do Laudo de Exigências') || photoPlaceholder('INSERIR PRINT DO LE (EXEMPLO):')}

    <div class="sec-title">EXTINTORES</div>
    <p>Dada a metodologia adotada foram inspecionadas as unidades de aparelhos extintores com base no projeto aprovado.</p>
    <p>A posição de instalação dos equipamentos está adequada para reduzir a probabilidade de o fogo bloquear seu acesso; encontram-se visível, para que todos os usuários fiquem familiarizados com a sua localização; não estão expostos à danos físicos em potencial e muito menos obstruídos.</p>
    <p>Frisa-se, ainda, que os extintores não estão em contato direto com o piso, encontrando-se fixados em paredes, com a posição da alça de manuseio não excedendo a 1,60 m do piso acabado e a parte inferior guarda distância de pelo menos 10 cm do piso acabado.</p>
    <p>Também foi observado que os extintores de incêndio estão adequados à classe de incêndio predominante dentro da área de risco a ser protegida.</p>
    <p>Prosseguindo, foi identificado, nos aparelhos inspecionados, que em todos há marca e selos de conformidade do INMETRO. Todos se apresentaram dentro do prazo de validade/garantia de funcionamento, conforme notas fiscais de manutenção apresentadas.</p>
    <p>A esse respeito, seguem abaixo fotos do local que atestam e exemplificam as verificações acima indicadas:</p>
    ${imgHTML('extintoresFotos', 'Fotos dos Extintores') || photoPlaceholder('INSERIR FOTOS DO LOCAL (MÍNIMO DE 1 FOTO POR TIPO):')}

    <div class="sec-title">SISTEMA DE HIDRANTES E ALARME DE INCÊNDIO</div>

    <div class="sub-title">HIDRANTE DE RECALQUE:</div>
    <p>Tal como dispõem o projeto aprovado, o hidrante de recalque (HR) encontra-se localizado no passeio público imediatamente a frente da fachada da edificação.</p>
    <p>O HR está localizado de modo que pode ser operado com facilidade, possui registro tipo gaveta e seu orifício externo dispõem de junta storz acoplada a um tampão móvel tipo engate rápido, ficando protegido por uma caixa metálica com tampa de dimensões mínimas de 0,30 m x 0,40 m e profundidade não superiores a 0,40 m, bem como o rebordo do hidrante não fica abaixo de 0,15 m da borda da caixa.</p>
    <p>Ilustrando às constatações, junta-se fotografias do HR:</p>
    ${imgHTML('hrFotos', 'Fotos do Hidrante de Recalque') || photoPlaceholder('INSERIR FOTOS DO LOCAL:')}

    <div class="sub-title">HIDRANTE URBANO</div>
    <p>O hidrante urbano está localizado na ${escHtml(d.huAddress) || '____________________'}. Ele se encontra a aproximadamente ${escHtml(d.huDistance) || 'XX'} metros de distância da edificação, situada na ${escHtml(d.schoolAddress) || '____________________'}.</p>
    ${imgHTML('huMapFotos', 'Imagem Google Maps') || photoPlaceholder('INSERIR FOTOS DO LOCAL E IMAGEM DO GOOGLE INDICANDO A DISTÂNCIA (EXEMPLO):')}
    ${imgHTML('huLocalFotos', 'Fotos do Hidrante Urbano')}

    <div class="sub-title">HIDRANTES (CAIXAS DE INCÊNDIO)</div>
    <p>Superada a questão do HR e Hidrante Urbano passamos agora a análise da tubulação da rede de hidrantes.</p>
    <p>Foi identificado nos trechos aparentes que a distribuição, percurso e diâmetros da tubulação seguem a lógica disposta no projeto, com o indicativo claro de tratar-se de tubo aço carbono adequado às solicitações de pressão, vazão e velocidades típicas dos sistemas contra incêndio.</p>
    <p>Assim como as conexões, os suportes e os acessórios diversos utilizados nas tubulações de incêndio são de material incombustível de modo a garantir suas estanqueidades, estabilidade e proteção contra choques mecânicos.</p>
    <p>No que toca a posição dos abrigos de mangueiras (hidrantes), foi constatado compatibilidade com as indicações em planta, podendo-se afirmar que os hidrantes estão satisfatoriamente cobrindo todas as áreas da edificação a serem protegidas.</p>
    <p>Seguindo na avaliação dos abrigos de mangueiras foi, igualmente, notado que atende ao tamanho mínimo estabelecido em norma então vigente, por ocasião da provação do projeto (Anexo - FL 5 do Decreto 897), que determinava dimensões mínimas de 70 cm de altura, 50 cm de largura.</p>
    <p>Cada abrigo está guarnecido com duas mangueiras de incêndio com 15 metros respeitando o tipo e dimensões requeridos em projeto De outra banda, também se verificou que em cada abrigo de mangueiras há chave de hidrante (chave storz para mangueira), e esguicho conforme projeto aprovado.</p>
    <p>Sob outra perspectiva, anota-se que foi verificado que todos os abrigos de mangueira possuem placa de sinalização de equipamento adequada, cujo significado é "Hidrante de incêndio".</p>
    ${imgHTML('hidrantesFotos', 'Fotos dos Hidrantes') || photoPlaceholder('INSERIR FOTOS DOS HIDRANTES (FECHADOS MOSTRANDO A SINALIZAÇÃO E ABERTOS MOSTRANDO TODOS OS ACESSÓRIOS).')}

    <div class="sub-title">CASA DE MÁQUINA DE INCÊNDIO</div>
    <p>A CMI possui localização e dimensões conforme consta em projeto. É guarnecida externamente por sistema de proteção por extintores. É delineada em material incombustível (alvenaria com pelo menos 0,15 m de espessura) e o seu piso possui características antiderrapantes. O acesso através de porta corta-fogo, a qual possui placa externa com os dizeres "CASA DE BOMBAS".</p>
    ${imgHTML('cmiFotos', 'Fotos da CMI') || photoPlaceholder('INSERIR FOTOS DA CMI (MOSTRANDO O EXTINTOR EXTERNO, SINALIZAÇÃO)')}

    <div class="sub-title">Seleção/aplicação de Bombas</div>
    <p>O sistema de pressurização é composto por ${escHtml(d.pumpQty) || '____________________'}, com as seguintes especificações:</p>
    <p>Conforme Item 5.1.21 da NT 2-04:2019:</p>
    <ul class="spec-list">
      <li>nome do fabricante: ${escHtml(d.pumpManufacturer) || '____________________'}</li>
      <li>número de série: ${escHtml(d.pumpSerial) || '____________________'}</li>
      <li>modelo da bomba: ${escHtml(d.pumpModel) || '____________________'}</li>
      <li>vazão nominal: ${escHtml(d.pumpFlow) || '____________________'}</li>
      <li>pressão nominal: ${escHtml(d.pumpPressure) || '____________________'}</li>
      <li>rotações por minuto de regime: ${escHtml(d.pumpRpm) || '____________________'}</li>
      <li>diâmetro do rotor: ${escHtml(d.pumpRotor) || '____________________'}</li>
      <li>potência, em CV: ${escHtml(d.pumpPower) || '____________________'}</li>
    </ul>
    <p>Realizado o teste de automatização da bomba verificou-se a partida da bomba no modo automático.</p>
    ${imgHTML('pumpFotos', 'Sistema de Pressurização') || photoPlaceholder('INSERIR FOTOS DO SISTEMA DE PRESSURIZAÇÃO (FOTOS DAS BOMBAS, PLACA COM A IDENTIFICAÇÃO DAS BOMBAS, MANÔMETRO, QUADRO ELÉTRICO)')}
    ${imgHTML('pumpCurve', 'Curva de Desempenho da Bomba') || photoPlaceholder('INSERIR CURVA DE DESEMPENHO DA BOMBA (EXEMPLO)')}

    <div class="sub-title">ALARME DE INCÊNDIO</div>
    <p>O sistema de alarme obedece ao projeto aprovado pelo CBMERJ, quanto ao tipo, distribuição e localização.</p>
    <p>A esse respeito, seguem abaixo fotos do local que atestam e exemplificam as verificações acima indicadas:</p>
    ${imgHTML('alarmeFotos', 'Alarme de Incêndio') || photoPlaceholder('INSERIR FOTOS')}

    <div class="sub-title">SISTEMA DE SPRINKLERS</div>
    <p>O sistema de sprinklers obedece ao projeto aprovado pelo CBMERJ, quanto ao tipo, distribuição e localização.</p>
    <p>A esse respeito, seguem abaixo fotos do local que atestam e exemplificam as verificações acima indicadas:</p>
    ${imgHTML('sprinklersFotos', 'Sistema de Sprinklers') || photoPlaceholder('INSERIR FOTOS')}

    <div class="sec-title">SINALIZAÇÃO DE SEGURANÇA</div>
    <p>Em confronto com o projeto e percorrendo todo o empreendimento foi verificado que, a instalação das placas com característica fotoluminescente, que compõem o sistema de sinalização de segurança obedece ao projeto aprovado pelo CBMERJ.</p>
    <p>Registre-se que as placas de sinalização instaladas possuem a marcação e rotulagem conforme a norma brasileira, NBR 13434-3, com os elementos de sinalização identificados, de forma legível, na face exposta, com a identificação do fabricante (nome do fabricante ou marca registrada ou número do CNPJ – Cadastro Nacional da Pessoa Jurídica).</p>
    <p>Nesse sentido, utilizando uma das placas de sinalização da edificação, segue o modelo da representação constante nas placas instaladas:</p>
    <p>No mais, seguem fotografias dos locais e detalhes da instalação das placas na edificação.</p>
    ${imgHTML('sinalizacaoFotos', 'Sinalização de Segurança') || photoPlaceholder('INSERIR FOTOS')}

    <div class="sec-title">ILUMINAÇÃO DE EMERGÊNCIA</div>
    <p>Igualmente ao sistema de sinalização, a iluminação de emergência também é um item que se encontra contemplado no projeto aprovado pelo Corpo de Bombeiros. Novamente, em observância a metodologia e escopo deste trabalho, após confronto do projeto com a inspeção visual foi possível constatar a execução a contento do referido sistema, o qual é composto basicamente por um conjunto de blocos autônomos de iluminação, a saber.</p>
    ${d.iluminacaoSpecs ? `<p><strong>Especificação técnica do equipamento:</strong></p><p>${escHtml(d.iluminacaoSpecs)}</p>` : ''}
    <p>No mais, seguem fotografias dos locais e detalhes da instalação dos blocos de iluminação de emergência na edificação.</p>
    ${imgHTML('iluminacaoFotos', 'Iluminação de Emergência') || photoPlaceholder('INSERIR FOTOS')}

    <div class="sec-title">DAS ESCADAS E SAÍDAS DE EMERGÊNCIA</div>
    <p>As saídas de emergência encontram-se dimensionadas e sinalizadas em conformidade com o projeto aprovado pelo CBMERJ:</p>
    ${imgHTML('escadasFotos', 'Escadas e Saídas de Emergência') || photoPlaceholder('INSERIR FOTOS')}

    <div class="sec-title">RISCOS ESPECÍFICOS E MEDIDAS ADICIONAIS</div>
    ${imgHTML('riscosFotos', 'Riscos Específicos') || photoPlaceholder('INSERIR FOTOS CASO EXISTAM (GERADOR, EXAUSTÃO, GÁS, SPDA, PRESSURIZAÇÃO DE ESCADAS – VENTILADOR, GRELHA, CAPTAÇÃO DE AR)')}

    <div class="sec-title">VISÃO GERAL</div>
    ${imgHTML('visaoGeralFotos', 'Visão Geral') || photoPlaceholder('INSERIR FOTOS (FACHADA, ACESSO)')}

    <div class="sec-title">CONCLUSÃO</div>
    <p>Os dispositivos preventivos fixos e móveis de segurança contra incêndio e pânico e demais instalações abrangidas pelo projeto de segurança contra incêndio e pânico aprovado através do Laudo de Exigências ${escHtml(d.conclusionLe) || 'LE-______________'} encontram-se dimensionados, executados e manutenidos em obediência rigorosa à Legislação de segurança contra incêndio e pânico e à normatização técnica brasileira aplicáveis ao caso específico.</p>

    <div class="signature-block">
      <p>Rio de Janeiro, ${dateStr || '___ de ______________ de 20__.'}</p>
      <br><br>
      <div class="sig-line">RPM ENGENHARIA E SISTEMA CONTRA INCÊNDIO LTDA</div>
    </div>
  `;
}

// ---------- Utils ----------
function escHtml(s) {
  if (!s) return '';
  const d = document.createElement('div');
  d.textContent = s;
  return d.innerHTML;
}

function escAttr(s) {
  if (!s) return '';
  return String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// ---------- Init ----------
printBtn.addEventListener('click', () => window.print());
renderForm();
renderPreview();
