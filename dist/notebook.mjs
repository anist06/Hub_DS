function add(tag,text,parent,className) {
  const el = document.createElement(tag);
  el.textContent = text;
  if (className) el.className = className;
  parent.append(el);
  return el;
}

function inline(value,parent) {
  for (const token of value.split(/(\*\*[^*]+\*\*|`[^`]+`)/g)) {
    if (token.startsWith('**') && token.endsWith('**')) add('strong',token.slice(2,-2),parent);
    else if (token.startsWith('`') && token.endsWith('`') && token.length > 1) add('code',token.slice(1,-1),parent);
    else parent.append(document.createTextNode(token));
  }
}

export function renderMarkdown(markdown,parent) {
  let list;
  let code;
  let math;
  for (const line of markdown.split('\n')) {
    if (line.startsWith('```')) {
      if (code) code = null;
      else code = add('code','',add('pre','',parent));
      continue;
    }
    if (code) { code.textContent += line + '\n'; continue; }
    if (math) {
      math.element.textContent += '\n' + line;
      if (line.includes(math.end)) math = null;
      continue;
    }
    const display = line.trimStart().match(/^(\$\$|\\\[)/);
    if (display) {
      list = null;
      const end = display[1] === '$$' ? '$$' : '\\]';
      const element = add('div',line,parent,'notebook-math');
      if (!line.trimStart().slice(display[1].length).includes(end)) math = {element,end};
      continue;
    }
    const bullet = line.match(/^\s*([-*]|\d+\.)\s+(.+)$/);
    if (bullet) {
      const type = /\d/.test(bullet[1]) ? 'ol' : 'ul';
      if (list?.localName !== type) list = add(type,'',parent);
      inline(bullet[2],add('li','',list));
      continue;
    }
    list = null;
    const heading = line.match(/^#{1,6}\s+(.+)$/);
    if (heading) inline(heading[1],add('h4','',parent));
    else if (line.trim()) inline(line,add('p','',parent));
  }
  globalThis.renderMathInElement?.(parent,{
    delimiters:[{left:'$$',right:'$$',display:true},{left:'\\[',right:'\\]',display:true},
      {left:'\\(',right:'\\)',display:false},{left:'$',right:'$',display:false}],
    throwOnError:false,trust:false,maxExpand:200,maxSize:20,
  });
}

export function mountNotebook(unit,parent) {
  const section = add('section','',parent,'course-notebook');
  add('h3','Carnet de questions',section);
  add('p',unit.readings ? 'Réponses fondées sur les passages indexés des lectures du Journal club.' :
    unit.code + ' · Réponses limitées aux passages de cours et de TD indexés pour cette UE.',section,'source');
  const log = add('div','',section,'notebook-log');
  const form = add('form','',section,'notebook-cell');
  const label = add('label',unit.readings ? 'Ta question sur un article' : 'Ta question de cours',form);
  const input = add('textarea','',label);
  input.rows = 3;
  input.minLength = 5;
  input.maxLength = 500;
  input.required = true;
  const launch = add('button','Exécuter la cellule',form,'primary');
  launch.type = 'submit';
  let index = 0;
  form.onsubmit = async event => {
    event.preventDefault();
    if (launch.disabled || input.value.trim().length < 5) return;
    launch.disabled = true;
    const question = input.value.trim();
    const cell = add('article','',log,'notebook-cell');
    add('p','Entrée [' + ++index + ']',cell,'tag');
    add('p',question,cell);
    const output = add('div','Recherche dans le cours…',cell,'notebook-output');
    output.setAttribute('role','status');
    try {
      const response = await fetch('/api/course-chat',{
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({unitCode:unit.code,question}),
        signal:AbortSignal.timeout(50000),
      });
      const result = await response.json();
      if (!response.ok) {
        output.textContent = result.error ?? 'La réponse est indisponible.';
        return;
      }
      output.replaceChildren();
      add('p','Sortie [' + index + '] · ' + (result.mode === 'gemini' ? 'Gemini · réponse relue' :
        result.mode === 'fiche' ? 'Fiche de cours · mode local' :
          result.mode === 'extraits' ? 'Passages de cours · mode local' : 'Réponse non établie'),output,'tag');
      renderMarkdown(result.markdown,output);
      if (result.sources.length) {
        add('h4','Sources',output);
        const sources = add('ul','',output);
        for (const source of result.sources) add('li',source.source + ' · ' + source.id,sources);
      }
      const details = add('details','',output);
      add('summary','Trace de recherche et de relecture',details);
      for (const step of result.trace) {
        add('p',[step.action,step.passages?.join(', '),step.feedback].filter(Boolean).join(' · '),details);
      }
      input.value = '';
    } catch { output.textContent = 'Le carnet est indisponible. Réessaie dans un instant.'; }
    finally { launch.disabled = false; }
  };
  return input;
}
