import "./Endereco.css";

type Props = {
  endereco: {
    cep: string;
    logradouro: string;
    complemento: string;
    bairro: string;
    localidade: string;
    uf: string;
  };
};

export default function Endereco({ endereco }: Props) {
  return (
    <div className="card-endereco">
      <span className="tag-endereco">Endereço</span>

      <h2>{endereco.logradouro || "Endereço não encontrado"}</h2>

      <div className="item-endereco">
        <p className="titulo-item">CEP</p>
        <p className="valor-item">{endereco.cep}</p>
      </div>

      <div className="item-endereco">
        <p className="titulo-item">Bairro</p>
        <p className="valor-item">{endereco.bairro || "Não informado"}</p>
      </div>

      <div className="item-endereco">
        <p className="titulo-item">Cidade</p>
        <p className="valor-item">{endereco.localidade}</p>
      </div>

      <div className="item-endereco">
        <p className="titulo-item">UF</p>
        <p className="valor-item">{endereco.uf}</p>
      </div>
    </div>
  );
}
