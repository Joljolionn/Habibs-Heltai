package com.fatec.habibs.Domain;

public class OpcaoPizza {

    private String chave;
    private String nomeExibicao;
    private Double preco;

    public OpcaoPizza(String chave, String nomeExibicao, Double preco){
        this.chave = chave;
        this.nomeExibicao = nomeExibicao;
        this.preco = preco;
    }

	public String getChave() {
		return chave;
	}

	public String getNomeExibicao() {
		return nomeExibicao;
	}

	public Double getPreco() {
		return preco;
	}
}
