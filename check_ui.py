"""Parse generated views, then compile every inline handler with Node."""
import json, subprocess
from html.parser import HTMLParser
from pathlib import Path
class Markup(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids=set()
        self.actions=[]
    def handle_starttag(self,tag,attrs):
        for name,v in attrs:
            if name=='id':
                assert v not in self.ids,v
                self.ids.add(v)
            if name.startswith('on') and v:
                self.actions.append(v)
source=Path('test.mjs').read_text().split('const run=load()')[0]+'''
const run=load()
for(let i=0;i<10;i++)console.log(JSON.stringify(run('go('+i+');head.innerHTML+main.innerHTML')))
'''
views=subprocess.check_output(['node','--input-type=module'],input=source,text=True).splitlines()
actions=set()
for line in views:
    markup=Markup()
    markup.feed(json.loads(line))
    actions.update(markup.actions)
assert len(views)==10 and len(actions)>25
subprocess.run(['node','-e',"""for(const code of JSON.parse(require('fs').readFileSync(0,'utf8'))){
 try{new Function(code)}catch(e){console.error(code);throw e}
}"""],input=json.dumps(sorted(actions)),text=True,check=True)
print(len(views),'views,',len(actions),'unique handlers parsed')
