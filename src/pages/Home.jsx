import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div className='max-w-3xl mx-auto'>
      <section className='text-center py-10'>
        <h2 className='text-3xl mb-2'>Batatas recheadas & mais</h2>
        <p className='text-gray-400 mb-6'>Delivery rápido. Feito com carinho.</p>
        <Link to='/order' className='px-6 py-3 rounded bg-gold text-black font-bold'>Fazer pedido</Link>
      </section>
      <section>
        <h3 className='text-2xl mb-4'>Como funciona</h3>
        <ol className='list-decimal pl-5 text-gray-400'>
          <li>Escolha seu item no cardápio</li>
          <li>Preencha seu nome e endereço</li>
          <li>Escolha pagamento (Pix)</li>
          <li>Receba confirmação no WhatsApp</li>
        </ol>
      </section>
    </div>
  )
}
