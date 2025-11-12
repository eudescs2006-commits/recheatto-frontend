import React, {useState, useEffect} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const API = import.meta.env.VITE_API_URL || 'https://recheatto-backend.onrender.com'

export default function Order(){
  const response = await fetch(`${import.meta.env.VITE_API_URL}/pedido`, { ... })
  const [products, setProducts] = useState([])
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [selected, setSelected] = useState(null)
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  useEffect(()=>{
    axios.get(`${API}/menu`)
      .then(r=>setProducts(r.data))
      .catch(()=>{
        setProducts([
          { id:'p1', name:'Batata Tradicional', description:'Carne, queijo e bacon', price:19.9 },
          { id:'p2', name:'Batata Vegetariana', description:'Legumes e requeijão', price:17.5 }
        ])
      })
  },[])

  const handleOrder = async ()=>{
    if(!name || !address || !selected){ setMessage('Preencha nome, endereço e escolha um item'); return }
    const order = {
      customer: { name, address },
      items: [{ id: selected.id, price: selected.price, qty:1 }],
      regionName: 'Região',
      paymentMethod: 'PIX'
    }
    try{
      await axios.post(`${API}/orders`, order)
      navigate('/confirmation')
    }catch(err){
      setMessage('Erro ao enviar pedido. Tente novamente.')
    }
  }

  return (
    <div className='max-w-3xl mx-auto'>
      <h2 className='text-2xl mb-4'>Fazer Pedido</h2>
      <input value={name} onChange={e=>setName(e.target.value)} placeholder='Seu nome' className='w-full p-3 mb-3 rounded bg-gray-900' />
      <input value={address} onChange={e=>setAddress(e.target.value)} placeholder='Endereço' className='w-full p-3 mb-3 rounded bg-gray-900' />
      <div className='grid gap-3 mb-4'>
        {products.map(p=>(
          <div key={p.id} className={`p-3 rounded bg-gray-900 ${selected && selected.id===p.id ? 'ring-2 ring-gold' : ''}`} onClick={()=>setSelected(p)}>
            <div className='flex justify-between'><strong>{p.name}</strong><span>R$ {p.price.toFixed(2)}</span></div>
            <p className='text-sm text-gray-400'>{p.description}</p>
          </div>
        ))}
      </div>
      <button onClick={handleOrder} className='px-5 py-3 bg-gold text-black font-bold rounded'>Enviar pedido</button>
      {message && <p className='mt-4'>{message}</p>}
    </div>
  )
}
