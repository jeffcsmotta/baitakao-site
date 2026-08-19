/**
 * BaitaKão Lanches & Restaurante - Caxias do Sul (Desde 1972)
 * Advanced Product Customization Engine & WhatsApp Direct Ordering
 */

// Phone number for order routing (BaitaKão official WhatsApp)
const WHATSAPP_PHONE = '5554991122827'; 

// Catalog Data with Multi-Level Customizations (Tamanhos, Combos, Adicionais, Molhos)
const PRODUCTS = [
    // === XIS TRADICIONAIS E ESPECIAIS ===
    {
        id: 'xis-1',
        name: 'Xis BaitaKão Especial',
        category: 'xis',
        desc: 'O carro-chefe da casa! Pão artesanal prensado na chapa, hambúrguer especial, queijo derretido, presunto, ovo, bacon crocante, milho, ervilha, tomate e a maionese secreta BaitaKão.',
        badge: 'Mais Pedido',
        rating: '5.0',
        img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Inteiro (Padrão)', price: 38.00 },
            { name: 'Júnior', price: 30.00 }
        ],
        hasCombos: true,
        hasAdicionais: true,
        hasMolhos: true
    },
    {
        id: 'xis-2',
        name: 'Xis Filé Mignon Nobre',
        category: 'xis',
        desc: 'Pão prensado crocante, generosas iscas de filé mignon grelhadas na chapa com tempero especial, queijo duplo derretido, ovo, maionese caseira e salada fresca.',
        badge: 'Filé Nobre',
        rating: '5.0',
        img: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Inteiro (Padrão)', price: 44.00 },
            { name: 'Júnior', price: 36.00 }
        ],
        hasCombos: true,
        hasAdicionais: true,
        hasMolhos: true
    },
    {
        id: 'xis-3',
        name: 'Xis Salada Tradicional',
        category: 'xis',
        desc: 'O clássico da casa! Pão prensado, hambúrguer de carne bovina selecionada ou frango, presunto, queijo muçarela derretido, alface fresca, tomate e maionese artesanal.',
        badge: 'Clássico',
        rating: '4.8',
        img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Inteiro (Padrão)', price: 25.00 },
            { name: 'Júnior', price: 20.00 }
        ],
        hasCombos: true,
        hasAdicionais: true,
        hasMolhos: true
    },
    {
        id: 'xis-4',
        name: 'Xis Bacon Crocante',
        category: 'xis',
        desc: 'Pão prensado na chapa, hambúrguer artesanal, fartura de tiras de bacon douradas e crocantes, presunto, queijo derretido, alface americana, tomate e maionese especial.',
        badge: 'Favorito',
        rating: '4.9',
        img: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Inteiro (Padrão)', price: 29.00 },
            { name: 'Júnior', price: 24.00 }
        ],
        hasCombos: true,
        hasAdicionais: true,
        hasMolhos: true
    },
    {
        id: 'xis-5',
        name: 'Xis Coração de Frango',
        category: 'xis',
        desc: 'Pão prensado na chapa, fartura de coração de frango selecionado e marinado ao molho de alho e ervas, queijo muçarela, ovo, milho, ervilha e maionese da casa.',
        badge: 'Tradição da Casa',
        rating: '4.9',
        img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Inteiro (Padrão)', price: 32.00 },
            { name: 'Júnior', price: 26.00 }
        ],
        hasCombos: true,
        hasAdicionais: true,
        hasMolhos: true
    },
    {
        id: 'xis-6',
        name: 'Xis Tudo BaitaKão',
        category: 'xis',
        desc: 'O gigante dos gigantes! Hambúrguer artesanal, bacon crocante, calabresa acebolada, ovos, presunto, queijo duplo derretido, milho, ervilha, alface, tomate e maionese.',
        badge: 'Completo',
        rating: '5.0',
        img: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Inteiro (Padrão)', price: 38.00 },
            { name: 'Júnior', price: 32.00 }
        ],
        hasCombos: true,
        hasAdicionais: true,
        hasMolhos: true
    },
    {
        id: 'xis-7',
        name: 'Xis Vegetariano',
        category: 'xis',
        desc: 'Pão prensado macio, hambúrguer artesanal de grão-de-bico, queijo coalho grelhado na chapa, milho, ervilha, alface, tomate fresco e maionese da casa.',
        badge: 'Veggie',
        rating: '4.8',
        img: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Inteiro (Padrão)', price: 28.00 },
            { name: 'Júnior', price: 23.00 }
        ],
        hasCombos: true,
        hasAdicionais: true,
        hasMolhos: true
    },

    // === HAMBÚRGUERES GOURMET (COM FRITAS) ===
    {
        id: 'burger-1',
        name: 'Baita Clássico Gourmet',
        category: 'burgers',
        desc: 'Pão brioche selado na manteiga, blend bovino artesanal 180g, queijo prato derretido, cebola caramelizada, alface americana, tomate e maionese da casa. Acompanha batata frita rústica (150g).',
        badge: 'C/ Fritas Rústicas',
        rating: '4.9',
        img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Padrão (180g) c/ Fritas', price: 32.00 },
            { name: 'Duplo Blend (360g) c/ Fritas', price: 44.00 }
        ],
        hasCombos: true,
        hasAdicionais: true,
        hasMolhos: true
    },
    {
        id: 'burger-2',
        name: 'Baita Bacon Cheddar Supreme',
        category: 'burgers',
        desc: 'Pão brioche, blend 180g, cheddar cremoso fundido, tiras de bacon crocante, cebola roxa grelhada e molho barbecue rústico. Acompanha batata frita rústica (150g).',
        badge: 'Cheddar & Bacon',
        rating: '5.0',
        img: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Padrão (180g) c/ Fritas', price: 36.00 },
            { name: 'Duplo Blend (360g) c/ Fritas', price: 48.00 }
        ],
        hasCombos: true,
        hasAdicionais: true,
        hasMolhos: true
    },
    {
        id: 'burger-3',
        name: 'Baita Duplo Cheddar Monster',
        category: 'burgers',
        desc: 'Pão brioche, 2 blends suculentos de 150g cada (300g de pura carne), cheddar duplo fundido, cebola caramelizada e maionese de bacon. Acompanha batata frita rústica (150g).',
        badge: 'Monster Double',
        rating: '5.0',
        img: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Double Monster (300g) c/ Fritas', price: 45.00 }
        ],
        hasCombos: true,
        hasAdicionais: true,
        hasMolhos: true
    },
    {
        id: 'burger-4',
        name: 'Baita Frango com Ervas Finas',
        category: 'burgers',
        desc: 'Pão brioche, filé de peito de frango marinado e grelhado (150g), muçarela, alface americana, tomate fresco e molho especial de ervas finas. Acompanha batata frita rústica (150g).',
        badge: 'Gourmet Leve',
        rating: '4.8',
        img: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Padrão (150g) c/ Fritas', price: 28.00 }
        ],
        hasCombos: true,
        hasAdicionais: true,
        hasMolhos: true
    },

    // === COMBOS DA CASA ===
    {
        id: 'combo-1',
        name: 'Super Massa da Promoção',
        category: 'combos',
        desc: 'Bife de gado ou frango grelhado na chapa, espaguete ao molho branco aveludado, queijo coalho tostado e batata frita crocante.',
        badge: 'Promoção Mês',
        rating: '5.0',
        img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Individual Completo', price: 35.00 }
        ],
        hasCombos: false,
        hasAdicionais: true,
        hasMolhos: true
    },
    {
        id: 'combo-2',
        name: 'Combo Casal Especial BaitaKão',
        category: 'combos',
        desc: '2 X-Saladas prensados no capricho (Gado ou Frango) + Porção de batatas fritas palito (300g) + 2 Refrigerantes em lata (350ml).',
        badge: 'Economia Casal',
        rating: '5.0',
        img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Combo Casal', price: 62.00 }
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: true
    },
    {
        id: 'combo-3',
        name: 'Combo Super Família BaitaKão',
        category: 'combos',
        desc: '4 X-Saladas prensados (Gado ou Frango) + Porção grande de batatas fritas crocantes (600g) + Refrigerante 2 Litros gelado.',
        badge: 'Super Família',
        rating: '5.0',
        img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Combo Família (4 Lanches + Refri 2L)', price: 115.00 }
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: true
    },
    {
        id: 'combo-4',
        name: 'Combo Kids BaitaKão',
        category: 'combos',
        desc: 'Hambúrguer no pão brioche com queijo muçarela + Batatinha frita palito crocante + Suco natural de laranja 300ml.',
        badge: 'Infantil',
        rating: '4.9',
        img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Combo Kids', price: 29.00 }
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },

    // === BAURUS & PRATOS EXECUTIVOS ===
    {
        id: 'prato-1',
        name: 'Bauru ao Molho 4 Queijos',
        category: 'baurus-pratos',
        desc: 'Carne nobre grelhada fatiada na chapa coberta por blend de queijos fundidos, presunto e azeitonas, servida com batatas fritas douradas e salada fresca.',
        badge: 'Prato Nobre',
        rating: '5.0',
        img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Filé Mignon Nobre', price: 62.00 },
            { name: 'Alcatra Grelhada', price: 52.00 },
            { name: 'Filé de Frango', price: 46.00 }
        ],
        hasCombos: true,
        hasAdicionais: true,
        hasMolhos: true
    },
    {
        id: 'prato-2',
        name: 'Prato Executivo do Dia',
        category: 'baurus-pratos',
        desc: 'Marmitex ou Prato executivo completo com carne grelhada, arroz, feijão caseiro temperado, massa com molho e salada fresca da casa.',
        badge: 'Almoço & Janta',
        rating: '4.9',
        img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Bife de Gado na Chapa', price: 28.00 },
            { name: 'Filé de Frango Grelhado', price: 26.00 },
            { name: 'Bife à Parmegiana', price: 34.00 }
        ],
        hasCombos: true,
        hasAdicionais: true,
        hasMolhos: true
    },
    {
        id: 'prato-3',
        name: 'Prato Especial de Domingo',
        category: 'baurus-pratos',
        desc: 'Arroz soltinho, polenta frita crocante, macarronada com frango ao molho, brócolis na manteiga e bife à parmegiana acompanhado de saladas da horta.',
        badge: 'Domingo Especial',
        rating: '5.0',
        img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Prato Completo', price: 37.00 }
        ],
        hasCombos: false,
        hasAdicionais: true,
        hasMolhos: true
    },

    // === PIZZAS TRADICIONAIS E ESPECIAIS ===
    {
        id: 'pizza-1',
        name: 'Pizza Calabresa com Cebola',
        category: 'pizzas',
        desc: 'Molho de tomate artesanal, muçarela derretida, fatias de calabresa crocante, cebola fatiada e orégano.',
        badge: 'Forno & Chapa',
        rating: '4.9',
        img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Grande (8 fatias)', price: 68.00 },
            { name: 'Média (6 fatias)', price: 48.00 },
            { name: 'Gigante (12 fatias)', price: 82.00 }
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: true
    },
    {
        id: 'pizza-2',
        name: 'Pizza 4 Queijos Nobres',
        category: 'pizzas',
        desc: 'Molho de tomate caseiro, muçarela, provolone, parmesão ralado e queijo prato com leve toque de orégano.',
        badge: '4 Queijos',
        rating: '4.9',
        img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Grande (8 fatias)', price: 73.00 },
            { name: 'Média (6 fatias)', price: 52.00 },
            { name: 'Gigante (12 fatias)', price: 88.00 }
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: true
    },
    {
        id: 'pizza-3',
        name: 'Pizza Coração de Frango ao Molho',
        category: 'pizzas',
        desc: 'Molho de tomate caseiro, muçarela derretida, corações de frango selecionados na chapa e orégano.',
        badge: 'Especialidade',
        rating: '5.0',
        img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Grande (8 fatias)', price: 75.00 },
            { name: 'Média (6 fatias)', price: 54.00 },
            { name: 'Gigante (12 fatias)', price: 90.00 }
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: true
    },
    {
        id: 'pizza-4',
        name: 'Pizza Doce Chocolate com Morango',
        category: 'pizzas',
        desc: 'Creme de leite fresco, chocolate preto ao leite aveludado e morangos frescos fatiados por cima.',
        badge: 'Sobremesa',
        rating: '5.0',
        img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Grande (8 fatias)', price: 68.00 },
            { name: 'Média (6 fatias)', price: 48.00 }
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },

    // === CACHORROS-QUENTES (HOT DOGS) ===
    {
        id: 'dog-1',
        name: 'Cachorro-Quente Especial Duplo',
        category: 'hotdogs',
        desc: 'Pão de hot dog macio, 2 salsichas especiais, molho de carne moída bem temperada, milho, ervilha, queijo ralado e batata palha crocante.',
        badge: 'Desde 1972',
        rating: '4.9',
        img: 'https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Duplo (2 Salsichas)', price: 19.00 },
            { name: 'Simples (1 Salsicha)', price: 16.00 }
        ],
        hasCombos: true,
        hasAdicionais: true,
        hasMolhos: true
    },
    {
        id: 'dog-2',
        name: 'Cachorro-Quente Frango Desfiado',
        category: 'hotdogs',
        desc: 'Pão de hot dog macio, peito de frango desfiado ao molho de tomate caseiro, muçarela derretida, milho, ervilha, queijo ralado e batata palha.',
        badge: 'Frango Caseiro',
        rating: '4.8',
        img: 'https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Duplo c/ Frango', price: 22.00 },
            { name: 'Simples c/ Frango', price: 18.00 }
        ],
        hasCombos: true,
        hasAdicionais: true,
        hasMolhos: true
    },

    // === PORÇÕES & PETISCOS ===
    {
        id: 'portion-1',
        name: 'Batata Frita Palito Crocante (500g)',
        category: 'porcoes',
        desc: 'Porção generosa de batatas palito douradas e crocantes, salpicadas com sal fino. Perfeita para acompanhar seu lanche ou chopp.',
        badge: 'Compartilhar',
        rating: '4.9',
        img: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Porção Grande (500g)', price: 22.00 },
            { name: 'Porção Pequena (250g)', price: 16.00 }
        ],
        hasCombos: false,
        hasAdicionais: true,
        hasMolhos: true
    },
    {
        id: 'portion-2',
        name: 'Polenta Frita Crocante & Parmesão (500g)',
        category: 'porcoes',
        desc: 'Polentinha frita típica da serra, bem crocante por fora e macia por dentro, salpicada com queijo parmesão ralado na hora.',
        badge: 'Tradição da Serra',
        rating: '4.8',
        img: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Porção Grande (500g)', price: 18.00 },
            { name: 'Porção Pequena (250g)', price: 14.00 }
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: true
    },
    {
        id: 'portion-3',
        name: 'Tábua Mista BaitaKão (1.1kg)',
        category: 'porcoes',
        desc: 'Alcatra grelhada (300g), peito de frango (300g), calabresa acebolada (200g), batata frita (300g) e farofa especial da casa.',
        badge: 'Tábua Farta',
        rating: '5.0',
        img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Tábua Completa (1.1kg)', price: 75.00 }
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: true
    },

    // === SOBREMESAS ===
    {
        id: 'sob-1',
        name: 'Milk Shake Gourmet BaitaKão (500ml)',
        category: 'sobremesas',
        desc: 'Sorvete cremoso batido na hora. Escolha seu sabor favorito!',
        badge: '500ml Cremoso',
        rating: '5.0',
        img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Sabor Morango', price: 27.00 },
            { name: 'Sabor Chocolate Belga', price: 27.00 },
            { name: 'Sabor Ovomaltine®', price: 27.00 },
            { name: 'Sabor Kinder®', price: 29.00 },
            { name: 'Sabor Caramelo Salgado', price: 27.00 }
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: 'sob-2',
        name: 'Taça Tentação Brownie & Morango',
        category: 'sobremesas',
        desc: 'Brownie macio, sorvete de creme, creme Ninho®, bombom Ouro Branco®, calda quente de chocolate e morangos frescos.',
        badge: 'Supreme',
        rating: '5.0',
        img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Taça Individual Supreme', price: 38.00 }
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },

    // === BEBIDAS E DRINKS ===
    {
        id: 'beb-1',
        name: 'Chopp Helles Fassbier (500ml)',
        category: 'bebidas',
        desc: 'Chopp artesanal estilo Helles bem tirado, trincando de gelado com colarinho cremoso.',
        badge: 'Chopp Gelado',
        rating: '5.0',
        img: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Copo 500ml', price: 22.00 },
            { name: 'Jarra 1.5L', price: 58.00 }
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: 'beb-2',
        name: 'Refrigerante Lata (350ml)',
        category: 'bebidas',
        desc: 'Refrigerante geladinho na lata de 350ml.',
        badge: 'Gelada',
        rating: '5.0',
        img: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Coca-Cola Tradicional', price: 8.00 },
            { name: 'Coca-Cola Zero', price: 8.00 },
            { name: 'Guaraná Antarctica', price: 8.00 },
            { name: 'Fanta Laranja', price: 8.00 },
            { name: 'Sprite', price: 8.00 }
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: 'beb-3',
        name: 'Suco Natural de Laranja (300ml)',
        category: 'bebidas',
        desc: 'Espremido na hora, 100% fruta natural sem adição de água ou conservantes.',
        badge: 'Natural',
        rating: '4.9',
        img: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80',
        sizes: [
            { name: 'Copo 300ml', price: 12.00 },
            { name: 'Jarra 1 Litro', price: 28.00 }
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    }
];

// Global Customization Options (Zerofila level)
const GLOBAL_COMBOS = [
    { id: 'c_fritas', name: 'Batata Frita', price: 7.99 },
    { id: 'c_coca', name: 'Coca-Cola Lata', price: 4.99 },
    { id: 'c_sundae', name: 'Sundae de Chocolate', price: 11.99 }
];

const GLOBAL_ADICIONAIS = [
    { id: 'a_milho', name: 'Milho', price: 2.50 },
    { id: 'a_ervilha', name: 'Ervilha', price: 2.50 },
    { id: 'a_presunto', name: 'Presunto', price: 3.00 },
    { id: 'a_queijo', name: 'Queijo Muçarela Extra', price: 4.00 },
    { id: 'a_cheddar', name: 'Cheddar Cremoso', price: 3.00 },
    { id: 'a_ovo', name: 'Ovo Frito', price: 3.00 },
    { id: 'a_bacon', name: 'Bacon Crocante', price: 10.00 },
    { id: 'a_bife', name: 'Bife de Hambúrguer Extra', price: 10.00 },
    { id: 'a_coracao', name: 'Coração de Frango Extra', price: 10.00 },
    { id: 'a_fritas_peq', name: 'Fritas Pequena', price: 13.00 }
];

const GLOBAL_MOLHOS = [
    { id: 'm_temperada', name: 'Pote de Maionese Temperada', price: 3.00 },
    { id: 'm_branca', name: 'Pote de Maionese Branca Tradicional', price: 3.00 },
    { id: 'm_barbecue', name: 'Pote de Molho Barbecue', price: 3.50 }
];

// App State
let cart = JSON.parse(localStorage.getItem('baitakao_cart')) || [];
let deliveryType = 'delivery';
let selectedPayment = 'Cartão de Crédito/Débito';
let activeCategory = 'todos';
let searchQuery = '';

// Active Item Customization State
let modalProduct = null;
let modalState = {
    selectedSizeIndex: 0,
    selectedCombos: [], // array of combo objects
    selectedAdicionais: [], // array of adicional objects
    molhosCount: {}, // { molhoId: qty }
    obs: '',
    qty: 1
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    renderCatalog('todos');
    setupEventListeners();
    updateCartUI();
    setupOniraCta();
});

/* Convite da Onira (Floating Proposal Widget):
   Perto do topo fica visivel; ao rolar para dentro do cardapio, fica
   esmaecido de forma persistente (nao so durante o gesto de rolar) para
   nao atrapalhar a leitura dos produtos. Volta ao normal com hover ou ao
   rolar de volta pro topo. Some por completo quando o carrinho abre. */
function setupOniraCta() {
    const cta = document.getElementById('onira-cta');
    const fechar = document.getElementById('onira-cta-close');
    if (!cta) return;

    if (fechar) {
        fechar.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            cta.style.display = 'none';
            sessionStorage.setItem('baitakao_cta_dispensado', 'true');
        });
    }

    if (sessionStorage.getItem('baitakao_cta_dispensado') === 'true') {
        return;
    }

    let mostrado = false;

    function mostrarCTA() {
        if (!mostrado) {
            mostrado = true;
            cta.style.display = 'flex';
            if (window.lucide) lucide.createIcons();
        }
    }

    function handleSmartScroll() {
        if (window.scrollY > 50 && !mostrado) {
            mostrarCTA();
        }

        if (!mostrado) return;

        const cartDrawer = document.getElementById('cart-drawer');
        const isCartOpen = cartDrawer && (cartDrawer.classList.contains('active') || cartDrawer.classList.contains('open'));

        // Se o carrinho estiver aberto, esconde o widget para nao sobrepor botoes
        cta.classList.toggle('onira-cta-hidden', !!isCartOpen);

        // Fora do topo, fica esmaecido ate o usuario passar o mouse ou voltar pro topo
        cta.classList.toggle('onira-cta-faded', !isCartOpen && window.scrollY > 150);
    }

    window.addEventListener('scroll', handleSmartScroll, { passive: true });
    setTimeout(mostrarCTA, 1200);
}

// Render Catalog Grid
function renderCatalog(categoryFilter = 'todos') {
    const gridContainer = document.getElementById('menu-grid');
    if (!gridContainer) return;
    
    gridContainer.innerHTML = '';
    
    const filteredProducts = PRODUCTS.filter(p => {
        const matchesCategory = categoryFilter === 'todos' || p.category === categoryFilter;
        const matchesSearch = p.name.toLowerCase().includes(searchQuery) || p.desc.toLowerCase().includes(searchQuery);
        return matchesCategory && matchesSearch;
    });

    if (filteredProducts.length === 0) {
        gridContainer.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px;">
                <i data-lucide="search-x" style="width: 48px; height: 48px; color: #9CA3AF; margin-bottom: 12px;"></i>
                <h3 style="font-family: var(--font-heading); font-size: 1.2rem; color: var(--text-dark);">Nenhum item encontrado</h3>
                <p style="color: var(--text-muted-dark); font-size: 0.9rem;">Tente buscar por outro termo ou escolha outra categoria acima.</p>
            </div>
        `;
        if (window.lucide) lucide.createIcons();
        return;
    }
        
    filteredProducts.forEach(product => {
        const minPrice = Math.min(...product.sizes.map(s => s.price));
        const priceDisplay = minPrice.toFixed(2).replace('.', ',');
        const sizeCount = product.sizes.length;
        
        const cardHTML = `
            <div class="menu-card" onclick="window.openCustomizeModal('${product.id}')">
                <div class="card-img-box">
                    <img src="${product.img}" alt="${product.name}" class="card-img" loading="lazy">
                    <span class="card-badge">${product.badge}</span>
                    <div class="card-rating">
                        <i data-lucide="star" style="width:14px; height:14px; fill:#F59E0B; color:#F59E0B;"></i> 
                        ${product.rating}
                    </div>
                </div>
                <div class="card-body">
                    <h3 class="card-title">${product.name}</h3>
                    <p class="card-desc">${product.desc}</p>
                    
                    <div class="card-bottom">
                        <div>
                            <span class="price-label">${sizeCount > 1 ? 'A partir de:' : 'Valor:'}</span>
                            <div class="price-value">R$ ${priceDisplay}</div>
                        </div>
                        <button type="button" class="btn-add-item" onclick="event.stopPropagation(); window.openCustomizeModal('${product.id}')">
                            <i data-lucide="plus" style="width:16px; height:16px;"></i> Montar &amp; Pedir
                        </button>
                    </div>
                </div>
            </div>
        `;
        gridContainer.insertAdjacentHTML('beforeend', cardHTML);
    });
    
    if (window.lucide) {
        lucide.createIcons();
    }
}

// ==========================================================================
// ITEM CUSTOMIZATION MODAL FUNCTIONS (ZEROFILA LEVEL ENGINE)
// ==========================================================================

window.openCustomizeModal = function(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    modalProduct = product;
    modalState = {
        selectedSizeIndex: 0,
        selectedCombos: [],
        selectedAdicionais: [],
        molhosCount: {},
        obs: '',
        qty: 1
    };

    renderModalContent();
    const modalOverlay = document.getElementById('item-modal-overlay');
    if (modalOverlay) {
        modalOverlay.removeAttribute('hidden');
        document.body.style.overflow = 'hidden';
    }
};

window.closeCustomizeModal = function() {
    const modalOverlay = document.getElementById('item-modal-overlay');
    if (modalOverlay) {
        modalOverlay.setAttribute('hidden', '');
        document.body.style.overflow = 'auto';
    }
    modalProduct = null;
};

function renderModalContent() {
    if (!modalProduct) return;

    const imgEl = document.getElementById('modal-img');
    const titleEl = document.getElementById('modal-title');
    const descEl = document.getElementById('modal-desc');
    const optionsContainer = document.getElementById('modal-options-container');
    const qtyNumEl = document.getElementById('modal-qty-num');

    if (imgEl) imgEl.src = modalProduct.img;
    if (titleEl) titleEl.textContent = modalProduct.name;
    if (descEl) descEl.textContent = modalProduct.desc;
    if (qtyNumEl) qtyNumEl.textContent = modalState.qty;

    let html = '';

    // 1. TAMANHOS / OPÇÕES OBRIGATÓRIAS (Radio Buttons)
    if (modalProduct.sizes && modalProduct.sizes.length > 0) {
        html += `
            <div class="opt-group">
                <div class="opt-group-header">
                    <span class="opt-group-title">Opções / Tamanhos</span>
                    <span class="opt-group-badge required">Escolha 1</span>
                </div>
                ${modalProduct.sizes.map((size, idx) => `
                    <label class="opt-item-row">
                        <div class="opt-item-left">
                            <input type="radio" name="modal_size" class="opt-radio" ${modalState.selectedSizeIndex === idx ? 'checked' : ''} onchange="window.modalSelectSize(${idx})">
                            <span>${size.name}</span>
                        </div>
                        <div class="opt-item-price">R$ ${size.price.toFixed(2).replace('.', ',')}</div>
                    </label>
                `).join('')}
            </div>
        `;
    }

    // 2. PROMOÇÃO COMBO (Checkboxes - Escolha até 3)
    if (modalProduct.hasCombos) {
        html += `
            <div class="opt-group">
                <div class="opt-group-header">
                    <span class="opt-group-title">🎁 Promoção Combo</span>
                    <span class="opt-group-badge">Escolha até 3 opções</span>
                </div>
                ${GLOBAL_COMBOS.map(combo => {
                    const isChecked = modalState.selectedCombos.some(c => c.id === combo.id);
                    return `
                        <label class="opt-item-row">
                            <div class="opt-item-left">
                                <input type="checkbox" class="opt-checkbox" ${isChecked ? 'checked' : ''} onchange="window.modalToggleCombo('${combo.id}')">
                                <span>${combo.name}</span>
                            </div>
                            <div class="opt-item-price">+ R$ ${combo.price.toFixed(2).replace('.', ',')}</div>
                        </label>
                    `;
                }).join('')}
            </div>
        `;
    }

    // 3. COMPLEMENTE SEU LANCHE (Checkboxes - Escolha até 10)
    if (modalProduct.hasAdicionais) {
        html += `
            <div class="opt-group">
                <div class="opt-group-header">
                    <span class="opt-group-title">🥓 Complemente seu lanche</span>
                    <span class="opt-group-badge">Escolha até 10 opções</span>
                </div>
                ${GLOBAL_ADICIONAIS.map(adic => {
                    const isChecked = modalState.selectedAdicionais.some(a => a.id === adic.id);
                    return `
                        <label class="opt-item-row">
                            <div class="opt-item-left">
                                <input type="checkbox" class="opt-checkbox" ${isChecked ? 'checked' : ''} onchange="window.modalToggleAdicional('${adic.id}')">
                                <span>${adic.name}</span>
                            </div>
                            <div class="opt-item-price">+ R$ ${adic.price.toFixed(2).replace('.', ',')}</div>
                        </label>
                    `;
                }).join('')}
            </div>
        `;
    }

    // 4. MOLHOS EXTRAS (Counters - Incrementais)
    if (modalProduct.hasMolhos) {
        html += `
            <div class="opt-group">
                <div class="opt-group-header">
                    <span class="opt-group-title">🥣 Molhos Extras</span>
                    <span class="opt-group-badge">Opcional</span>
                </div>
                ${GLOBAL_MOLHOS.map(molho => {
                    const qty = modalState.molhosCount[molho.id] || 0;
                    return `
                        <div class="opt-item-row">
                            <div>
                                <div style="font-weight:600; font-size:0.92rem; color:var(--text-dark);">${molho.name}</div>
                                <div class="opt-item-price">+ R$ ${molho.price.toFixed(2).replace('.', ',')}</div>
                            </div>
                            <div class="opt-counter-box">
                                <button type="button" class="opt-counter-btn" onclick="window.modalChangeMolho('${molho.id}', -1)">-</button>
                                <span class="opt-counter-val">${qty}</span>
                                <button type="button" class="opt-counter-btn" onclick="window.modalChangeMolho('${molho.id}', 1)">+</button>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }

    // 5. OBSERVAÇÕES (Textarea)
    html += `
        <div class="opt-group" style="padding:14px;">
            <label style="display:block; font-size:0.84rem; font-weight:800; color:var(--text-dark); margin-bottom:6px; text-transform:uppercase;">
                Alguma observação?
            </label>
            <textarea id="modal-obs-input" class="opt-obs-textarea" placeholder="Ex: Sem milho, carne bem passada, etc." oninput="modalState.obs = this.value">${modalState.obs}</textarea>
        </div>
    `;

    if (optionsContainer) {
        optionsContainer.innerHTML = html;
    }

    updateModalTotal();
    if (window.lucide) lucide.createIcons();
}

window.modalSelectSize = function(index) {
    modalState.selectedSizeIndex = index;
    updateModalTotal();
};

window.modalToggleCombo = function(comboId) {
    const combo = GLOBAL_COMBOS.find(c => c.id === comboId);
    if (!combo) return;

    const idx = modalState.selectedCombos.findIndex(c => c.id === comboId);
    if (idx > -1) {
        modalState.selectedCombos.splice(idx, 1);
    } else {
        if (modalState.selectedCombos.length >= 3) {
            showToast('⚠️ Limite de 3 opções de combo atingido.');
            renderModalContent();
            return;
        }
        modalState.selectedCombos.push(combo);
    }
    updateModalTotal();
};

window.modalToggleAdicional = function(adicId) {
    const adic = GLOBAL_ADICIONAIS.find(a => a.id === adicId);
    if (!adic) return;

    const idx = modalState.selectedAdicionais.findIndex(a => a.id === adicId);
    if (idx > -1) {
        modalState.selectedAdicionais.splice(idx, 1);
    } else {
        if (modalState.selectedAdicionais.length >= 10) {
            showToast('⚠️ Limite de 10 complementos atingido.');
            renderModalContent();
            return;
        }
        modalState.selectedAdicionais.push(adic);
    }
    updateModalTotal();
};

window.modalChangeMolho = function(molhoId, delta) {
    const current = modalState.molhosCount[molhoId] || 0;
    const next = Math.max(0, current + delta);
    modalState.molhosCount[molhoId] = next;
    renderModalContent();
};

window.modalChangeQty = function(delta) {
    modalState.qty = Math.max(1, modalState.qty + delta);
    const qtyEl = document.getElementById('modal-qty-num');
    if (qtyEl) qtyEl.textContent = modalState.qty;
    updateModalTotal();
};

function calculateModalUnitPrice() {
    if (!modalProduct) return 0;
    const selectedSize = modalProduct.sizes[modalState.selectedSizeIndex] || modalProduct.sizes[0];
    let unit = selectedSize.price;

    modalState.selectedCombos.forEach(c => unit += c.price);
    modalState.selectedAdicionais.forEach(a => unit += a.price);

    Object.entries(modalState.molhosCount).forEach(([molhoId, qty]) => {
        if (qty > 0) {
            const m = GLOBAL_MOLHOS.find(mol => mol.id === molhoId);
            if (m) unit += (m.price * qty);
        }
    });

    return unit;
}

function updateModalTotal() {
    const unitPrice = calculateModalUnitPrice();
    const grandTotal = unitPrice * modalState.qty;
    const btnPriceEl = document.getElementById('modal-btn-price');
    if (btnPriceEl) {
        btnPriceEl.textContent = `R$ ${grandTotal.toFixed(2).replace('.', ',')}`;
    }
}

window.modalConfirmAdd = function() {
    if (!modalProduct) return;

    const selectedSize = modalProduct.sizes[modalState.selectedSizeIndex] || modalProduct.sizes[0];
    const unitPrice = calculateModalUnitPrice();

    const molhosList = Object.entries(modalState.molhosCount)
        .filter(([_, q]) => q > 0)
        .map(([id, qty]) => {
            const m = GLOBAL_MOLHOS.find(mol => mol.id === id);
            return { name: m.name, qty: qty, price: m.price };
        });

    const cartItem = {
        cartItemId: 'item_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
        productId: modalProduct.id,
        name: modalProduct.name,
        sizeName: selectedSize.name,
        combos: [...modalState.selectedCombos],
        adicionais: [...modalState.selectedAdicionais],
        molhos: molhosList,
        obs: (modalState.obs || '').trim(),
        unitPrice: unitPrice,
        qty: modalState.qty
    };

    cart.push(cartItem);
    saveCart();
    updateCartUI();
    window.closeCustomizeModal();
    window.openCart();
};

// ==========================================================================
// SHOPPING CART DRAWER FUNCTIONS
// ==========================================================================

function saveCart() {
    localStorage.setItem('baitakao_cart', JSON.stringify(cart));
}

function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.unitPrice * item.qty), 0);
    const fee = deliveryType === 'delivery' ? 5.00 : 0.00;
    const total = subtotal + fee;

    const cartCountBadges = document.querySelectorAll('.cart-count-badge, #cart-count');
    cartCountBadges.forEach(b => { if (b) b.innerText = totalCount; });

    const totalHeader = document.getElementById('cart-total-header');
    if (totalHeader) totalHeader.innerText = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;

    const subtotalEl = document.getElementById('cart-subtotal');
    if (subtotalEl) subtotalEl.innerText = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;

    const grandTotalEl = document.getElementById('cart-total-price');
    if (grandTotalEl) grandTotalEl.innerText = `R$ ${total.toFixed(2).replace('.', ',')}`;

    // Lixeira no cabeçalho aparece se houver itens
    const clearBtn = document.getElementById('cart-clear-header');
    if (clearBtn) clearBtn.style.display = cart.length ? 'inline-flex' : 'none';

    const cartItemsContainer = document.getElementById('cart-items-container');
    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div style="text-align:center; padding:40px 20px; color:#A1A1AA;">
                <i data-lucide="shopping-bag" style="width:48px; height:48px; margin-bottom:12px; opacity:0.5;"></i>
                <p style="font-weight:700; color:#FFF; margin-bottom:4px;">Seu carrinho está vazio.</p>
                <p style="font-size:0.85rem;">Escolha seus lanches, monte suas opções e adicione aqui!</p>
            </div>
        `;
        if (window.lucide) lucide.createIcons();
        return;
    }

    cartItemsContainer.innerHTML = cart.map((item, index) => {
        let detailsHtml = '';
        if (item.sizeName) detailsHtml += `<span>• Opção: ${item.sizeName}</span>`;
        if (item.combos && item.combos.length > 0) {
            detailsHtml += `<span>• Combo: ${item.combos.map(c => c.name).join(', ')}</span>`;
        }
        if (item.adicionais && item.adicionais.length > 0) {
            detailsHtml += `<span>• Adicionais: ${item.adicionais.map(a => a.name).join(', ')}</span>`;
        }
        if (item.molhos && item.molhos.length > 0) {
            detailsHtml += `<span>• Molhos: ${item.molhos.map(m => `${m.qty}x ${m.name}`).join(', ')}</span>`;
        }
        if (item.obs) {
            detailsHtml += `<span style="color:#FDE68A;">• Obs: ${item.obs}</span>`;
        }

        return `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <div class="cart-item-custom-list">
                        ${detailsHtml}
                    </div>
                    <div class="cart-item-price" style="margin-top:6px;">
                        Subtotal: R$ ${(item.unitPrice * item.qty).toFixed(2).replace('.', ',')} 
                        <small style="color:#94A3B8;">(${item.qty}x R$ ${item.unitPrice.toFixed(2).replace('.', ',')})</small>
                    </div>
                </div>
                <div class="cart-controls">
                    <button type="button" class="cart-qty-btn" onclick="changeCartQty(${index}, -1)" aria-label="Diminuir">-</button>
                    <span style="font-size:0.88rem; font-weight:800; color:#FFF; min-width:26px; text-align:center;">${item.qty}</span>
                    <button type="button" class="cart-qty-btn" onclick="changeCartQty(${index}, 1)" aria-label="Aumentar">+</button>
                </div>
            </div>
        `;
    }).join('');

    if (window.lucide) lucide.createIcons();
}

window.changeCartQty = function(index, delta) {
    if (cart[index]) {
        cart[index].qty += delta;
        if (cart[index].qty <= 0) {
            cart.splice(index, 1);
        }
        saveCart();
        updateCartUI();
    }
};

window.openCart = function() {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    if (drawer) drawer.classList.add('active', 'open');
    if (overlay) overlay.classList.add('active', 'open');
    document.body.style.overflow = 'hidden';
};

window.closeCart = function() {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    if (drawer) drawer.classList.remove('active', 'open');
    if (overlay) overlay.classList.remove('active', 'open');
    document.body.style.overflow = 'auto';
};

// Confirmation Modal to Clear Cart
window.askClearCart = function() {
    if (!cart.length) return;
    
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.unitPrice * item.qty), 0);
    
    const textEl = document.getElementById('confirm-clear-text');
    if (textEl) {
        textEl.innerHTML = `Você vai remover <strong>${totalCount} ${totalCount === 1 ? 'item' : 'itens'}</strong>, no valor de <strong>R$ ${subtotal.toFixed(2).replace('.', ',')}</strong>.`;
    }
    
    const modal = document.getElementById('confirm-clear');
    if (modal) {
        modal.removeAttribute('hidden');
    }
};

window.closeClearModal = function() {
    const modal = document.getElementById('confirm-clear');
    if (modal) {
        modal.setAttribute('hidden', '');
    }
};

window.confirmClearCart = function() {
    cart = [];
    saveCart();
    updateCartUI();
    window.closeClearModal();
    showToast('🗑️ Pedido limpo com sucesso!');
};

// Setup Event Listeners
function setupEventListeners() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value.toLowerCase().trim();
            renderCatalog(activeCategory);
        });
    }

    const filterPills = document.querySelectorAll('.filter-pill');
    filterPills.forEach(pill => {
        pill.addEventListener('click', (e) => {
            filterPills.forEach(p => p.classList.remove('active'));
            e.target.classList.add('active');
            activeCategory = e.target.getAttribute('data-category');
            renderCatalog(activeCategory);
        });
    });

    const delBtns = document.querySelectorAll('.del-btn');
    const addressBox = document.getElementById('address-box');
    
    delBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            delBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            deliveryType = btn.getAttribute('data-type');
            
            if (addressBox) {
                addressBox.style.display = deliveryType === 'retirada' ? 'none' : 'block';
            }
            updateCartUI();
        });
    });

    const payBtns = document.querySelectorAll('.pay-btn');
    payBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            payBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedPayment = btn.getAttribute('data-pay') || 'Cartão de Crédito/Débito';
            const isCash = selectedPayment.toLowerCase().includes('dinheiro');
            const cashBox = document.getElementById('cash-change-box');
            if (cashBox) cashBox.style.display = isCash ? 'block' : 'none';
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeCart();
            window.closeCustomizeModal();
            window.closeClearModal();
        }
    });
}

// Send Formatted Order to WhatsApp
function sendWhatsAppOrder() {
    if (cart.length === 0) {
        showToast('⚠️ Adicione ao menos um item ao carrinho antes de finalizar.');
        return;
    }

    const nameInput = document.getElementById('cust-name');
    const addressInput = document.getElementById('cust-address');
    const cashChangeInput = document.getElementById('cash-change-val');

    const name = nameInput ? nameInput.value.trim() : '';
    const address = addressInput ? addressInput.value.trim() : '';
    const cashChange = cashChangeInput ? cashChangeInput.value.trim() : '';

    if (deliveryType === 'delivery' && !address) {
        showToast('⚠️ Por favor, informe seu endereço completo de entrega.');
        if (addressInput) addressInput.focus();
        return;
    }

    const subtotal = cart.reduce((sum, i) => sum + (i.unitPrice * i.qty), 0);
    const fee = deliveryType === 'delivery' ? 5.00 : 0.00;
    const total = subtotal + fee;

    let msg = `🍔 *NOVO PEDIDO - BAITAKÃO LANCHES*\n`;
    msg += `------------------------------------\n`;
    msg += `📦 *Tipo:* ${deliveryType === 'delivery' ? '🛵 Tele-Entrega (Caxias do Sul)' : '🛍️ Retirada no Balcão (R. Sinimbu, 175)'}\n`;
    if (name) msg += `👤 *Cliente:* ${name}\n`;
    if (deliveryType === 'delivery' && address) {
        msg += `🏠 *Endereço:* ${address}\n`;
    }
    msg += `\n*🛒 ITENS DO PEDIDO:*\n`;

    cart.forEach((item, idx) => {
        const itemSum = item.unitPrice * item.qty;
        msg += `${idx + 1}. *${item.qty}x ${item.name}* (${item.sizeName})\n`;
        if (item.combos && item.combos.length > 0) {
            msg += `   ├ 🎁 *Combo:* ${item.combos.map(c => c.name).join(', ')}\n`;
        }
        if (item.adicionais && item.adicionais.length > 0) {
            msg += `   ├ 🥓 *Adicionais:* ${item.adicionais.map(a => a.name).join(', ')}\n`;
        }
        if (item.molhos && item.molhos.length > 0) {
            msg += `   ├ 🥣 *Molhos:* ${item.molhos.map(m => `${m.qty}x ${m.name}`).join(', ')}\n`;
        }
        if (item.obs) {
            msg += `   ├ 📝 *Obs:* ${item.obs}\n`;
        }
        msg += `   └ *Subtotal:* R$ ${itemSum.toFixed(2).replace('.', ',')}\n\n`;
    });

    msg += `------------------------------------\n`;
    msg += `💰 *Subtotal:* R$ ${subtotal.toFixed(2).replace('.', ',')}\n`;
    msg += `🛵 *Taxa de Entrega:* ${deliveryType === 'delivery' ? 'R$ 5,00' : 'Grátis (Balcão)'}\n`;
    msg += `💰 *TOTAL FINAL:* R$ ${total.toFixed(2).replace('.', ',')}\n\n`;

    msg += `💳 *FORMA DE PAGAMENTO:*\n`;
    if (selectedPayment === 'Pix') {
        msg += `⚡ *Pix (Chave / QR Code enviado na confirmação)*\n`;
    } else if (selectedPayment.toLowerCase().includes('dinheiro')) {
        msg += `💵 *Dinheiro* ${cashChange ? `(Troco para R$ ${cashChange})` : '(Sem troco)'}\n`;
    } else {
        msg += `💳 *Cartão de Crédito/Débito (Levar maquininha)*\n`;
    }

    msg += `------------------------------------\n`;
    msg += `⏱️ *Aguardando confirmação do atendente em poucos minutos.*\n`;
    msg += `------------------------------------\n`;
    msg += `_Pedido enviado pelo Site Oficial BaitaKão_`;

    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
}

// Toast Notification
function showToast(message) {
    const existing = document.querySelector('.toast-container');
    if (existing) existing.remove();

    const container = document.createElement('div');
    container.className = 'toast-container';
    container.innerHTML = `<div class="toast-box">${message}</div>`;
    document.body.appendChild(container);

    setTimeout(() => {
        container.remove();
    }, 3200);
}

// Make functions globally available
window.openCart = openCart;
window.closeCart = closeCart;
window.changeCartQty = changeCartQty;
window.sendWhatsAppOrder = sendWhatsAppOrder;
window.showToast = showToast;
