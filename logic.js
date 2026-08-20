const dataBase = {
  currency: '₦',
  whatsAppNo: 9025401125,
  countryCode: 234,
  
  products: [
    {
      prodName: 'iphone 17 pro max',
      prodId: '1',
      prodImg: 'https://s91bn0p1gn.ucarecd.net/72b8564e-66d9-44ea-a314-f6e4611ddb1b/-/preview/452x543/',
      price: 2570000.00,
      category: 'electronics_smartphone_iphone',
      description: 'The ultimate powerhouse featuring the latest cutting-edge Apple silicon, an advanced pro-grade camera system with unprecedented zoom capabilities, and a breathtaking high-refresh-rate display.'
    },
    
    {
      prodName: 'iphone 17 air',
      prodId: '2',
      prodImg: 'https://s91bn0p1gn.ucarecd.net/121816c7-da90-4d3a-8fe5-0090c914d93a/-/preview/535x559/',
      price: 750000.00,
      category: 'electronics_smartphone_iphone',
      description: 'An ultra-slim, lightweight revolution in smartphone design. Fuses premium modern elegance with essential high-end performance for a sleek, lightweight experience.'
    },
    
    {
      prodName: 'samsung galaxy S26 ultra',
      prodId: '3',
      prodImg: 'https://s91bn0p1gn.ucarecd.net/c2e990a4-0b4d-4b79-a467-b52a642c9db7/-/preview/584x596/',
      price: 2600000.00,
      category: 'electronics_smartphone_android',
      description: 'Unleash peak Android productivity with an integrated S Pen, a legendary 200MP quadruple camera array, and unmatched AI-driven multitasking power.'
    },
    
    {
      prodName: 'itel star 100 powerbank',
      prodId: '4',
      prodImg: 'https://s91bn0p1gn.ucarecd.net/c3183abe-ad0f-4235-b37a-1573e31fb9ed/-/preview/720x586/',
      price: 10000.00,
      category: 'electronics_powerbank',
      description: 'A super-slim, pocket-friendly 10,000mAh backup battery featuring multi-layered security protection, alongside convenient dual input and output ports for efficient daily charging.'
    },
    
    {
     prodName: 'infinix GT20 pro',
     prodId: '5',
     prodImg: 'https://s91bn0p1gn.ucarecd.net/3a77856e-0cc3-45d3-94a6-fd5c7adbb1a1/-/preview/528x683/',
     price: 600000.00,
     category: 'electronics_smartphone_android',
     description: 'A striking cyber-mecha themed smartphone engineered for mobile entertainment, boasting a smooth high-refresh-rate display and optimized gaming performance.'
    },
    
    {
      prodName: 'iphone 16 pro max',
      prodId: '6',
      prodImg: 'https://s91bn0p1gn.ucarecd.net/e331b83a-8dd5-4263-b550-19b778a06830/-/preview/664x876/',
      price: 1700000.00,
      category: 'electronics_smartphone_iphone',
      description: 'Premium titanium build featuring a expansive Super Retina XDR display, dedicated Camera Control slider, and elite battery life tailored for heavy creators.'
    },
    
    {
      prodName: 'samsung galaxy S26 FE',
      prodId: '7',
      prodImg: 'https://s91bn0p1gn.ucarecd.net/62908150-1286-4057-9c4e-66dc33675b65/-/preview/527x400/',
      price: 1000000.00,
      category: 'electronics_smartphone_android',
      description: 'The perfect sweet spot delivering flagship-level Galaxy features, a rich dynamic AMOLED screen, and pro-grade lenses at a highly accessible price point.'
    },
    
    {
      prodName: 'redmagic 11 pro',
      prodId: '8',
      prodImg: 'https://s91bn0p1gn.ucarecd.net/3281d1cd-5490-4d36-a999-b49e842fc400/-/preview/553x507/',
      price: 850000.00,
      category: 'electronics_smartphone_android_gaming',
      description: 'A futuristic elite gaming device built with a transparent back, active internal cooling fans, and dedicated shoulder triggers for uninterrupted competitive play.'
    },
    
    {
      prodName: 'JBL flip 7 bluetooth speaker',
      prodId: '9',
      prodImg: 'https://s91bn0p1gn.ucarecd.net/aecf02eb-ee75-4700-a5ee-729fa31cbf88/-/preview/703x520/',
      price: 25000.00,
      category: 'electronics_speaker_sound',
      description: 'A rugged, waterproof portable speaker delivering surprisingly bold, room-filling sound with booming passive radiators in a compact cylindrical design.'
    },
    
    {
      prodName: 'JBL high bass headset',
      prodId: '10',
      prodImg: 'https://s91bn0p1gn.ucarecd.net/b41bc9f9-f308-41b7-8dca-4f2032426b88/-/preview/720x759/',
      price: 45000.00,
      category: 'electronics_headset_sound',
      description: 'Comfortable wireless on-ear headphones engineered with signature JBL Pure Bass sound, multi-point connectivity, and a lightweight, foldable frame.'
    }
  ]
}

let cartStore = JSON.parse(localStorage.getItem('cartStore'))||[]


const prodPageNavBtns = document.querySelectorAll(".pp_button")
const pageDesc = document.querySelector('.page_desc')
const pageDescs =['PRODUCTS', 'CART', 'ACCOUNT'] 
const productsPage = document.querySelector('.products_section')
const cartSection = document.querySelector('.cart_section')
const productViewPage = document.querySelector('.product_view_page')
const descNav = document.querySelector('.desc_nav')
const prodDesc = document.querySelector('.prod_view_desc')
const cartItemsHolder = document.querySelector('.cart_items_holder')
const cartBadge = document.querySelector('.badge_count')
const profilePage = document.querySelector('.profile_page')
const deleteAccBtn = document.querySelector('.delete_acc_btn')
const orderBtn = document.querySelector('.order_button');

prodPageNavBtns[0].classList.add('Active')

prodPageNavBtns.forEach((button, index)=>{
  button.addEventListener('click', ()=>{
    const ppBtns = document.querySelectorAll('.pp_button')
    ppBtns.forEach(btn =>{
      btn.classList.remove('Active')
    })
    
  button.classList.add('Active')
  pageDesc.textContent= pageDescs[index]
  })
})

prodPageNavBtns[1].addEventListener('click', ()=>{
  cartSection.classList.add('Open')
  displayCartItems()
  checkoutPrice()
  productViewPage.classList.remove('Open')
  profilePage.classList.remove('Open')
})
prodPageNavBtns[0].addEventListener('click', ()=>{
  cartSection.classList.remove('Open')
  productViewPage.classList.remove('Open')
  profilePage.classList.remove('Open')
})
prodPageNavBtns[2].addEventListener('click', ()=>{
  cartSection.classList.remove('Open')
  productViewPage.classList.remove('Open')
  profilePage.classList.add('Open')
  loadProfile()
})

descNav.addEventListener('click', ()=>{
  prodDesc.classList.toggle('Open')
})

window.addEventListener('DOMContentLoaded', ()=>{
  dataBase.products.forEach(product =>{
    const productCard = document.createElement('div')
    productCard.className = 'product_card'
    productCard.innerHTML = `
         <img class='product_image' alt=${product.prodName} data-id=${product.id} src=${product.prodImg} loading='lazy'></img>                    
                           
         <span class='product_name'>${product.prodName}</span>
         
         <span class='product_price'>${dataBase.currency} ${(product.price).toFixed(2)}</span>
         
         <div>
          <button data-id= '${product.prodId}' data-action='view' class='viewProductBtn'>View</button>
          
           <button data-id= '${product.prodId}' data-action='cart' class='addToCartBtn'>Add to <img src='assets/cart.svg' style='width: 20px; height: 20px; border: none;'></button>
         </div>
         
                             `;
    productsPage.appendChild(productCard)
  })
  updateCartBadge()
})

productsPage.addEventListener('click', (e)=>{
  
  const button =  e.target.closest('.addToCartBtn') || e.target.closest('.viewProductBtn')
  
  if(!button) return;
  
  const id = button.dataset.id
  const action = button.dataset.action
  
  if (action === 'cart') {
    addToCartLogic(id)
  } else {
    productViewPage.classList.add('Open')
    prodViewLogic(id)
  }
  
})


function prodViewLogic(id) {
  const prodName = document.querySelector('.prod_view_name')
  const prodPrice = document.querySelector('.prod_view_price')
  const prodDesc = document.querySelector('.prod_view_desc')
  const prodImg = document.querySelector('.prod_view_image')
  const btnHolder = document.querySelector('.btn_holder')
  
  const {products}= dataBase;
  
  const prodToView = products.find(product => product.prodId === id)
  
  prodImg.src = prodToView.prodImg;
  prodDesc.textContent = prodToView.description;
  prodPrice.textContent = `${dataBase.currency} ${prodToView.price}`;
  prodName.textContent = prodToView.prodName;
  
  const addToCartBtn = document.createElement('button')
  addToCartBtn.className =  'prod_view_cartBtn'
  addToCartBtn.innerHTML =`Add To <img src="assets/cart.svg" width="32px"/>`
  
  btnHolder.innerHTML=''
  btnHolder.appendChild(addToCartBtn)
  addToCartBtn.addEventListener('click', ()=>{
    addToCartLogic(id)
  })
  
}

function updateCartBadge() {
  if (cartStore.length === 0){
    cartBadge.classList.remove('Open')
    return
  }
  cartBadge.classList.add('Open')
  cartBadge.textContent = cartStore.length;
}

function addToCartLogic(id) {
  const {products} = dataBase;
  prodToAdd = products.find(product => product.prodId === id)
  existingItems = cartStore.find(item=>item.prodId===id)
  if(existingItems) return
  prodToAdd = {...prodToAdd, qty: 1}
  cartStore.push(prodToAdd)
  localStorage.setItem('cartStore', JSON.stringify(cartStore))
  updateCartBadge()
}

function displayCartItems() {
  cartItemsHolder.innerHTML =''
  cartStore.forEach(item =>{
    const itemCard = document.createElement('div')
    itemCard.className = 'cart_item_card'
    itemCard.innerHTML = `
      <div class='item_image_holder'>
         <button class='delete_item_btn' data-id='${item.prodId}' data-action='delete'>X</button>
         <img src='${item.prodImg}'>
      </div>
                
       <article class='cart_item_desc'>
          <h3 class='cart_item_name'>${item.prodName}</h3>
          <span class='cart_item_price'>${dataBase.currency} ${item.price}</span>
          <section class='item_quantity_nav'>
            <button class='item_quantity_decr_btn' data-id='${item.prodId}' data-action='decrease'>-</button>
            <span class='item_quantity' data-id='${item.prodId}'>${item.qty}</span>
            <button class='item_quantity_incr_btn' data-id='${item.prodId}' data-action='increase'>+</button>
          </section>
       </article>
                         
                          `
    cartItemsHolder.appendChild(itemCard)
  })
}

cartItemsHolder.addEventListener('click', (e)=>{
  const button = e.target.closest('.delete_item_btn')||e.target.closest('.item_quantity_decr_btn')||e.target.closest('.item_quantity_incr_btn')
  
  if (!button) return;
  const action = button.dataset.action
  const id = button.dataset.id
  
  if (action === 'delete') {
    e.target.closest('.cart_item_card').remove()
    deleteFromCart(id)
  } 
  else if (action === 'decrease') {
    updateItemQuantity('decrease',id)
  }
  else{
    updateItemQuantity('increase',id)
  }
})

function deleteFromCart(id){
  updatedCart = cartStore.filter(items => items.prodId !== id)
  localStorage.setItem('cartStore', JSON.stringify(updatedCart))
  cartStore = updatedCart
  updateCartBadge()
  checkoutPrice()
}

function updateItemQuantity(action,id) {
  cartStore = cartStore.map(item =>{
    if (item.qty===1 && action==='decrease') {
      checkoutPrice()
      return item
    }
    else if (item.prodId === id) {
      let newQty = action ==='increase'? item.qty+1: item.qty-1;
      checkoutPrice()
      return{...item, qty: newQty}
    }
    checkoutPrice()
    return item
  }) 
    cartStore = cartStore;
    localStorage.setItem('cartStore', JSON.stringify(cartStore))
    
    displayCartItems()
    checkoutPrice()
}

function checkoutPrice() {
  const checkoutPrice = cartStore.reduce((accumulator, current)=>{
     return accumulator += current.price*current.qty
  },0)
  const checkoutPriceEl = document.querySelector('.checkout_price')
  const totalProdPriceEl = document.querySelector('.total_prod_price')
  checkoutPriceEl.textContent=`${dataBase.currency} ${(checkoutPrice + 2500).toFixed(2)}`
  totalProdPriceEl.textContent=`${dataBase.currency} ${(checkoutPrice).toFixed(2)}`
  
  console.log(checkoutPrice)
}

function loadProfile() {
  const emailHolder = document.querySelector('.user_em_holder')
  const fnHolder = document.querySelector('.user_fn_holder')
  const lnHolder = document.querySelector('.user_ln_holder')
  const stHolder = document.querySelector('.user_st_holder')
  const ctyHolder = document.querySelector('.user_cty_holder')
  const activeUser = JSON.parse(localStorage.getItem('currentUser'))
  const greetingLine = document.querySelector('.greeting_line')
  console.log(activeUser)
  emailHolder.textContent= activeUser.email
  fnHolder.textContent = activeUser.FN
  lnHolder.textContent = activeUser.LN
  stHolder.textContent = activeUser.state
  ctyHolder.textContent = activeUser.city
  greetingLine.textContent = `👋hello  ${activeUser.FN}`
}

deleteAccBtn.addEventListener('click', ()=>{
  localStorage.removeItem('currentUser')
  localStorage.removeItem('personalData')
  window.location.href= 'index.html'
})
window.addEventListener('load', ()=>{
  if (JSON.parse(localStorage.getItem('currentUser'))=== null) {
    window.location.href = 'account.html'
  }
})



if (orderBtn) {
  orderBtn.addEventListener('click', () => {
    if (cartStore.length === 0) {
      alert("Your cart is empty! Add some products before ordering.");
      return;
    }

    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (user === null) {
      alert("User authentication failed. Please sign up again.");
      window.location.href = 'account.html';
      return;
    }
    
    let message = `*📦 NEW ORDER - UBUNTU KREATIONS*\n\n`;
    message += `*👤 Customer Details:*\n`;
    message += `• Name: ${user.FN} ${user.LN}\n`;
    message += `• Email: ${user.email}\n`;
    message += `• Location: ${user.city}, ${user.state} State, Nigeria\n\n`;

    message += `*🛒 Items Ordered:*\n`;
    
    let subtotal = 0;
    cartStore.forEach((item, index) => {
      const itemTotal = item.price * item.qty;
      subtotal += itemTotal;
      message += `${index + 1}. *${item.prodName}*\n   Qty: ${item.qty} x ₦${item.price.toLocaleString()}\n   Total: ₦${itemTotal.toLocaleString()}\n`;
    });

    const deliveryFee = 2500;
    const finalTotal = subtotal + deliveryFee;

    message += `\n*💰 Price Summary:*`;
    message += `\n• Items Subtotal: ₦${subtotal.toLocaleString()}`;
    message += `\n• Delivery Fee: ₦${deliveryFee.toLocaleString()}`;
    message += `\n• *Total Payable: ₦${finalTotal.toLocaleString()}*`;
    message += `\n\n_Payment Mode: Payment on Delivery_`;
    const encodedMessage = encodeURIComponent(message);

    const whatsAppUrl = `https://wa.me/${dataBase.countryCode}${dataBase.whatsAppNo}?text=${encodedMessage}`;

    window.open(whatsAppUrl, '_blank');
    
    localStorage.removeItem('cartStore');
    location.reload();
  });
}
