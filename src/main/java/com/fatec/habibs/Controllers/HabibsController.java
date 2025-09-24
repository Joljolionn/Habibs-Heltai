package com.fatec.habibs.Controllers;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HabibsController {
    
    @GetMapping(path = "/")
    public String home(){
        return "Homepage";
    }

    @GetMapping(path= "cardapio")
    public String cardapio(){
        return "Cardapio";
    }

    @GetMapping(path= "pedido")
    public String pedido(){
        return "Pedido";
    }
}
