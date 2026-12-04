import React, {useState, useMemo} from 'react'
import styles from './Cart.module.css'

export default function Cart({initialItems={}, onClose}){
  // internal state for items: {id:{name,price,qty}}
  const [items, setItems] = useState(initialItems)

  const totalCount = useMemo(()=>Object.values(items).reduce((s,i)=>s+i.qty,0),[items])
  const total = useMemo(()=>Object.values(items).reduce((s,i)=>s + i.qty * i.price,0),[items])

  const updateQty = (id,delta)=>{
    setItems(prev=>{
      const cur = prev[id]
      if(!cur) return prev
      const nextQty = cur.qty + delta
      if(nextQty<=0){
        const copy = {...prev}
        delete copy[id]
        return copy
      }
      return {...prev,[id]:{...cur,qty:nextQty}}
    })
  }

  const remove = id=> setItems(prev=>{const copy={...prev};delete copy[id];return copy})

  const checkout = ()=>{
    if(totalCount===0) return alert('Seu carrinho está vazio.')
    if(confirm(`Confirmar pedido de ${totalCount} caixas — total R$ ${total.toFixed(2)}?`)){
      alert('Pedido simulado recebido! Obrigado 🙂')
      setItems({})
      onClose?.()
    }
  }

  return (
    <div>
      <div className={styles.overlay} onClick={onClose} aria-hidden />
      <aside className={styles.drawer} role="dialog" aria-label="Carrinho de pedidos">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <h3>Carrinho</h3>
          <button onClick={onClose} aria-label="Fechar">×</button>
        </div>

        {totalCount===0 ? (
          <div className={styles.empty}>Seu carrinho está vazio</div>
        ) : (
          <div>
            {Object.entries(items).map(([id,it])=> (
              <div className={styles.item} key={id}>
                <div>
                  <div style={{fontWeight:700}}>{it.name}</div>
                  <div style={{color:'#6b6b6b'}}>R$ {it.price.toFixed(2)}</div>
                </div>
                <div className={styles.controls}>
                  <button className={styles.qtyBtn} onClick={()=>updateQty(id,-1)} aria-label={`Diminuir ${it.name}`}>-</button>
                  <div>{it.qty}</div>
                  <button className={styles.qtyBtn} onClick={()=>updateQty(id,1)} aria-label={`Aumentar ${it.name}`}>+</button>
                  <button onClick={()=>remove(id)} aria-label={`Remover ${it.name}`} style={{marginLeft:8}}>Remover</button>
                </div>
              </div>
            ))}
            <div className={styles.total}>Total ({totalCount} caixas): R$ {total.toFixed(2)}</div>
            <button className={styles.checkout} onClick={checkout}>Finalizar pedido</button>
          </div>
        )}
      </aside>
    </div>
  )
}
