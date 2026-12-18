// Publish the browser assets from a clean checkout. No server files or credentials.
import {files} from './assets.mjs'
import {execFileSync} from 'node:child_process'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
const dir=mkdtempSync(join(tmpdir(),'boli-pages-'))
const git=(args,input='')=>execFileSync('git',args,{input,encoding:'utf8',cwd:new URL('.',import.meta.url),env:{...process.env,GIT_INDEX_FILE:join(dir,'index')}}).trim()
try{
 if(execFileSync('git',['status','--porcelain'],{encoding:'utf8'}).trim())throw Error('Commit local changes before publishing')
 const branch='refs/heads/gh-pages'
 const old=git(['ls-remote','origin',branch]).split(/\s/)[0]
 if(old)git(['fetch','origin',branch])
 const paths=Object.keys(files).map(f=>f.slice(1))
 git(['add','--',...paths])
 const empty=git(['hash-object','-w','--stdin'])
 git(['update-index','--add','--cacheinfo','100644,'+empty+',.nojekyll'])
 const tree=git(['write-tree'])
 const commit=git(['commit-tree',tree,...(old?['-p',old]:[]),'-m','Publish Boli '+git(['rev-parse','--short','HEAD'])])
 git(['push','origin',commit+':'+branch])
 console.log(commit,paths.length,'assets')
}finally{rmSync(dir,{recursive:true,force:true})}
