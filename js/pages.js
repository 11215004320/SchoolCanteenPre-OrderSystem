(function(){
 const $=s=>document.querySelector(s);
 const toggle=$("#navToggle"), links=$("#navLinks");
 if(toggle&&links) toggle.addEventListener("click",()=>links.classList.toggle("open"));
 function toast(msg){const t=$("#pageToast");if(!t)return;t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2400);}
 const search=$("#siteSearch"), input=$("#siteSearchInput");
 if(search&&input) search.addEventListener("submit",e=>{
   e.preventDefault();const q=input.value.trim().toLowerCase();if(!q){input.focus();return;}
   const routes=[["home","index.html"],["menu","index.html#menu"],["order","order.html"],["orders","order.html"],["services","services.html"],["about","about.html"],["contact","contact.html"]];
   const match=routes.find(x=>x[0].includes(q)||q.includes(x[0]));
   if(match){location.href=match[1];return;}
   location.href="index.html#menu";
   try{sessionStorage.setItem("campusbite-search",q);}catch(e){}
 });
 const form=$("#contactForm");
 if(form) form.addEventListener("submit",e=>{
   e.preventDefault();if(!form.reportValidity())return;
   const name=$("#contactName").value.trim();
   $("#formNote").textContent="Thank you, "+name+"! Your demo message has been recorded on this page. No email was sent.";
   form.reset();toast("Message submitted in demo mode");
 });
 const ordersEl=$("#pageOrders");
 function renderOrders(){
   if(!ordersEl)return;
   let orders=[];
   try{orders=JSON.parse(localStorage.getItem("campusbite-orders")||"[]");}catch(e){}
   if(!orders.length){ordersEl.innerHTML='<div class="orders-empty"><span>🧾</span><h3>No orders yet</h3><p>When you place an order from the menu, it will appear here.</p><a class="text-link" href="index.html#menu">Browse the menu →</a></div>';return;}
   ordersEl.innerHTML=orders.map(o=>{
     const items=(o.items||[]).map(i=>`${i.emoji||"🍽️"} ${i.name} × ${i.qty}`).join(", ");
     return `<article class="page-order-card"><div><h3>${items||"Canteen order"}</h3><p>Order ${o.number||""} · ${o.created||""}<br>Pickup: ${o.pickup||"Not specified"}</p></div><div class="page-order-right"><div class="page-order-total">Nu. ${Number(o.total||0).toFixed(2).replace(/\\.00$/,"")}</div><span class="page-status">${o.status||"Confirmed"}</span></div></article>`;
   }).join("");
 }
 if(ordersEl)renderOrders();
 const refresh=$("#refreshOrders");if(refresh)refresh.addEventListener("click",()=>{renderOrders();toast("Order history refreshed");});
})();