import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Benefits from './components/Benefits'
import Gallery from './components/Gallery'
import How from './components/How'
import Reviews from './components/Reviews'
import Flavors from './components/Flavors'
import FAQ from './components/FAQ'
import Offer from './components/Offer'
import Footer from './components/Footer'
import OrderModal from './components/OrderModal'
import Cart from './components/Cart'

function useAppViewModel(){
  const [open,setOpen] = React.useState(false)
  const [cartOpen,setCartOpen] = React.useState(false)
  const [cartItems,setCartItems] = React.useState({})
  return {
    open,
    openOrder:()=>setOpen(true),
    closeOrder:()=>setOpen(false)
    ,cartOpen, openCart:()=>setCartOpen(true), closeCart:()=>setCartOpen(false), cartItems, setCartItems
  }
}

export default function App(){
  const vm = useAppViewModel()
  const handleAdd = (product)=>{
    // product contains id, name, price
    vm.setCartItems(prev=>{
      const id = product.id
      const existing = prev[id]
      if(existing) return {...prev,[id]:{...existing,qty:existing.qty+1}}
      return {...prev,[id]:{name:product.name,price:product.price,qty:1}}
    })
    vm.openCart()
  }

  return (
    <div>
      <Header onOpenOrder={vm.openOrder} />
      <div style={{position:'fixed',right:16,top:16,zIndex:70}}>
        <button className="cartBtn" onClick={vm.openCart} aria-label="Abrir carrinho" style={{background:'transparent',border:0,cursor:'pointer'}}>
          <span style={{background:'#ff6b6b',color:'white',padding:'8px 12px',borderRadius:12}}>Carrinho</span>
          <span style={{marginLeft:8,fontWeight:700}}>{Object.values(vm.cartItems).reduce((s,i)=>s+i.qty,0)}</span>
        </button>
      </div>
      <Hero onOpenOrder={vm.openOrder} />
      <Benefits />
      <Gallery />
      <How />
      <Reviews />
      <Offer onAdd={handleAdd} />
      <Flavors />
      <FAQ />
      <section className="container section">
        <h3>Encomende agora</h3>
        <p>Faça uma simulação rápida antes de confirmar sua encomenda.</p>
        <button className="btn-primary" onClick={vm.openOrder} style={{background:'var(--primary)',border:0,padding:'12px 20px',borderRadius:14,fontWeight:700,cursor:'pointer'}}>Quero experimentar</button>
      </section>
      <Footer />
      {vm.open && <OrderModal onClose={vm.closeOrder} />}
      {vm.cartOpen && <Cart initialItems={vm.cartItems} onClose={vm.closeCart} />}
    </div>
  )
}
