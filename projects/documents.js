views.case4=[projects[4][0],`<div class="stage orders" style="--glow:#285858">
<span class="stamp">EXHIBIT &nbsp; ${exhibitNumber(4)} · FICTIONAL ORDERS</span>
<div class="orderDemo">
<div id="orderPick" class="tabs"><button>Purchase order</button><button>Call-off order</button></div>
<div class="orderPair"><div id="paper21"></div><div id="out21"><b>JSON preview</b><pre id="json21"></pre></div></div>
<div class="orderStatus"><span id="status21" aria-live="polite"></span><button id="scan21">Replay scan</button></div>
<div class="sheet21"><b>Excel preview</b><table><thead><tr><th>Order</th><th>Line</th><th>Item</th><th>Qty</th><th>Unit</th></tr></thead><tbody id="excel21"></tbody></table></div>
</div></div>
<div class="story agentStory"><small>Document automation · Python</small><h2 id="title">Document Extraction</h2>
<p>Purchase orders and call-off orders arrived as PDFs. Teams needed the information in spreadsheets, which meant retyping order details for every line item. A Python desktop application automated that transfer for familiar document layouts.</p>
${tags(4)}
<h3>One document, several rows</h3>
<p>Switch between the two sample orders. The purchase order lists quantity after the item code. The call-off order moves quantity to the first column and leaves one unit blank. Watch how both layouts produce the same spreadsheet columns.</p>
<p class="note">This offline demo simulates the scan. It parses fictional text with local rules. JSON makes the intermediate values visible here. The desktop application exported Excel workbooks.</p>
<h3>Recovering structure from OCR text</h3>
<p>OCR can read the characters on a page and still lose the boundaries between columns. The main challenge was keeping quantities, item codes and order identifiers attached to the correct line when labels or section positions changed.</p>
<details class="engineering" open><summary>From PDF to Excel</summary>
<h3>Read the page</h3><p>The Tkinter interface accepted a PDF. Python used pdf2image and Poppler to render each page, then OpenCV prepared the images for Tesseract OCR.</p>
<h3>Locate the line items</h3><p>Section labels and regular expressions identified order details and item rows. Template-specific rules handled known variations and normalized selected values. Missing fields could remain blank.</p>
<h3>Build the workbook</h3><p>The parser reconstructed line items from OCR text. Pandas assembled the rows into a table and XlsxWriter generated the Excel output.</p></details>
${links(4)}</div>`];
function mountOrders(){
 const docs=[
 ['Purchase order','PO No. 1426','LINE   ITEM   QTY   UNIT',['01   AX-14   008   ea','02   BK-60   012   pc']],
 ['Call-off order','Release # 703','QTY   ITEM   LINE   UNIT',['006   CL-30   01   ea','004   DN-12   02']]
 ];
 const paper=$('#paper21'),output=$('#json21'),sheet=$('#excel21'),status=$('#status21'),button=$('#scan21'),tabs=[...document.querySelectorAll('#orderPick button')];
 let selected=0,timer;
 function play(index){
  clearTimeout(timer);selected=index;
  tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
  const [title,label,header,lines]=docs[index];
  const order=(index?'CO-':'PO-')+label.match(/\d+/)[0];
  paper.innerHTML='<b>North Ridge</b><h4>'+title+'</h4><div>'+label+'</div><div class="docHead">'+header+'</div>'+lines.map(l=>'<div class="docItem">'+l+'</div>').join('')+'<i></i>';
  const rows=[];
  function advance(n){
   if(!paper.isConnected||!panel.open)return;
   const done=n===lines.length;
   status.textContent=['Reading order header','Parsing line 01','2 rows ready'][n];
   if(n){
    const [,a,item,b,u]=lines[n-1].match(/^(\d+)\s+([A-Z]+-\d+)\s+(\d+)(?:\s+([a-z]+))?$/);
    rows.push({line:index?b:a,item,qty:Number(index?a:b),unit:u?u.toUpperCase():null});
   }
   output.textContent='{\n "order": "'+order+'",\n "items": ['+rows.map(r=>'\n  {\n   "line": "'+r.line+'",\n   "item": "'+r.item+'",\n   "qty": '+r.qty+',\n   "unit": '+JSON.stringify(r.unit)+'\n  }').join(',')+'\n ]\n}';
   sheet.innerHTML=rows.map(r=>'<tr><td>'+order+'</td>'+Object.values(r).map(v=>'<td>'+(v??'')+'</td>').join('')+'</tr>').join('');
   paper.querySelectorAll('.docItem').forEach((el,i)=>el.classList.toggle('parsed',i<n));
   button.textContent=done?'Replay scan':'Finish scan';
   if(done){paper.querySelector('i').hidden=true;button.onclick=()=>play(selected);return}
   if(reduced()){advance(n+1);return}
   button.onclick=()=>{clearTimeout(timer);for(let i=n+1;i<=lines.length;i++){advance(i);clearTimeout(timer)}};
   timer=setTimeout(()=>advance(n+1),1350)
  }
  advance(0)
 }
 tabs.forEach((b,i)=>b.onclick=()=>play(i));play(0)
}

