const products=window.ARCHIVE.products,documents=window.ARCHIVE.documents;
const $=id=>document.getElementById(id);
const categories=[
{id:'blackboard',name:'超级黑板',en:'SUPER BLACKBOARD',description:'集中收录超级黑板相关的产品方案与设计文档。',color:'mint',productCategory:'超级黑板',cover:'flow'},
{id:'fanya',name:'泛雅课堂',en:'FANYA CLASSROOM',description:'记录泛雅课堂的功能设计、交互方案与需求笔记。',color:'purple',productCategory:'泛雅课堂',cover:'recording'},
{id:'temporary',name:'临时项目',en:'SIDE PROJECTS',description:'放置阶段性探索和短期项目的完整作品资料。',color:'blue',productCategory:'临时项目',cover:'studio'},
{id:'me',name:'ME',en:'ME',description:'收录 ME 相关的产品项目与思考。',color:'mint',productCategory:'ME',cover:'insight'},
{id:'pending',name:'汇报',en:'REPORTS',description:'收录重要汇报笔记、方案展示与阶段复盘。',color:'purple',productCategory:'汇报',cover:'flow'}];
const esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[x]));
const getProduct=id=>products.find(p=>p.id===id);
const getCategory=p=>categories.find(c=>c.productCategory===p.category);
const displayTime=value=>value?new Date(value).toLocaleString('zh-CN',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}):'';
const artwork=p=>p.category==='汇报'&&p.coverImage?'<span class="report-art"><img class="report-cover-image" src="'+esc(p.coverImage)+'" alt=""><strong class="report-art-title">'+esc(p.name)+'</strong></span>':p.coverImage?'<img class="report-cover-image" src="'+esc(p.coverImage)+'" alt="'+esc(p.name)+'封面">':p.generatedCover?'<img class="generated-cover" src="'+esc(p.generatedCover)+'" alt="'+esc(p.name)+'的标题封面">':cover(p.cover);
const fromSaved=p=>({id:p.id,name:p.title,subtitle:p.description||'新发布的产品作品',category:categories.find(c=>c.id===p.categoryId)?.productCategory||'',status:'个人作品',description:p.description||'查看这个作品的 Demo 与需求笔记。',generatedCover:'data:image/svg+xml;charset=UTF-8,'+encodeURIComponent(p.coverSvg),demoUrl:p.demoUrl,notesUrl:p.notesUrl,createdAt:p.createdAt});
const footer=()=>'<footer class="site-footer"><strong>Rainny: Works in Progress</strong><span>记录产品思考，持续更新。</span><span>© 2026</span></footer>';
function folderCard(cat,index){
const count=products.filter(p=>p.category===cat.productCategory).length;
return '<a class="folder" data-color="'+cat.color+'" href="#/category/'+cat.id+'" aria-label="查看'+esc(cat.name)+'分类下的全部作品"><span class="folder-number">0'+(index+1)+'</span><span class="photo-stack" aria-hidden="true"><span class="paper first">'+cover(cat.cover)+'</span><span class="paper second sheet"><b>PRODUCT<br>NOTES</b><i></i><i></i><i></i><span class="sheet-stamp"></span></span><span class="paper third poster"><span>'+esc(cat.en)+'</span><strong>'+esc(cat.en.slice(0,4))+'</strong><em>SELECTED WORKS</em></span></span><span class="folder-name">'+esc(cat.name)+'</span><span class="folder-count">'+(count?count+' 件作品':'待归档')+'</span></a>';
}
function home(){
return '<div class="home"><div class="home-whitespace"><button class="home-upload" id="open-publish" type="button"><span>＋</span> 发布新作品</button><div class="home-lede"><strong>一个持续生长的产品作品馆。</strong>从分类进入，浏览产品与完整文档。<br>新的项目与笔记会继续收录在这里。</div><div class="home-aside">HOVER TO EXPLORE / CLICK TO OPEN</div></div><section class="folder-board" id="categories" aria-label="产品作品分类">'+categories.map(folderCard).join('')+'</section></div>';
}
function breadcrumb(parts){return '<nav class="breadcrumb" aria-label="当前位置"><a href="#/">首页</a>'+parts.map(x=>' <span>/</span> '+(x.href?'<a href="'+x.href+'">'+esc(x.text)+'</a>':'<span>'+esc(x.text)+'</span>')).join('')+'</nav>'}
function categoryPage(cat){
const list=products.filter(p=>p.category===cat.productCategory).sort((a,b)=>(b.createdAt||'').localeCompare(a.createdAt||''));
return '<div class="page-wrap inner-page">'+breadcrumb([{text:'作品分类',href:'#/categories'},{text:cat.name}])+'<section class="category-hero"><div class="page-heading"><div class="section-kicker">'+esc(cat.en)+'</div><h1 class="page-title">'+esc(cat.name)+'</h1><p>'+esc(cat.description)+' 这里集中展示该领域下的全部产品作品。</p></div><div class="category-hero-art">'+cover(cat.cover)+'</div></section><div class="collection-head"><div class="collection-title"><h2>全部作品</h2><button class="category-search-toggle" id="category-search-toggle" type="button" data-category="'+cat.id+'" aria-label="搜索'+esc(cat.name)+'下的作品" aria-controls="category-search-panel" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"></circle><path d="m15.5 15.5 5.2 5.2"></path></svg><span>搜索</span></button></div><span id="category-result-count" aria-live="polite">'+list.length+' 个作品</span></div><div class="category-search-panel" id="category-search-panel" hidden><label for="category-search-input">在'+esc(cat.name)+'中搜索作品</label><input id="category-search-input" type="search" placeholder="输入作品名称或关键词" autocomplete="off"></div><div id="category-results">'+(list.length?'<div class="work-grid">'+list.map(workCard).join('')+'</div>':'<div class="empty-category"><strong>这个分类正在等待真实作品。</strong><p>后续提供相关项目后，作品与文档会在这里集中展示。</p></div>')+'</div>'+footer()+'</div>';
}
function workCard(p){return '<a class="work-card" href="#/product/'+p.id+'"><div class="work-image">'+artwork(p)+'</div><div class="work-card-body"><span class="tag">'+esc(p.category)+' · '+esc(p.status)+'</span>'+(p.createdAt?'<time class="upload-time" datetime="'+esc(p.createdAt)+'">上传于 '+esc(displayTime(p.createdAt))+'</time>':'')+'<h3>'+esc(p.name)+'</h3><p>'+esc(p.description)+'</p><span class="work-more">查看产品'+(p.createdAt?'详情':'与全部文档')+'</span></div></a>'}
function productPage(p){
const cat=getCategory(p),list=documents.filter(d=>d.product===p.id);
return '<div class="page-wrap inner-page">'+breadcrumb([{text:'作品分类',href:'#/categories'},{text:cat.name,href:'#/category/'+cat.id},{text:p.name}])+'<div class="product-intro"><div class="page-heading"><div class="section-kicker">'+esc(cat.en)+' / PRODUCT</div><h1 class="page-title">'+esc(p.name)+'</h1><p>'+esc(p.description)+'</p>'+(p.createdAt?'<time class="upload-time" datetime="'+esc(p.createdAt)+'">上传于 '+esc(displayTime(p.createdAt))+'</time>':'')+'</div>'+(p.createdAt?'':'<span class="sample-pill">框架演示项目</span>')+'</div><div class="product-cover">'+artwork(p)+'</div>'+(p.createdAt?'<div class="product-links">'+(p.demoUrl?'<a href="'+esc(p.demoUrl)+'" target="_blank" rel="noopener noreferrer">打开 Demo</a>':'')+(p.notesUrl?'<a href="'+esc(p.notesUrl)+'" target="_blank" rel="noopener noreferrer">阅读需求笔记</a>':'')+'</div>':'')+'<div class="collection-head document-head"><h2>这个产品的全部文档</h2><span>'+list.length+' 篇文档</span></div>'+(list.length?'<div class="document-grid">'+list.map(documentCard).join('')+'</div>':'<div class="empty-category"><strong>这个作品还没有站内文档。</strong><p>可通过上方链接查看 Demo 或需求笔记；之后也可以继续补充完整材料。</p></div>')+footer()+'</div>';
}
function documentCard(d){return '<a class="document-card" href="'+(d.externalUrl?esc(d.externalUrl):'#/document/'+d.id)+'"'+(d.externalUrl?' target="_blank" rel="noopener noreferrer"':'')+'>'+(d.previewImage?'<img class="document-preview" src="'+esc(d.previewImage)+'" alt="'+esc(d.title)+'页面首屏预览" loading="lazy">':'')+'<span class="doc-top"><span>'+esc(d.type)+'</span><span>'+(d.externalUrl?'外部链接':'站内文档')+'</span></span><h3>'+esc(d.title)+'</h3><p>'+esc(d.summary)+'</p><span class="open-text">'+(d.externalUrl?'打开原文':'阅读文档')+'</span></a>'}
function documentPage(d){
const p=getProduct(d.product),cat=getCategory(p);
if(d.externalUrl)return '<div class="page-wrap inner-page"><div class="doc-article">'+breadcrumb([{text:cat.name,href:'#/category/'+cat.id},{text:p.name,href:'#/product/'+p.id},{text:d.title}])+'<div class="section-kicker">'+esc(d.type)+' / EXTERNAL NOTE</div><h1>'+esc(d.title)+'</h1><p class="doc-deck">'+esc(d.summary)+'</p><div class="product-links"><a href="'+esc(d.externalUrl)+'" target="_blank" rel="noopener noreferrer">打开需求笔记原文</a></div><a class="back-link" href="#/product/'+p.id+'">返回产品作品页</a></div>'+footer()+'</div>';
return '<div class="page-wrap inner-page"><div class="doc-article">'+breadcrumb([{text:cat.name,href:'#/category/'+cat.id},{text:p.name,href:'#/product/'+p.id},{text:d.title}])+'<div class="section-kicker">'+esc(d.type)+' / DOCUMENT</div><h1>'+esc(d.title)+'</h1><p class="doc-deck">'+esc(d.summary)+'</p><div class="sample-banner">这是一份演示文档，用于展示未来真实产品材料的阅读方式。</div>'+d.sections.map(s=>'<section><h2>'+esc(s[0])+'</h2><p>'+esc(s[1])+'</p></section>').join('')+'<a class="back-link" href="#/product/'+p.id+'">返回产品作品页</a></div>'+footer()+'</div>';
}
function aboutPage(){return '<div class="page-wrap inner-page"><div class="about-page">'+breadcrumb([{text:'关于这里'}])+'<div class="section-kicker">ABOUT THIS SPACE</div><h1 class="big-quote">好的产品工作，<br>值得被完整地看见。</h1><p>这个网站是一座个人产品作品馆，用来集中记录产品项目、设计过程和关键文档。首页按项目领域组织作品；进入分类，可以看到相关产品；进入产品，可以浏览 Demo 和需求笔记。</p><p>新的作品将持续补充，并按照项目名称、功能和需求描述制作对应封面。</p><div class="about-mark">✳</div></div>'+footer()+'</div>'}
function render(){
const path=decodeURIComponent(location.hash.replace(/^#\/?/,'')).split('/').filter(Boolean);let html;
if(path[0]==='category'){const cat=categories.find(c=>c.id===path[1]);html=cat?categoryPage(cat):home()}
else if(path[0]==='product'){const p=getProduct(path[1]);html=p?productPage(p):home()}
else if(path[0]==='document'){const d=documents.find(x=>x.id===path[1]);html=d?documentPage(d):home()}
else if(path[0]==='about')html=aboutPage();
else html=home();
$('app').innerHTML=html;
window.scrollTo({top:0,behavior:'instant'});
if(path[0]==='categories')requestAnimationFrame(()=>document.getElementById('categories')?.scrollIntoView({behavior:'smooth'}));
$('mobile-nav').classList.remove('open');
bindFolderMotion();
bindCategorySearch();
const publishButton=$('open-publish');if(publishButton)publishButton.addEventListener('click',openPublish);
}
function bindCategorySearch(){
const button=$('category-search-toggle');if(!button)return;
const panel=$('category-search-panel'),input=$('category-search-input'),results=$('category-results'),count=$('category-result-count');
const cat=categories.find(c=>c.id===button.dataset.category);
function update(){
  const q=input.value.trim().toLocaleLowerCase();
  const list=products.filter(p=>p.category===cat.productCategory).sort((a,b)=>(b.createdAt||'').localeCompare(a.createdAt||''));
  const matches=q?list.filter(p=>[p.name,p.subtitle,p.description,p.status,...documents.filter(d=>d.product===p.id).map(d=>d.title)].join(' ').toLocaleLowerCase().includes(q)):list;
  count.textContent=q?'找到 '+matches.length+' 个作品':list.length+' 个作品';
  results.innerHTML=matches.length?'<div class="work-grid">'+matches.map(workCard).join('')+'</div>':q?'<div class="empty-category"><strong>没有找到匹配的作品。</strong><p>试试其他名称或关键词。</p></div>':'<div class="empty-category"><strong>这个分类正在等待真实作品。</strong><p>后续提供相关项目后，作品与文档会在这里集中展示。</p></div>';
}
button.addEventListener('click',()=>{const opening=panel.hidden;panel.hidden=!opening;button.setAttribute('aria-expanded',String(opening));if(opening)input.focus();else{input.value='';update()}});
input.addEventListener('input',update);
input.addEventListener('keydown',e=>{if(e.key==='Escape'){panel.hidden=true;button.setAttribute('aria-expanded','false');input.value='';update();button.focus()}});
}
function bindFolderMotion(){
const board=$('categories');if(!board)return;
const folders=[...board.querySelectorAll('.folder')];
function activate(target){folders.forEach(f=>f.classList.toggle('is-active',f===target));board.classList.toggle('has-active',!!target)}
folders.forEach(folder=>{
folder.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')activate(folder)});
folder.addEventListener('focus',()=>activate(folder));
folder.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=folder.getBoundingClientRect();folder.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5)*12+'px');folder.style.setProperty('--my',((e.clientY-r.top)/r.height-.5)*6+'px')});
folder.addEventListener('pointerleave',()=>{folder.style.removeProperty('--mx');folder.style.removeProperty('--my')});
});
board.addEventListener('pointerleave',()=>activate(null));
board.addEventListener('focusout',e=>{if(!board.contains(e.relatedTarget))activate(null)});
}
function searchResults(q){
q=q.trim().toLocaleLowerCase();
if(!q){$('search-results').innerHTML='<p class="no-results">输入产品名称、文档标题或关键词，快速找到想看的作品。</p>';return}
const ps=products.filter(p=>[p.name,p.subtitle,p.description,p.category].join(' ').toLocaleLowerCase().includes(q));
const ds=documents.filter(d=>[d.title,d.summary,d.type,d.keywords,...(d.sections?.flat()||[]),getProduct(d.product).name].join(' ').toLocaleLowerCase().includes(q));
$('search-results').innerHTML=(ps.length?'<div class="search-result-label">产品作品</div>'+ps.map(p=>'<a class="search-result" href="#/product/'+p.id+'"><strong>'+esc(p.name)+'</strong><small>'+esc(p.category)+' · '+esc(p.subtitle)+'</small></a>').join(''):'')+(ds.length?'<div class="search-result-label">产品文档</div>'+ds.map(d=>'<a class="search-result" href="'+(d.externalUrl?esc(d.externalUrl):'#/document/'+d.id)+'"'+(d.externalUrl?' target="_blank" rel="noopener noreferrer"':'')+'><strong>'+esc(d.title)+'</strong><small>'+esc(getProduct(d.product).name)+' · '+esc(d.type)+'</small></a>').join(''):'')+(!ps.length&&!ds.length?'<p class="no-results">没有找到匹配的作品或文档。</p>':'');
}
$('open-search').addEventListener('click',()=>{$('search-dialog').showModal();$('global-search').focus();searchResults('')});
$('mobile-search').addEventListener('click',()=>{$('mobile-nav').classList.remove('open');$('search-dialog').showModal();$('global-search').focus();searchResults('')});
$('close-search').addEventListener('click',()=>$('search-dialog').close());
$('global-search').addEventListener('input',e=>searchResults(e.target.value));
$('search-results').addEventListener('click',e=>{if(e.target.closest('a'))$('search-dialog').close()});
$('menu-trigger').addEventListener('click',()=>$('mobile-nav').classList.toggle('open'));
$('mobile-nav').addEventListener('click',e=>{if(e.target.closest('a'))$('mobile-nav').classList.remove('open')});
const publishDialog=$('publish-dialog'),publishForm=$('publish-form'),publishMessage=$('publish-message');
const siteApi='https://product-docs-archive-2026.cxpmcareers.chatgpt.site/api/products';
function issueUrl(input){
  const body='PORTFOLIO_PRODUCT_V1\n'+JSON.stringify(input);
  return 'https://github.com/Rainnyhappyeveryday/product-docs-portfolio/issues/new?'+new URLSearchParams({title:'发布作品：'+input.title,body});
}
function showGitHubFallback(input){
  publishMessage.textContent='保存服务无法连接。你可以通过 GitHub 提交此作品，提交后会自动加入网站。';
  const button=document.createElement('button');button.type='button';button.textContent='在 GitHub 完成发布';
  button.addEventListener('click',()=>window.open(issueUrl(input),'_blank','noopener'));
  publishMessage.append(' ',button);
}
$('publish-category-list').innerHTML=categories.map(c=>'<label><input type="radio" name="categoryId" value="'+c.id+'" required><span>'+esc(c.name)+'</span></label>').join('');
function openPublish(){publishDialog.showModal();publishMessage.textContent='';$('publish-key').value=sessionStorage.getItem('portfolio-publish-key')||''}
$('close-publish').addEventListener('click',()=>publishDialog.close());
publishForm.addEventListener('submit',async e=>{
  e.preventDefault();
  const form=new FormData(publishForm),button=$('publish-submit');
  if(!form.get('categoryId')){publishMessage.textContent='请选择作品分类。';return}
  const input={title:form.get('title'),description:form.get('description'),demoUrl:form.get('demoUrl'),notesUrl:form.get('notesUrl'),categoryId:form.get('categoryId')};
  button.disabled=true;button.textContent='正在发布…';publishMessage.textContent='';
  try{
    const response=await fetch(siteApi,{method:'POST',headers:{'content-type':'application/json','x-publish-key':String(form.get('publishKey')||'')},body:JSON.stringify(input)});
    const result=await response.json();if(!response.ok)throw new Error(result.error||'发布失败');
    sessionStorage.setItem('portfolio-publish-key',String(form.get('publishKey')));
    products.push(fromSaved(result.product));publishForm.reset();publishDialog.close();location.hash='#/category/'+result.product.categoryId;render();
  }catch(error){if(error.message==='发布密钥不正确')sessionStorage.removeItem('portfolio-publish-key');if(error instanceof TypeError||error instanceof SyntaxError)showGitHubFallback(input);else publishMessage.textContent=error.message||'发布失败，请重试。'}
  finally{button.disabled=false;button.textContent='发布作品'}
});
async function loadSavedProducts(){
  let loaded=false;
  for(const endpoint of [siteApi,'./live-products.json']){
    try{const response=await fetch(endpoint,{cache:'no-store'});if(!response.ok)continue;const data=await response.json();for(const item of data.products||[])if(!products.some(p=>p.id===item.id))products.push(fromSaved(item));loaded=true;break}catch{}
  }
  try{const response=await fetch('./github-products.json',{cache:'no-store'});if(response.ok){const data=await response.json();for(const item of data.products||[])if(!products.some(p=>p.id===item.id))products.push(fromSaved(item));loaded=true}}catch{}
  if(loaded)render();
}
window.addEventListener('hashchange',render);
render();
loadSavedProducts();
if(new URLSearchParams(location.search).has('publish')){history.replaceState(null,'',location.pathname+location.hash);openPublish()}

