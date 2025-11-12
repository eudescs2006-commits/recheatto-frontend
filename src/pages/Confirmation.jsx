import React from 'react'
export default function Confirmation(){
  return (
    <div className='max-w-3xl mx-auto text-center'>
      <h2 className='text-2xl mb-4'>Pedido enviado!</h2>
      <p>Seu pedido está no forno, dentro de instantes você será notificado. Obrigado!</p>
      <p className='mt-4 text-sm text-gray-400'>Você receberá confirmação via WhatsApp.</p>
    </div>
  )
}
