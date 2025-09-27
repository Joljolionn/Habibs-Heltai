package com.fatec.habibs.Controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

import com.fatec.habibs.Services.PizzaService;

@Controller
public class HabibsController {

    @Autowired
    PizzaService pizzaService;
    
    @GetMapping(path = "/")
    public String home(Model model){
        model.addAttribute("massas", pizzaService.getMassas());
        model.addAttribute("tamanhos", pizzaService.getTamanhos());
        model.addAttribute("molhos", pizzaService.getMolhos());
        model.addAttribute("coberturas", pizzaService.getCoberturas());
        return "homepage";
    }

    @GetMapping(path= "cardapio")
    public String cardapio(Model model){
        model.addAttribute("massas", pizzaService.getMassas());
        model.addAttribute("tamanhos", pizzaService.getTamanhos());
        model.addAttribute("molhos", pizzaService.getMolhos());
        model.addAttribute("coberturas", pizzaService.getCoberturas());
        return "cardapio";
    }

    @GetMapping(path= "pedido")
    public String pedido(Model model){
        model.addAttribute("massas", pizzaService.getMassas());
        model.addAttribute("tamanhos", pizzaService.getTamanhos());
        model.addAttribute("molhos", pizzaService.getMolhos());
        model.addAttribute("coberturas", pizzaService.getCoberturas());
        return "pedido";
    }
}
