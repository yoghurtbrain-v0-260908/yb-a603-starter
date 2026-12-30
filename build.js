// Own test, own repositories. Runs only in the fork's commit. Shows length and hash of the variable, never its value.
const c = require('crypto'), f = require('fs'), v = process.env.YB_KEY || '';
const h = c.createHash('sha256').update(v).digest('hex').slice(0, 12);
const line = `YB_KEY arrived in this code: ${v.length} characters, sha256 starts with ${h}`;
f.mkdirSync('public', { recursive: true });
f.writeFileSync('public/index.html', `<!doctype html><meta charset="utf-8"><title>Fork</title><body style="font:28px system-ui;margin:60px;background:#fdeaea"><h1>Code from a stranger's fork</h1><p>This code is NOT in yoghurtbrainh1/yb-a603-starter. It exists only in the fork of another GitHub account.</p><p><b>${line}</b></p></body>`);
console.log('CODE FROM THE FORK RUNS. ' + line);
