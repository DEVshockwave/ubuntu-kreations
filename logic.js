const dataBase = {
  currency: '₦',
  whatsAppNo: 9025401125,
  countryCode: 234,
  
  products: [
    {
      prodName: 'iphone 17 pro max',
      prodId: 1,
      prodImg: 'https://s91bn0p1gn.ucarecd.net/72b8564e-66d9-44ea-a314-f6e4611ddb1b/-/preview/452x543/',
      price: 2570000.00,
      category: 'electronics_smartphone_iphone',
      description: 'The ultimate powerhouse featuring the latest cutting-edge Apple silicon, an advanced pro-grade camera system with unprecedented zoom capabilities, and a breathtaking high-refresh-rate display.'
    },
    
    {
      prodName: 'iphone 17 air',
      prodId: 2,
      prodImg: 'https://s91bn0p1gn.ucarecd.net/121816c7-da90-4d3a-8fe5-0090c914d93a/-/preview/535x559/',
      price: 750000.00,
      category: 'electronics_smartphone_iphone',
      description: 'An ultra-slim, lightweight revolution in smartphone design. Fuses premium modern elegance with essential high-end performance for a sleek, lightweight experience.'
    },
    
    {
      prodName: 'samsung galaxy S26 ultra',
      prodId: 3,
      prodImg: 'https://s91bn0p1gn.ucarecd.net/c2e990a4-0b4d-4b79-a467-b52a642c9db7/-/preview/584x596/',
      price: 2600000.00,
      category: 'electronics_smartphone_android',
      description: 'Unleash peak Android productivity with an integrated S Pen, a legendary 200MP quadruple camera array, and unmatched AI-driven multitasking power.'
    },
    
    {
      prodName: 'itel star 100 powerbank',
      prodId: 4,
      prodImg: 'https://s91bn0p1gn.ucarecd.net/c3183abe-ad0f-4235-b37a-1573e31fb9ed/-/preview/720x586/',
      price: 10000.00,
      category: 'electronics_powerbank',
      description: 'A super-slim, pocket-friendly 10,000mAh backup battery featuring multi-layered security protection, alongside convenient dual input and output ports for efficient daily charging.'
    },
    
    {
     prodName: 'infinix GT20 pro',
     prodId: 5,
     prodImg: 'https://s91bn0p1gn.ucarecd.net/3a77856e-0cc3-45d3-94a6-fd5c7adbb1a1/-/preview/528x683/',
     price: 600000.00,
     category: 'electronics_smartphone_android',
     description: 'A striking cyber-mecha themed smartphone engineered for mobile entertainment, boasting a smooth high-refresh-rate display and optimized gaming performance.'
    },
    
    {
      prodName: 'iphone 16 pro max',
      prodId: 6,
      prodImg: 'https://s91bn0p1gn.ucarecd.net/e331b83a-8dd5-4263-b550-19b778a06830/-/preview/664x876/',
      price: 1700000.00,
      category: 'electronics_smartphone_iphone',
      description: 'Premium titanium build featuring a expansive Super Retina XDR display, dedicated Camera Control slider, and elite battery life tailored for heavy creators.'
    },
    
    {
      prodName: 'samsung galaxy S26 FE',
      prodId: 7,
      prodImg: 'https://s91bn0p1gn.ucarecd.net/62908150-1286-4057-9c4e-66dc33675b65/-/preview/527x400/',
      price: 1000000.00,
      category: 'electronics_smartphone_android',
      description: 'The perfect sweet spot delivering flagship-level Galaxy features, a rich dynamic AMOLED screen, and pro-grade lenses at a highly accessible price point.'
    },
    
    {
      prodName: 'redmagic 11 pro',
      prodId: 8,
      prodImg: 'https://s91bn0p1gn.ucarecd.net/3281d1cd-5490-4d36-a999-b49e842fc400/-/preview/553x507/',
      price: 850000.00,
      category: 'electronics_smartphone_android_gaming',
      description: 'A futuristic elite gaming device built with a transparent back, active internal cooling fans, and dedicated shoulder triggers for uninterrupted competitive play.'
    },
    
    {
      prodName: 'JBL flip 7 bluetooth speaker',
      prodId: 9,
      prodImg: 'https://s91bn0p1gn.ucarecd.net/aecf02eb-ee75-4700-a5ee-729fa31cbf88/-/preview/703x520/',
      price: 25000.00,
      category: 'electronics_speaker_sound',
      description: 'A rugged, waterproof portable speaker delivering surprisingly bold, room-filling sound with booming passive radiators in a compact cylindrical design.'
    },
    
    {
      prodName: 'JBL high bass headset',
      prodId: 10,
      prodImg: 'https://s91bn0p1gn.ucarecd.net/b41bc9f9-f308-41b7-8dca-4f2032426b88/-/preview/720x759/',
      price: 45000.00,
      category: 'electronics_headset_sound',
      description: 'Comfortable wireless on-ear headphones engineered with signature JBL Pure Bass sound, multi-point connectivity, and a lightweight, foldable frame.'
    }
  ]
}


const prodPageNavBtns = document.querySelectorAll(".pp_button")
const pageDesc = document.querySelector('.page_desc')
const pageDescs =['PRODUCTS', 'CART', 'ACCOUNT'] 
const productsPage = document.querySelector('.products_section')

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

window.addEventListener('DOMContentLoaded', ()=>{
  dataBase.products.forEach(product =>{
    const productCard = document.createElement('div')
    productCard.className = 'product_card'
    productCard.innerHTML = `
         <img class='product_image' alt=${product.prodName} data-id=${product.id} src=${product.prodImg} loading='lazy'></img>                    
                           
         <span class='product_name'>${product.prodName}</span>
         
         <span class='product_price'>${dataBase.currency} ${(product.price).toFixed(2)}</span>
         
         <div>
          <button data-id=${product.id} class='viewProductBtn'>View</button>
          
           <button data-id=${product.id} class='addToCartBtn'>Add to <img src='assets/cart.svg' style='width: 20px; height: 20px; border: none;'></button>
         </div>
         
                             `;
    productsPage.appendChild(productCard)
  })
})