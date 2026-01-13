import { useState } from "react";

export default function Contato() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [feedback, setFeedback] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (mensagem.length > 500) {
      setSuccess(false);
      setFeedback("A mensagem pode ter no máximo 500 caracteres");
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:5000/contato", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, email, mensagem }),
      });

      if (!response.ok) throw new Error();

      setSuccess(true);
      setFeedback("Contato enviado com sucesso!");

      setNome("");
      setEmail("");
      setMensagem("");
    } catch {
      setSuccess(false);
      setFeedback("Erro ao enviar contato");
    }
  }

  return (
    <div className="card shadow p-4" style={{ maxWidth: 500, width: "100%" }}>
      <h2 className="mb-4 text-center">Contato</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Nome</label>
          <input
            type="text"
            className="form-control"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Mensagem</label>
          <textarea
            className="form-control"
            rows="4"
            value={mensagem}
            onChange={(e) => setMensagem(e.target.value)}
            maxLength={500}
            required
          />
          <small className="text-muted">
            {mensagem.length}/500
          </small>
        </div>

        <button type="submit" className="btn btn-success w-100">
          Enviar
        </button>
      </form>

      {feedback && (
        <div
          className={`alert mt-3 ${
            success ? "alert-success" : "alert-danger"
          }`}
          role="alert"
        >
          {feedback}
        </div>
      )}
    </div>
  );
}
