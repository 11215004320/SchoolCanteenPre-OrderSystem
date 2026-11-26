<<<<<<< HEAD
const meals = [
 {id:1,name:"Chicken Thukpa",category:"Meals",price:45,emoji:"🍜",color:"orange",tag:"POPULAR",rating:"4.9",desc:"Warm noodle soup with chicken, fresh vegetables and a comforting Bhutanese-style broth."},
 {id:2,name:"Veg Fried Rice",category:"Meals",price:35,emoji:"🍚",color:"green",tag:"VEGETARIAN",rating:"4.8",desc:"Fluffy fried rice tossed with colourful vegetables and a light savoury seasoning."},
 {id:3,name:"Momo (6 pcs)",category:"Snacks",price:30,emoji:"🥟",color:"pink",tag:"STUDENT FAVOURITE",rating:"4.9",desc:"Steamed dumplings served hot with a tasty dipping sauce."},
 {id:4,name:"Cheese Sandwich",category:"Snacks",price:25,emoji:"🥪",color:"orange",tag:"QUICK BITE",rating:"4.7",desc:"Toasted bread with melted cheese and crisp vegetables."},
 {id:5,name:"Fresh Fruit Cup",category:"Snacks",price:20,emoji:"🍉",color:"purple",tag:"FRESH",rating:"4.8",desc:"A refreshing mix of seasonal fruit, prepared fresh for your break."},
 {id:6,name:"Lemon Iced Tea",category:"Drinks",price:15,emoji:"🧋",color:"blue",tag:"CHILLED",rating:"4.6",desc:"Cool lemon tea for a refreshing break between classes."}
];
let cart = [];
let orders = JSON.parse(localStorage.getItem("campusbite-orders") || "[]");
let selectedMeal = null, detailQty = 1, activeCategory = "All";
const $ = s => document.querySelector(s);
const money = n => "Nu. " + n;
function renderMeals(){
 const list = activeCategory === "All" ? meals : meals.filter(m=>m.category===activeCategory);
 $("#mealGrid").innerHTML = list.map(m=>`<article class="meal-card">
   <div class="meal-art ${m.color}" role="button" tabindex="0" onclick="openMeal(${m.id})" aria-label="View ${m.name}"><span class="meal-tag">${m.tag}</span><span>${m.emoji}</span></div>
   <div class="meal-body"><div class="meal-top"><h3>${m.name}</h3><span class="price">${money(m.price)}</span></div>
   <p>${m.desc}</p><div class="meal-bottom"><span class="rating">★ ${m.rating} · ${m.category}</span><button class="add-btn" onclick="addToCart(${m.id})">+ Add</button></div></div>
 </article>`).join("");
}
function openMeal(id){
 selectedMeal=meals.find(m=>m.id===id); detailQty=1;
 $("#mealDetail").innerHTML=`<span class="eyebrow">${selectedMeal.category.toUpperCase()}</span><div class="detail-art">${selectedMeal.emoji}</div><h2>${selectedMeal.name}</h2><div class="detail-price">${money(selectedMeal.price)}</div><p class="detail-desc">${selectedMeal.desc}</p><div class="detail-quantity"><span>Quantity</span><button class="qty-btn" id="qtyMinus">−</button><span class="qty-value" id="qtyValue">1</span><button class="qty-btn" id="qtyPlus">+</button></div><button class="primary-btn full-btn" id="detailAdd">Add to cart · ${money(selectedMeal.price)} <span>→</span></button>`;
 $("#mealDialog").showModal();
 $("#qtyMinus").onclick=()=>{detailQty=Math.max(1,detailQty-1);updateDetailQty()};
 $("#qtyPlus").onclick=()=>{detailQty=Math.min(20,detailQty+1);updateDetailQty()};
 $("#detailAdd").onclick=()=>{for(let i=0;i<detailQty;i++) addToCart(selectedMeal.id,true);$("#mealDialog").close();showToast("Added to your cart");};
}
function updateDetailQty(){$("#qtyValue").textContent=detailQty;$("#detailAdd").innerHTML=`Add to cart · ${money(selectedMeal.price*detailQty)} <span>→</span>`;}
function addToCart(id,silent=false){const m=meals.find(x=>x.id===id);const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({...m,qty:1});renderCartCount();if(!silent)showToast(m.name+" added to cart");}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);renderCartDialog();renderCartCount();}
function renderCartCount(){$("#cartCount").textContent=cart.reduce((n,x)=>n+x.qty,0);}
function renderCartDialog(){
 if(!cart.length){$("#cartItems").innerHTML='<div class="empty-state"><span>🛒</span><h3>Your cart is empty</h3><p>Add a meal from today’s menu first.</p></div>';}
 else $("#cartItems").innerHTML=cart.map(i=>`<div class="cart-row"><div class="cart-row-emoji">${i.emoji}</div><div class="cart-row-main"><b>${i.name}</b><small>${money(i.price)} each</small></div><div class="cart-row-actions"><button onclick="changeQty(${i.id},-1)">−</button><b>${i.qty}</b><button onclick="changeQty(${i.id},1)">+</button></div></div>`).join("");
 $("#cartTotal").textContent=money(cart.reduce((n,x)=>n+x.price*x.qty,0));
}
function openCart(){renderCartDialog();$("#cartDialog").showModal();}
function showToast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove("show"),2300);}
function placeOrder(){
 if(!cart.length){showToast("Your cart is empty");return;}
 const student=$("#studentName").value.trim();if(!student){$("#studentName").focus();showToast("Please enter your name");return;}
 const total=cart.reduce((n,x)=>n+x.price*x.qty,0);
 const order={number:"CB-"+String(Date.now()).slice(-5),student,pickup:$("#pickupTime").value,total,items:cart.map(({id,name,price,emoji,qty})=>({id,name,price,emoji,qty})),status:"Confirmed",created:new Date().toLocaleString()};
 orders.unshift(order);localStorage.setItem("campusbite-orders",JSON.stringify(orders));
 $("#orderNumber").textContent=order.number;$("#confirmedPickup").textContent=order.pickup;$("#confirmedTotal").textContent=money(total);
 cart=[];renderCartCount();$("#cartDialog").close();renderOrders();$("#statusDialog").showModal();
}
function renderOrders(){
 const el=$("#ordersList");
 if(!orders.length){el.innerHTML='<div class="empty-state"><span>🧾</span><h3>No orders yet</h3><p>Your placed orders will appear here.</p></div>';return;}
 el.innerHTML=orders.map(o=>`<article class="order-card"><div><h3>${o.items.map(i=>`${i.emoji} ${i.name} × ${i.qty}`).join(", ")}</h3><p>${o.number} · ${o.created}<br>Pickup: ${o.pickup}</p></div><div class="order-right"><div class="order-total">${money(o.total)}</div><span class="status-pill">${o.status}</span></div></article>`).join("");
}
$("#filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderMeals();});
$("#cartJump").addEventListener("click",openCart);
$("#placeOrder").addEventListener("click",placeOrder);
$("#viewOrders").addEventListener("click",()=>{$("#statusDialog").close();$("#orders").scrollIntoView({behavior:"smooth"});});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.classList.contains("meal-art")){const card=e.target.closest(".meal-card");if(card){const title=card.querySelector("h3").textContent;const m=meals.find(x=>x.name===title);if(m)openMeal(m.id);}}});
$("#todayLabel").textContent=new Date().toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric"}).toUpperCase()+" · TODAY";
renderMeals();renderOrders();renderCartCount();
=======
// DOM Elements
const consoleEl = document.getElementById('console');
const emptyMsg = document.getElementById('empty-msg');
let hasOutput = false;

/**
 * Adds a line to the custom console window
 * @param {string} text - Content to display
 * @param {string} type - 'prompt', 'separator', 'success', or 'output'
 */
function addLine(text, type) {
    if (!hasOutput) { 
        emptyMsg.style.display = 'none'; 
        hasOutput = true; 
    }
    
    const line = document.createElement('div');
    line.className = `console-line console-${type || 'output'}`;
    
    if (type === 'separator') {
        line.textContent = '─────────────────────────────────────';
    } else if (type === 'prompt') {
        line.innerHTML = `<span class="console-prompt">▸</span> ${text}`;
    } else if (type === 'success') {
        line.textContent = text;
    } else {
        line.innerHTML = `<span style="margin-left:22px">${text}</span>`;
    }
    
    consoleEl.appendChild(line);
    consoleEl.scrollTop = consoleEl.scrollHeight;
}

// Module Logic Definitions
const modules = {
    1: function() {
        addLine('MODULE_01 :: Data Storage', 'prompt');
        const hero = "Iron Man", year = 2008, status = "active";
        addLine(`  hero = "${hero}"`);
        addLine(`  year = ${year} (const)`);
        addLine(`  status = "${status}" (var)`);
        addLine('  ✓ Variables initialized successfully');
    },
    2: function() {
        addLine('MODULE_02 :: String Injection', 'prompt');
        const name = "Neo", level = 99;
        addLine(`  Template: "Agent ${name} — Clearance Level ${level}"`);
        addLine(`  Output: Agent Neo — Clearance Level 99`);
        addLine('  ✓ Interpolation resolved');
    },
    3: function() {
        addLine('MODULE_03 :: Boolean Gates', 'prompt');
        const access = true, clearance = 5, blocked = false;
        addLine(`  access && clearance > 3 → ${access && clearance > 3}`);
        addLine(`  blocked || clearance < 2 → ${blocked || clearance < 2}`);
        addLine(`  !blocked → ${!blocked}`);
        addLine('  ✓ Logic gates evaluated');
    },
    4: function() {
        addLine('MODULE_04 :: Decision Paths', 'prompt');
        const score = 85;
        const grade = score >= 90 ? "A" : score >= 80 ? "B" : "C";
        addLine(`  Score: ${score}`);
        addLine(`  Ternary result → Grade: "${grade}"`);
        if (score >= 80) addLine('  Branch taken: PASS threshold met');
        addLine('  ✓ Conditional paths resolved');
    },
    5: function() {
        addLine('MODULE_05 :: Iteration Cycles', 'prompt');
        let sum = 0;
        for (let i = 1; i <= 5; i++) sum += i;
        addLine(`  Sum of [1..5] via for-loop = ${sum}`);
        const items = ["alpha", "beta", "gamma"];
        addLine(`  for...of over array: ${items.join(", ")}`);
        addLine('  ✓ Iteration cycles completed');
    },
    6: function() {
        addLine('MODULE_06 :: List Operations', 'prompt');
        const nums = [3, 7, 1, 9, 4];
        addLine(`  Original: [${nums}]`);
        addLine(`  Sorted:   [${[...nums].sort((a,b) => a-b)}]`);
        addLine(`  Doubled:  [${nums.map(n => n*2)}]`);
        addLine(`  Evens:    [${nums.filter(n => n%2===0)}]`);
        addLine('  ✓ Array transformations applied');
    },
    7: function() {
        addLine('MODULE_07 :: Key-Value Maps', 'prompt');
        const codename = "Ghost", skill = 95;
        addLine(`  Object: { codename: "${codename}", skill: ${skill} }`);
        addLine(`  Destructured → name="${codename}", lvl=${skill}`);
        addLine('  ✓ Object operations complete');
    },
    8: function() {
        addLine('MODULE_08 :: Callable Units', 'prompt');
        const greet = (name) => `Welcome, ${name}.`;
        const double = x => x * 2;
        addLine(`  greet("Operator") → "${greet("Operator")}"`);
        addLine(`  double(21) → ${double(21)}`);
        addLine('  ✓ Functions executed');
    }
};

/**
 * Runs a single module by index
 * @param {number} num - Module number (1-8)
 */
function runFunction(num) {
    const cards = document.querySelectorAll('.card');
    const targetCard = cards[num - 1];
    
    // Visual feedback
    targetCard.classList.add('executed');
    setTimeout(() => targetCard.classList.remove('executed'), 1500);
    
    // Add separator if not first run
    if (hasOutput) addLine('', 'separator');
    
    // Execute logic
    if (modules[num]) modules[num]();
}

/**
 * Runs all modules sequentially with delay
 */
function runAll() {
    if (hasOutput) addLine('', 'separator');
    addLine('══════ BATCH EXECUTION INITIATED ══════', 'success');
    
    for (let i = 1; i <= 8; i++) {
        setTimeout(() => runFunction(i), i * 200);
    }
}
>>>>>>> 263fe2fdfe0708acdae0402b2867491e35c02d86
