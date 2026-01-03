package ma.houssam.ebank.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

/**
 * Controller pour gérer le routing SPA (Single Page Application)
 * Redirige toutes les routes non-API vers index.html
 * pour permettre à React Router de gérer la navigation
 */
@Controller
public class SpaController {

    /**
     * Redirige toutes les requêtes (sauf /api/*) vers index.html
     * Cela permet à React Router de gérer le routing côté client
     */
    @GetMapping(value = {"/{path:^(?!api).*}/**", "/"})
    public String forward() {
        return "forward:/index.html";
    }
}
