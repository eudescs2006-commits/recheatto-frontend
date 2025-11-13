import React, { useState } from 'react';

export default function Order() {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [order, setOrder] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setLoading(true);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, address, order }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('✅ Seu pedido foi enviado com sucesso! 🍟');
        setName('');
        setAddress('');
        setOrder('');
      } else {
        setMessage(`❌ Erro: ${data.msg || 'Não foi possível enviar o pedido.'}`);
      }
    } catch (error) {
      setMessage('❌ Erro de conexão com o servidor. Verifique sua internet ou tente novamente mais tarde.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-yellow-100 p-4">
      <h1 className="text-3xl font-bold mb-4 text-yellow-800">🍔 Fazer Pedido</h1>

      <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-2xl p-6 w-full max-w-md">
        <label className="block mb-2 font-semibold text-yellow-700">Nome</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Seu nome"
          required
          className="w-full p-2 rounded border border-gray-300 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />

        <label className="block mt-4 mb-2 font-semibold text-yellow-700">Endereço</label>
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Rua, número e bairro"
          required
          className="w-full p-2 rounded border border-gray-300 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />

        <label className="block mt-4 mb-2 font-semibold text-yellow-700">Pedido</label>
        <textarea
          value={order}
          onChange={(e) => setOrder(e.target.value)}
          placeholder="Ex: Batata Tradicional, 2 Refrigerantes..."
          required
          className="w-full p-2 rounded border border-gray-300 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        ></textarea>

        <button
          type="submit"
          disabled={loading}
          className={`mt-4 w-full p-3 rounded-2xl font-bold text-white transition ${
            loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-yellow-500 hover:bg-yellow-600'
          }`}
        >
          {loading ? 'Enviando...' : 'Enviar Pedido'}
        </button>

        {message && (
          <p className="mt-4 text-center font-medium text-yellow-800">{message}</p>
        )}
      </form>
    </div>
  );
}

