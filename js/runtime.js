(function(){
var BLOB=window.__BLOB||{};
function fixSrc(v){return typeof v==='string'&&v.indexOf('/_blob/')===0?(BLOB[v.slice(7)]||v):v;}
var H=/\{\{\s*([^}]+?)\s*\}\}/g;
function look(scope,path){path=path.trim();if(path==='true')return true;if(path==='false')return false;var v=scope;var ks=path.split('.');for(var i=0;i<ks.length;i++){if(v==null)return undefined;v=v[ks[i]];}return v;}
function single(s){var m=s&&s.match(/^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/);return m?m[1]:null;}
function rs(s,scope){return s.replace(H,function(m,p){var v=look(scope,p);return v==null?'':String(v);});}
var BOOL={disabled:1,checked:1,hidden:1,selected:1,readonly:1,open:1};
var handlers=[];
function render(node,scope,out){
  var kids=node.childNodes;
  for(var i=0;i<kids.length;i++){var ch=kids[i];
    if(ch.nodeType===3){out.appendChild(document.createTextNode(rs(ch.nodeValue,scope)));continue;}
    if(ch.nodeType!==1)continue;
    var tag=ch.localName;
    if(tag==='sc-for'){var list=look(scope,single(ch.getAttribute('list')))||[];var as=ch.getAttribute('as');for(var j=0;j<list.length;j++){var s=Object.create(scope);s[as]=list[j];render(ch,s,out);}continue;}
    if(tag==='sc-if'){if(look(scope,single(ch.getAttribute('value'))))render(ch,scope,out);continue;}
    var el=ch.namespaceURI==='http://www.w3.org/2000/svg'?document.createElementNS(ch.namespaceURI,ch.localName):document.createElement(ch.localName);
    var at=ch.attributes;
    for(var k=0;k<at.length;k++){var n=at[k].name,v=at[k].value;
      if(n.indexOf('hint-placeholder')===0)continue;
      if(/^on[a-z]+$/.test(n)){var p=single(v);if(p){var fn=look(scope,p);if(typeof fn==='function'){handlers.push(fn);el.setAttribute('data-ev-'+n.slice(2),String(handlers.length-1));}}continue;}
      var p2=single(v);
      if(p2!==null){var val=look(scope,p2);
        if(val===false||val==null){if(BOOL[n])continue;el.setAttribute(n,val==null?'':String(val));continue;}
        if(val===true){el.setAttribute(n,BOOL[n]?'':'true');continue;}
        el.setAttribute(n,n==='src'?fixSrc(String(val)):String(val));continue;}
      var r=rs(v,scope);el.setAttribute(n,n==='src'?fixSrc(r):r);
    }
    render(ch,scope,el);out.appendChild(el);
  }
}
window.DCLogic=function(){this.props={};this.state={};};
DCLogic.prototype.setState=function(p){var self=this;if(typeof p==='function')p=p(this.state);Object.assign(this.state,p);sched();};
var comp,app,T,pend=false;
function sched(){if(pend)return;pend=true;requestAnimationFrame(draw);}
function draw(){pend=false;handlers=[];var vals=comp.renderVals();var root=document.createElement('div');root.id='app';render(T,vals,root);
  morphdom(app,root,{onBeforeElUpdated:function(f,t){if(f===document.activeElement&&(f.tagName==='INPUT'||f.tagName==='TEXTAREA')){t.value=f.value;}return true;}});}
function fire(attr,e){var el=e.target&&e.target.closest?e.target.closest('['+attr+']'):null;if(!el)return;var fn=handlers[+el.getAttribute(attr)];if(fn)fn(e);}
window.__dcBoot=function(C){
  T=document.getElementById('dc-tpl').content;app=document.getElementById('app');
  comp=new C();
  ['click','input','change','keydown'].forEach(function(t){app.addEventListener(t,function(e){fire('data-ev-'+t,e);});});
  app.addEventListener('mouseleave',function(e){var t=e.target;if(t&&t.getAttribute&&t.hasAttribute('data-ev-mouseleave')){var fn=handlers[+t.getAttribute('data-ev-mouseleave')];if(fn)fn(e);}},true);
  app.addEventListener('mouseenter',function(e){var t=e.target;if(t&&t.getAttribute&&t.hasAttribute('data-ev-mouseenter')){var fn=handlers[+t.getAttribute('data-ev-mouseenter')];if(fn)fn(e);}},true);
  draw();if(comp.componentDidMount)comp.componentDidMount();
};
})();
