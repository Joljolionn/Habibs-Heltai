package com.fatec.habibs.Services;

import org.springframework.stereotype.Service;
import com.fatec.habibs.Domain.OpcaoPizza;

import java.util.Arrays;
import java.util.List;

@Service
public class PizzaService {

    public List<OpcaoPizza> getMassas() {
        return Arrays.asList(
            new OpcaoPizza("normal", "Normal", 1.0),
            new OpcaoPizza("crocante", "Crocante", 4.0),
            new OpcaoPizza("recheada", "Recheada", 6.0),
            new OpcaoPizza("sem_borda", "Sem Borda", -2.0)
        );
    }

    public List<OpcaoPizza> getTamanhos() {
        return Arrays.asList(
            new OpcaoPizza("pequena", "Pequena", 20.0),
            new OpcaoPizza("media", "Média", 30.0),
            new OpcaoPizza("grande", "Grande", 40.0)
        );
    }

    public List<OpcaoPizza> getMolhos() {
        return Arrays.asList(
            new OpcaoPizza("tomate", "Tomate", 0.0),
            new OpcaoPizza("branco", "Branco", 3.0),
            new OpcaoPizza("barbecue", "Barbecue", 4.0),
            new OpcaoPizza("sem_molho", "Sem Molho", -1.0)
        );
    }

    public List<OpcaoPizza> getCoberturas() {
        return Arrays.asList(
            new OpcaoPizza("queijo", "Queijo", 5.0),
            new OpcaoPizza("calabresa", "Calabresa", 5.0),
            new OpcaoPizza("frango", "Frango", 6.0),
            new OpcaoPizza("portuguesa", "Portuguesa", 7.0),
            new OpcaoPizza("napolitana", "Napolitana", 7.0),
            new OpcaoPizza("atum", "Atum", 8.0)
        );
    }
}
