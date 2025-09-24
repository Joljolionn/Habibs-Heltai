package com.fatec.habibs.Controllers;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HabibsController {
    
    @GetMapping(path = "/")
    public String home(){
        return "homepage";
    }

    @GetMapping(path= "cardapio")
    public String cardapio(){
        return "cardapio";
    }

    @GetMapping(path= "pedido")
    public String pedido(){
        return "pedido";
    }
}
