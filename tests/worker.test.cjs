// SPDX-License-Identifier: MIT
const {test} = require('node:test')
const assert = require('node:assert/strict')
const {readFileSync} = require('node:fs')
const {runInNewContext} = require('node:vm')
const {join} = require('node:path')
const read = name => readFileSync(join(__dirname, '..', 'plugins', name), 'utf8').replaceAll('\r\n','\n')
const code = read('shortcuts/worker.js')
const worker = runInNewContext(code + '\nrender')
const render = state => JSON.parse(JSON.stringify(worker(state)))

test('signed distribution matches the reviewed source', () => {
  const payload = JSON.parse(read('photomind.shortcuts.pmpack'))
  const manifest = JSON.parse(read('shortcuts/manifest.json'))
  delete manifest.$schema
  assert.ok(payload.signature)
  assert.deepEqual(payload.package, {manifest, worker:code})
})

const commands = [
  {id:'undo',section:'编辑',label:'撤销',defaults:['Ctrl+Z']},
  {id:'tool:move',section:'工具',label:'移动',defaults:['M','V']},
  {id:'tool:pen',section:'工具',label:'画笔',defaults:['B']}
]
test('filter by name, command, shortcut and changed status', () => {
  const visible = (query,modified=false) => render({commands,query,modified,values:{undo:'Ctrl+U'}}).ids
  for(const word of ['撤销','control z','Ctrl+U','undo'])assert.deepEqual(visible(word),['undo'])
  assert.deepEqual(visible('',true),['undo'])
  assert.deepEqual(visible('工具'),['tool:move','tool:pen'])
})
test('a replacement or reset identifies all displaced assignments', () => {
  const conflicts = (id,key,values={}) => render({commands,values,edit:{id,key}}).conflicts
  assert.deepEqual(conflicts('tool:pen','V'),['tool:move'])
  assert.deepEqual(conflicts('tool:pen',''),[])
  assert.deepEqual(conflicts('tool:pen','V',{'tool:move':''}),[])
  assert.deepEqual(conflicts('tool:move',null,{undo:'M','tool:pen':'V'}),['undo','tool:pen'])
})
