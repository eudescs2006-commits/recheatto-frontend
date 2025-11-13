import React, { useState } from "react";

export default function Order() {
  const [nome, setNome] = useState("");
  const [endereco, setEndereco] = useState("");
  const [pedido, setPedido] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");

  const enviarPedido = async () => {
    setErro("");
    setMensagem("");

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/pedido`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nome,
          endereco,
          pedido,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMensagem("✅ Seu pedido foi enviado com sucesso!");
      } else {
        setErro(data.msg || "❌ Erro ao enviar pedido. Tente novamente.");
      }
    } catch (err) {
      console.error(err);
      setErro("❌ Erro de conexão com o servidor. Verifique sua internet ou tente novamente mais tarde.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-4">Fazer Pedido</h1>

      <input
        className="border p-2 rounded mb-2 w-full max-w-sm"
        type="text"
        placeholder="Seu nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />

      <input
        className="border p-2 rounded mb-2 w-full max-w-sm"
        type="text"
        placeholder="Endereço"
        value={endereco}
        onChange={(e) => setEndereco(e.target.value)}
      />

      <textarea
        className="border p-2 rounded mb-2 w-full max-w-sm"
        placeholder="Detalhes do pedido"
        value={pedido}
        onChange={(e) => setPedido(e.target.value)}
      />

      <button
        onClick={enviarPedido}
        className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition-all"
      >
        Enviar pedido
      </button>

      {mensagem && <p className="text-green-600 mt-3">{mensagem}</p>}
      {erro && <p className="text-red-600 mt-3">{erro}</p>}
    </div>
  );
}
