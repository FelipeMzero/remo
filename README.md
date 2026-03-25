# Redesign do Portal da Prefeitura de Oriximiná
## Baseado nas 10 Leis da Simplicidade de John Maeda

Este projeto é um redesign do portal da [Prefeitura Municipal de Oriximiná](https://www.oriximina.pa.gov.br/) focado em melhorar a usabilidade, performance e estética, aplicando rigorosamente as **10 Leis da Simplicidade** de John Maeda.

Aqui documentamos como cada lei foi aplicada no desenvolvimento da nova interface:

### 1. Reduzir (A forma mais simples de alcançar a simplicidade é através de uma redução ponderada)
* **Header Simplificado:** Reduzimos as originais 3 camadas densas de menu para apenas 1 camada clara e objetiva com os links mais essenciais e botões de ação (Transparência, Busca, Menu Mobile).
* **Foco no Essencial:** Removemos o excesso de informações redundantes no texto (ex: repetição de "Prefeitura Municipal Oriximiná" ao lado da logo, que já contém o texto) e focamos na claridade visual.

### 2. Organizar (A organização faz com que um sistema de muitos pareça de poucos)
* **Arquitetura da Informação:** O site foi reorganizado em seções modulares e bem delimitadas: Hero Slider (Destaques), Serviços, Notícias, Acesso à Informação e Transparência.
* **Grid de Serviços:** Transformamos uma longa lista de links de serviços em um elegante e organizado sistema de cards com ícones, facilitando a localização visual (ex: IPTU, Alvará, Contracheque).

### 3. Tempo (A economia de tempo faz com que algo pareça mais simples)
* **Performance e Velocidade:** O site agora é totalmente construído em HTML semántico e Vanilla CSS. Eliminamos a dependência pesada de plugins do WordPress que retardavam o carregamento.
* **Acesso Rápido:** Colocamos os serviços mais procurados diretamente na homepage, exigindo menos cliques. O botão para o "Portal da Transparência" foi elevado ao menu principal para acesso instantâneo.

### 4. Aprender (O conhecimento torna tudo mais simples)
* **Navegação Intuitiva:** Categorias padronizadas e menus dropdown simples ("Prefeitura", "O Município", "Secretarias") que indicam exatamente o que agrupam.
* **Padrões Visuais Claros:** Elementos clicáveis têm um estado visual claro (hover com cor `primary` e leve `translateY`), ensinando o usuário sem exigir leitura de instruções. O ícone de lupa sempre representa busca, o "hamburger" sempre representa menu mobile.

### 5. Diferenças (A simplicidade e a complexidade precisam uma da outra)
* **Contraste Visual e Hierarquia:** Utilizamos alto contraste deliberado. Fundos claros (`var(--white)`, `var(--gray-50)`) para áreas de conteúdo detalhado, e fundos muito escuros (`var(--gray-900)`, `--primary-dark`) para o Hero e o Footer, criando zonas claras de diferença visual.
* **Micro-animações:** O dinamismo sutil do "scroll reveal" e das animações de hover quebram a estática da página (complexidade contida) enquanto facilitam a digestão do layout (simplicidade geral).

### 6. Contexto (Aquilo que está na periferia da simplicidade definitivamente não é periférico)
* **Design Responsivo:** A experiência flui do mobile ao desktop sem quebrar o contexto. No mobile, a navegação inteira se dobra educadamente em uma cortina lateral (Offcanvas menu) e volta a abrir no desktop.
* **Abertura/Espaço (White Space):** Ampliado e protegido. O uso substancial de margens e preenchimentos (`padding: var(--space-20) 0`) ao redor das seções previne que o usuário seja sobrecarregado pela informação, guiando o olho.

### 7. Emoção (Mais emoção é melhor do que menos emoção)
* **Design "Premium" e Institucional:** Em vez do visual comum "caixa neutra" do portal antigo, usamos vidro fosco (glassmorphism no header), gradientes suaves na cor primária da prefeitura (azul corporativo) e bordas generosas (`border-radius`), criando um ambiente que evoca confiança, modernidade e cuidado institucional.
* **Tipografia:** Troca da fonte padrão pela fonte moderna **Inter**, que é limpa, geométrica e amigável.

### 8. Confiança (Nós confiamos na simplicidade)
* **Acessibilidade:** Mantivemos o foco em alto contraste de leitura, hierarquia clara do `<h1>` ao `<h3>`, e links descritivos para garantir que todos os munícipes tenham acesso e sintam-se respeitados pela plataforma.
* **Fonte Original de Dados:** Para evitar links quebrados ou imagens defasadas, o redesign foi construído "linkando" diretamente os assets e caminhos vitais do CMS original online (`wp-content/uploads/`), garantindo que a informação seja idêntica à fonte de verdade da prefeitura.

### 9. Fracasso (Algumas coisas nunca poderão ser simples)
* **Gerenciamento da Carga Burocrática:** Entendemos que um portal do governo deve conter obrigatoriamente muitos links devido à "Lei de Acesso à Informação" (Decretos, Portarias, Licitações). Em vez de tentar esconder isso, criamos o bloco **Acesso à Informação** como um utilitário franco: com títulos diretos e ícones representativos, abraçamos a complexidade burocrática dando-lhe uma interface limpa.

### 10. A Regra Única (A simplicidade consiste em subtrair o óbvio e adicionar o significativo)
* O redesign subtraiu a poluição de frameworks genéricos antigos, duplicidades no cabeçalho e ruído de blocos laterais amontoados.
* Adicionou o componente significativo: Uma experiência desenhada em torno da "tarefa" do munícipe (como achar um serviço rapidamente, como ler a última notícia), envelopada em uma marca institucional bonita e fluida.

---

## Detalhes Técnicos

* Arquitetura em componentes HTML estáticos para prototipagem.
* **CSS Custom Properties** cobrindo espaçamento (`--space-*`), paleta (`--primary-*`, `--gray-*`) e tipografia.
* **Micro-Animações** criadas com a API `IntersectionObserver` em Javascript vanilla para alta performance, pouca complexidade e grande impacto visual.
