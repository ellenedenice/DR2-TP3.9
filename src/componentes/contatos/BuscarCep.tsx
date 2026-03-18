import { useState } from "react";
import "./BuscarCep.css";
import Endereco from "./Endereco";

type EnderecoType = {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  localidade: string;
  uf: string;
};

export default function BuscarCep() {
  const [cep, setCep] = useState("");
  const [endereco, setEndereco] = useState<EnderecoType | null>(null);
  const [erro, setErro] = useState("");

  async function consultarCep() {
    const cepLimpo = cep.replace(/\D/g, "");

    if (cepLimpo.length !== 8) {
      setErro("Digite um CEP válido com 8 números.");
      setEndereco(null);
      return;
    }

    try {
      setErro("");

      const resposta = await fetch(
        `https://viacep.com.br/ws/${cepLimpo}/json/`
      );
      const dados = await resposta.json();

      if (dados.erro) {
        setErro("CEP não encontrado.");
        setEndereco(null);
        return;
      }

      setEndereco(dados);
    } catch {
      setErro("Não foi possível consultar o CEP.");
      setEndereco(null);
    }
  }

  return (
    <div className="fundo-cep">
      <div className="area-cep">
        <div className="caixa-busca">
          <span className="badge-cep">Consulta de CEP</span>
          <h1>Buscar endereço</h1>
          <p>Digite um CEP abaixo para consultar os dados no ViaCEP.</p>

          <div className="linha-busca">
            <input
              type="text"
              placeholder="Digite o CEP"
              value={cep}
              onChange={(e) => setCep(e.target.value)}
            />
            <button onClick={consultarCep}>Buscar</button>
          </div>

          {erro && <p className="mensagem-erro">{erro}</p>}
        </div>

        {endereco && <Endereco endereco={endereco} />}
      </div>
    </div>
  );
}
