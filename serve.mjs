import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { handleCourseChat } from './course-chat.mjs';
import { handleQuizRequest } from './quiz-api.mjs';

const files = new Map([
  ['/', ['index.html','text/html']], ['/style.css',['style.css','text/css']],
  ...['app','engine','knowledge','master','discover','intent','notebook','ue-practice','m2-practice','m2-semester3'].map(name => ['/' + name + '.mjs',[name + '.mjs','text/javascript']]),
]);

createServer(async (req,res) => {
  if (await handleQuizRequest(req,res) || await handleCourseChat(req,res)) return;
  const asset = req.url.match(/^\/vendor\/katex\/(katex\.min\.(?:css|js)|auto-render\.min\.js|fonts\/KaTeX_[A-Za-z0-9-]+\.woff2)$/);
  const katex = asset?.[1];
  const file = files.get(req.url) ?? (katex && [
    'vendor/katex/' + katex,
    katex.endsWith('.woff2') ? 'font/woff2' : katex.endsWith('.css') ? 'text/css' : 'text/javascript',
  ]);
  if (!file || req.method !== 'GET') return res.writeHead(404).end();
  try {
    const body = await readFile(new URL('./dist/' + file[0],import.meta.url));
    res.writeHead(200,{'Content-Type':file[1] + '; charset=utf-8','X-Content-Type-Options':'nosniff'}).end(body);
  } catch {
    res.writeHead(500).end();
  }
}).listen(Number(process.env.PORT ?? 4173),'127.0.0.1',() => {
  console.log('Hub Révision http://127.0.0.1:' + (process.env.PORT ?? 4173));
});