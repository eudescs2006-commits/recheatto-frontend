import React, { useState } from "react";

export default function Order() {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [order, setOrder] = useState("");
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/pedido`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nome: name, endereco: address, pedido: order }),
      });

      if (response.ok) {
        setStatus("success");
        setName("");
        setAddress("");
        setOrder("");
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Erro ao enviar:", error);
      setStatus("error");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-yellow-100 p-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 max-w-md w-full border border-yellow-300">
        <h1 className="text-3xl font-bold text-center mb-6 text-yellow-800">
          🍔 Fazer Pedido
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-semibold text-yellow-800 mb-1">
              Nome
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full border border-yellow-400 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 bg-white text-black"
            />
          </div>

          <div>
            <label className="block font-semibold text-yellow-800 mb-1">
              Endereço
            </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
              className="w-full border border-yellow-400 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 bg-white text-black"
            />
          </div>

          <div>
            <label className="block font-semibold text-yellow-800 mb-1">
              Pedido
            </label>
            <textarea
              value={order}
              onChange={(e) => setOrder(e.target.value)}
              required
              className="w-full border border-yellow-400 rounded-lg p-2 h-24 resize-none focus:outline-none focus:ring-2 focus:ring-yellow-500 bg-white text-black"
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full bg-yellow-400 text-white font-bold py-3 rounded-lg hover:bg-yellow-500 transition-colors"
          >
            {status === "loading" ? "Enviando..." : "Enviar Pedido"}
          </button>
        </form>

        {status === "success" && (
          <p className="text-green-600 text-center mt-4 font-semibold">
            ✅ Pedido enviado com sucesso!
          </p>
        )}
        {status === "error" && (
          <p className="text-red-600 text-center mt-4 font-semibold">
            ❌ Erro de conexão com o servidor. Verifique sua internet ou tente novamente mais tarde.
          </p>
        )}
      </div>
    </div>
  );
}
