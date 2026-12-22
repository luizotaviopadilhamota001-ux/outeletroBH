// Dados transcritos do PDF "Catálogo Outeletro BH T211226".
// Textos, preços, códigos e SKUs são mantidos exatamente como impressos no PDF.

export type Produto = {
  pagina: number
  nome: string
  preco: string
  codigo?: string
  sku?: string
  dimensoes?: string
  obs?: string
}

export type Secao = {
  id: string
  titulo: string
  paginas: string
  produtos: Produto[]
}

const p = (
  pagina: number,
  nome: string,
  preco: string,
  codigo?: string,
  sku?: string,
  dimensoes?: string,
  obs?: string,
): Produto => ({ pagina, nome, preco, codigo, sku, dimensoes, obs })

const SEM_DIM = 'O campo "Dimensão:" está em branco no PDF.'
const NAO_TEM_DIM = 'Esta página não tem o campo de dimensões.'

const cozinha: Produto[] = [
  p(3, 'Aéreo Planejado 2 Portas 80cm Arizona', '799,00', 'T181226', '871506'),
  p(4, 'Balcão para Pia Planejado 120cm sem Tampo Arizona', '1.399,00', 'T181226', '871033'),
  p(5, 'Balcão Planejado 1 Porta 40cm sem Tampo Arizona', '599,00', 'T181226', '871027'),
  p(6, 'Armário Aéreo 2 Portas 80 cm Pérola Azul/Branco', '399,00', 'T271126', '959812'),
  p(7, 'Balcão para Cozinha 2 Portas 80cm com Tampo Pérola Branco e Azul', '399,00', 'T271126', '959819'),
  p(8, 'Balcão Planejado 2 Portas 80cm sem Tampo Marselha Branco', '699,00', 'T131126', '378526445'),
  p(9, 'Cozinha Planejada 2 Peças 2 Balcões sem Tampo Marselha Branco', '1.699,00', 'T131126', '492912489'),
  p(10, 'Cristaleira Madeira Maciça Pinus com HDF Porta de Vidro Retrô Roma Amarelo/Ypê', '999,00', 'T131126', '867963', undefined, 'O SKU 867963 também aparece na p. 182 (Gabinete de Banheiro Antônia).'),
  p(11, 'Balcão Planejado 2 Portas 60cm sem Tampo Arizona Verde/Menta/Branco', '699,00', 'T161026', '976073', undefined, 'As imagens da página mostram um armário escuro com portas de vidro, que não combina com a cor "Verde/Menta/Branco" do título.'),
  p(12, 'Balcão Planejado 2 Portas 60cm sem Tampo Arizona Verde/Menta/Branco', '799,00', 'T091026', '465614286'),
  p(13, 'Balcão Planejado 4 Gavetas 40cm sem Tampo Arizona Verde/Menta/Branco', '999,00', 'T091026', '699122028'),
  p(14, 'Cristaleira 4 Portas com Vidro e Fita LED 70cm Ciela Marrom/Canela', '1.399,00', 'T180926', '932165'),
  p(15, 'Balcão 1 Porta 3 Gavetões 120cm com Tampo Aroeira Cinza Sereno/Cedro', '999,00', 'T310126', '225370946', '95cm x 120cm x 45cm'),
  p(16, 'Balcão Canto Direita Esquerda 1 Porta Rainha 92X52Cm 100% Mdf Branco/Nature', '399,00', 'T060226', '865711', '91cm x 92cm x 52cm'),
  p(17, 'Balcão 1 Porta Basculante 4 Gavetas 120Cm 100% Mdf Rainha Branco/Nature', '799,00', 'T060226', '848809', '120cm x 91cm'),
  p(18, 'Módulo Balcão 1 Porta 40cm Emily Branco HP', '199,00', 'T0904', '697049', '82cm x 40cm'),
  p(19, 'Ponte Modular 80cm com 2 Portas Jade Branco Fosco', '349,00', 'T2208', '917419', '38cm x 80cm x 54cm'),
  p(20, 'Ponte para Mesa de Cabeceira com Prateleira Jade Branco Fosco', '459,00', 'T2208', '917425', '80cm x 54cm x 40cm'),
  p(21, 'Ponte Modular 40cm com 1 Porta Jade Branco', '199,00', 'C1903', '917422', '38cm x 40cm x 54cm'),
  p(22, 'Balcão Porta Toalha 200mm Emily Branco HP', '179,00', 'T0505', '696994', '82cm x 20cm'),
  p(23, 'Armário Aéreo Porta Basculante 80cm Arizona Branco/Menta', '399,00', 'T0808', '818804', '34cm x 80xm', 'No PDF a dimensão está impressa como "80xm" (provável erro de digitação de "80cm").'),
  p(24, 'ArmarioAéreo Porta Basculante 80cm Branco/Grafite', '319,00', 'T2006', '931924', '34,4cm x 80cm'),
  p(25, 'Armário Aéreo Porta Basculante 70cm Nara Cinza Claro', '249,00', 'T2507', '973475658', '30cm x 60cm', 'O título diz 70cm, mas a dimensão impressa é 30cm x 60cm.'),
  p(26, 'Armário Aéreo 1 Porta Basculante Americana Branco', '249,00', '957752', '508588', '34cm x 80cm', 'No lugar do código de promoção (formato "T…") aparece o número 957752, sem a letra T.'),
  p(27, 'Armário Aéreo Porta Basculante Reflecta120cm Nara Cinza Claro', '599,00', 'T2507', '785969414', '30cm x 120cm'),
  p(28, 'Balcão Toalheiro 15cm com Tampo a Arizona Branco', '349,00', 'T1605', '903301', '93cm x 52cm x 45cm'),
  p(29, 'Armário Aéreo 3 Nichos 20cm Emily Cinza', '149,00', 'T2702', '860811', '83cm x 20cm'),
  p(30, 'Nicho Decorativo para Cozinha 120cm Isabelle Bege/Freijó', '169,00', 'T231026', '858924', '120cm'),
  p(31, 'Nicho Decorativo para Cozinha 120cm Isabelle Bege/Freijó', '149,00', 'T061126', '858924', '120cm'),
  p(32, 'Aparador em Aço 94 cm X 90 cm X 35 cm Prata/Cromado', '799,00', 'T061126', '916148', '90cm x 94cm x 35cm'),
  p(33, 'Aparador em Aço 94 cm X 90 cm X 35 cm Prata/Cromado', '699,00', 'T111226', '916148', '90cm x 94cm x 35cm'),
  p(34, 'Tampo para Balcão Emily 40cm Emily Cinza/Calcare', '159,00', 'T061126', '697077'),
  p(35, 'Balcão de Cozinha 120cm 2 Portas Sevilha Verde Hill', '549,00', 'T2507', '929235', '86cm x 120cm'),
]

const mesas: Produto[] = [
  p(37, 'Mesa de Jantar 8 Lugares com Tampo Orgânico 75x200x100cm MDF Ísis Freijó', '799,00', 'T181226', '913272472'),
  p(38, 'Conjunto Mesa de Jantar MDF/Vidro 4 Cadeiras Inspirare Bege/Mel', '1.099,00', 'T181226', '848180956'),
  p(39, 'Conjunto Mesa Refeitório 8 Lugares com 2 Bancos', '1.799,00', 'T111226', '829249'),
  p(40, 'Mesa de Jantar para 6 Lugares 160CMX90CM Monalisa em Madeira Maciça Marrom/Mel/Off White', '1.499,00', 'T061126', '898187'),
  p(41, 'Mesa de Jantar 4 Lugares Madeira Athenas Marrom Amêndoa Clean', '299,00', 'T061126', '820852'),
  p(42, 'Mesa de Jantar 4 Lugares Madeira Athenas Marrom Amêndoa Clean', '399,00', 'T111226', '820852'),
  p(43, 'Mesa Redonda 6 Lugares Tampo Vidro/MDF para Sala de Jantar 135cm Nuance Marrom/Castanho Cinamomo/Off White', '899,00', 'T021026', '834573', '135cm x 135cm x 80cm'),
  p(44, 'Mesa de Jantar Araçá Tampo em MDF com Vidro e Base em Madeira Branco/Off-White', '999,00', 'T021026', '896009', '135cm x 135cm x 80cm'),
  p(45, 'Mesa de Jantar Orgânica 4 Lugares Madeira Maciça e MDF Marrom', '1.199,00', 'T280826', '781024463', '160cm x 76cm x 80cm'),
  p(46, 'Mesa de Jantar 6 Lugares 160cm Miriti Marrom/Caramelo', '1.399,00', 'T030726', '951379', '160cm x 76cm x 80cm'),
  p(47, 'Mesa Sala de Jantar 160cm Tampo MDF/Vidro Moderno Ype/Preto', '949,00', 'T191225', '606497396', '80cm x 160cm x 90cm'),
  p(48, 'Banco Madeira Maciça Piazza Amêndoa', '599,00', 'T171225', '801499', '45cm x 150cm x 35cm'),
  p(49, 'Bancada Cozinha Americana Gourmet com Prateleiras Preto', '399,00', 'T150526', '918041', '95cm x 140cm x 50cm'),
  p(50, 'Tampo de Vidro e MDF para Mesa de Jantar Retangular Off White 1 Linha TA26-OWV8 Branco/Withe', '599,00', 'T030726', '901220', '60x90cm'),
]

const camas: Produto[] = [
  p(52, 'Cabeceira Casal/Queen/King Olinda Marrom Cinamomo', '659,00', 'T131126', '889640'),
  p(53, 'Cabeceira de Solteiro com Nicho e LED MDF Aurora', '599,00', 'T030726', '950805798', '105cm x 20cm x 98cm'),
  p(54, 'Cabeceira Casal Queen 240cm com Frame Laranjeiras Freijó', '499,00', 'T0509', '723254', '241cm x 133cm x 4cm'),
  p(55, 'Cabeceira para Cama Casal Oiti Marrom', '799,00', 'T0808', '968545', '105cm x 147cm x 5cm'),
  p(56, 'Cabeceira Casal Queen 300cm em MDF Off White/Freijó', '499,00', 'T1605', '693468', '300cm x 120cm x138cm'),
  p(57, 'Bicama Solteiro Infantil Branco', '399,00', 'T271126', '683969'),
  p(58, 'Cama Box Conjugada Solteiro com Auxiliar 88CMX58CMX188CM Espuma D28 Sensor Yescasa Bege', '1.199,00', 'T131126', '976443'),
  p(59, 'Colchão Twin Solteirao Molas Pocket Ensacadas Memory Hp 30x96x203cm Orthoflex Bege', '999,00', 'T240726', '862233'),
  p(60, 'Cama Solteiro com 5 Gavetas em MDF Júlia Cinamomo/Off White Marrom', '699,00', 'T170726', '858938', '98cm x 193cm x 105cm'),
  p(61, 'Base Box Solteiro Idea 88x188x28cm Herval', '399,00', 'T061126', '699808'),
  p(62, 'Base Box Solteiro com Colchão Auxiliar de Mola Bonnel Seattle 88x188x34cm Herval', '799,00', 'T061126', '844937'),
  p(63, 'Bicama Solteiro Sofá Cama com Rodízios em MDF Funny Branco', '499,00', 'T061126', '293745'),
  p(64, 'Cama Solteiro Prisma Solt 94,5cm x 196cm Marrom/Capuccino', '259,00', 'T061126', '983646'),
  p(65, 'Cama Solteiro 100% MDF Safira Cinamomo', '399,00', 'T220526', '728744', '115cm x 198cm x 96cm'),
  p(66, 'Cama Solteiro Tubular Julia Yescasa Branco', '299,00', 'T2410', '871454', '100cm x 197cm x 96cm'),
  p(67, 'Cama Articulada Solteiro 97,2X193Cm Cm8015 Amendoa', '399,00', 'T180725', '3', '97cm x 193cm', 'SKU incompleto no PDF: aparece apenas "3".'),
  p(68, 'Cama Articulada Horizontal de Solteiro com 6 Nichos CM8020 Amendoa', '649,00', 'T0505', '811223', '121cm x 94cm x 35cm x 189cm'),
  p(69, 'Cama Solteiro Suspensa com Cabeceira e Mesa de Apoio 80/90 Zurique Branco', '499,00', 'T0606', '980376', '195cm x 92cm x 25cm x 122cm x 91cm'),
  p(70, 'Cama Alta com Escorregador e Lousa Madeira Maciça/MDF Exclusive Casatema Branco/Marrom', '1.099,00', 'T091026', '891991', '195cm x 95cm x 112cm'),
  p(71, 'Beliche Infantil Casinha com Escorregador Madeira e MDF - Branco/Marrom Branco/Natural', '1.599,00', 'T190626', '872806', '94cm x 201cm x 209cm x 76cm x 118cm 138cm'),
  p(72, 'Cama Infantil Elevada com Escorregador Branco', '399,00', 'T040926', '642743', '202cm x 110cm x 93cm x 39cm'),
  p(73, 'Cama Alta Infantil/juvenil Multifuncional com Escrivaninha Penteadeira Agatha Branco/Nogal', '999,00', 'T240426', '869049', '154cm x 95cm x 180cm x 192cm'),
  p(74, 'Cama Office Adulto Multifuncional com 6 Gavetas e Escrivaninha /Freijó', '999,00', 'T1909', '923006', '41cm x 96cm x 178cm x 195cm x 158cm'),
  p(75, 'Cama Alta Beliche Office Adulto Multifuncional com 6 Gavetas Micenas', '999,00', 'T040926', '923006', '41cm x 96cm x 178cm x 195cm x 158cm', 'Mesmo SKU (923006) e mesmas dimensões da p. 74, com código de promoção e nome diferentes.'),
  p(76, 'Cama Alta Infantil/juvenil Star Plus Office Multifuncional Natural/Menta', '1.299,00', 'T270226', '865863', '178cm x 96cm x 237cm'),
  p(77, 'Cama Casal em MDP 193cm x 144cm Mônaco', '299,00', 'T041226', '728755'),
  p(78, 'Cama Casal em MDP 193cm x 144cm Mônaco', '299,00', 'T271126', '728755'),
  p(79, 'Cama Casal em MDF Marrom', '599,00', 'T061126', '352175'),
  p(80, 'Cama Queen em Madeira Maciça Nordik Marrom/Caramel', '1.199,00', 'T231026', '978610369', '104cm x 218cm x 178cm'),
  p(81, 'Cama Box Casal Queen Mônaco e Mesa de Cabeceira Veronna Bege/Cinamomo', '699,00', 'T280826', '909543', '148cm x 115cm x 214cm'),
  p(82, 'Cama Box Casal Queen 203CMX164CM Mônaco com Cabeceira Extensivel e 2 Mesas de Cabeceiras', '699,00', 'T080826', '909543', '148cm x 115cm x 214cm', 'Mesmo SKU (909543) e mesmas dimensões da p. 81, com nome diferente.'),
  p(83, 'Cama Casal em MDF Marrom', '599,00', 'T310726', '352175', '148cm x 115cm x 214cm'),
  p(84, 'Colchão Viúva Montreal D45 128x188x17 Cinza/Grafite', '799,00', 'T030726', '851962'),
  p(85, 'Cama Casal/Queen com Cabeceira e Mesa de Apoio Samambaia Freijó', '1.499,00', 'T120626', '704736', '202cm x 95cm x 227cm'),
  p(86, 'Cama Casal/Queen com Cabeceira e Mesa de Apoio Samambaia', '999,00', 'T2609', '704736', '28cm x 130cm x 202cm x 95cm x 227cm'),
  p(87, 'Cama Casal Multifuncional Madeira Maciça 6 Gavetas Charme Branco Lavado', '1.199,00', 'T2208', '170144', '199cm x 47cm x 203cm'),
  p(88, 'Cama Articulada de Casal com 2 Nichos CM8016 Amendoa', '499,00', 'T3005', '8', '193cm x 140cm x 189cm', 'SKU incompleto no PDF: aparece apenas "8".'),
  p(89, 'Cama Casal MDF Safira Cinamomo', '499,00', 'T1605', '728749', '115cm x 198cm x 146cm', 'No PDF o número 728749 aparece sem o rótulo "SKU:".'),
  p(90, 'Cama BauCasal com Gavetas Jade Jequitibá', '1.299,00', 'C2804', '873154', '89cm x 200cm x 219cm'),
]

const sala: Produto[] = [
  p(92, 'Kit de 6 Divisórias de Ambiente WPC - Mogno Formaco Decor 270cm x 10cm x 3,5', '699,00', 'T111226', '296147438', '270cm x 10cm x 3,5'),
  p(93, 'Sofá de Canto 5 Lugares Base Madeira Maciça Barcelona', '2.399,00', 'T271126', '761274675', '78cm x 93cm x 186cm x 241cm x 78cm x 163cm'),
  p(94, 'Rack para TV até 75 Polegadas Planejado 210cm Aruá Branco/Off-White', '799,00', 'T231026', '955633557'),
  p(95, 'Painel Liso para TV até 48 Polegadas Planejado 120x250cm Aruá Off White', '599,00', 'T231026', '899354866'),
  p(96, 'Painel Liso para TV até 32 Polegadas Planejado 80x250cm Aruá Off White', '499,00', 'T231026', '528587850'),
  p(97, 'Tapete 300x350cm ItapuaMaster N Tapetes São Carlos Camurça', '799,00', 'C1003', '847437'),
  p(98, 'Tapete 100x150cm RustikSisal Tapetes São Carlos Sisal', '199,00', 'C1703', '899194'),
  p(99, 'Tapete 250x350cm Milano Tapetes São Carlos Brera', '899,00', 'T2006', '899168'),
  p(100, 'Tapete 250x350cm New BoucleTapetes São Carlos Sergipe', '1.599,00', 'T2507', '135365'),
  p(101, 'Tapete 150x200cm Glamour Tapetes São Carlos Inox', '499,00', 'C1408', '847787', '178cm x 96cm x 237cm', 'A dimensão impressa (178cm x 96cm x 237cm) não confere com o tamanho 150x200cm do título; é a mesma da p. 76.'),
]

const guardaRoupas: Produto[] = [
  p(103, 'Guarda Roupa com Espelho Casal 3 Portas 6 Gavetas 100% MDF Miami', '2.599,00', 'T181226', '853500', '230cm x 273cm x 62cm'),
  p(104, 'Guarda-Roupa Casal 100% MDF 3 Portas de Correr 6 Gavetas Marrom Cinamomo Vegas', '1.499,00', 'T181226', '832792', '241cm x 55cm x 218cm'),
  p(105, 'Guarda-Roupa Casal 3 Portas 9 Gavetas com Espelho Luana Cinamomo/OffWhite', '999,00', 'T181226', '831064', '218cm x 180cm x 47cm'),
  p(106, 'Cômoda Caribe Bege/Cinamomo/Off White', '299,00', 'T181226', '980284', '92cm x 120cm x 38cm'),
  p(107, 'Guarda Roupa de Canto Closet Planejado com 6 Prateleiras e Portas de Espelho Hera Marrom/Louro', '1.999,00', 'T111226', '894625', '240cm x 54cm x 91cm x 54cm x 84cm x 65cm x54cm'),
  p(108, 'Guarda Roupa Modulado 2 Portas 2 Gavetas San Diego Bege/Aveiro Oak/Cinza Urbano', '699,00', 'T041226', '875434', '225cm x 90cm x 46cm'),
  p(109, 'Guarda Roupa Modulado Canto Oblíquo 1 Porta San Diego Bege/Aveiro Oak/Cinza Urbano', '799,00', 'T041226', '875453', '225cm x 46cm x 82cm', 'No PDF a linha de dimensão aparece repetida duas vezes ("225cm x 46cm x 82cm").'),
  p(110, 'Guarda-Roupa Casal Reflecta 6 Portas 4 Gavetas com LED Cinamomo Bélgica', '2.899,00', 'T041226', '225161680', '235cm x 271cm x 58cm'),
  p(111, 'Mesa de Cabeceira 1 Gaveta Palhinha Pé Madeira Oslo Marrom', '399,00', 'T041226', '816550', undefined, SEM_DIM),
  p(112, 'Mesa de Cabeceira Módulo Esquerdo 2 Portas 1 Gaveta San Diego Bege', '499,00', 'T041226', '875827', '225cm x 46cm x 45cm'),
  p(113, 'Módulo Escrivaninha San Diego 1 Gaveta 2 Portas 80cm Aveiro Oak e Cinza Urbano Bege', '499,00', 'T041226', '875844', '225cm x 46cm x 80cm'),
  p(114, 'Módulo Ponte Aéreo Solteiro San Diego Bege/Aveiro Oak/Cinza Urbano', '399,00', 'T041226', '875833', '225cm x 46cm x 92cm'),
  p(115, 'Guarda Roupa Casal com Espelho e Pés 8 Portas e 6 Gavetas Master Cinza/Jatobá/Grafite', '1.499,00', 'T271126', '851229', '238cm x 222cm x 46cm'),
  p(116, 'Guarda-Roupa Casal 06 Portas 100% MDF Imperial Marrom/Cinamomo/Avelã', '2.199,00', 'T271126', '214085748', '240cm x 260cm x 54cm'),
  p(117, 'Kit 3 Gavetas Organizadoras 32,8cm x 30,8cm x 23,2cm Branco/Off White', '90,00', 'T131126', '978592', '23cm x 30cm x 32cm'),
  p(118, 'Guarda-Roupa Casal 6 Portas 8 Gavetas Cinamomo/Off White Portugal', '2.199,00', 'T061126', '814651', '234cm x 55cm x 270cm'),
  p(119, 'Guarda-Roupas Casal 6 Portas 6 Gavetas com Espelho Andréas Cinza/Nature', '1.699,00', 'T061126', '905049', undefined, SEM_DIM),
  p(120, 'Guarda-Roupa Casal com Espelho 2 Portas de Correr 7 Gavetas 100% MDF Branco Luminum', '3.199,00', 'T301026', '554498', '230cm x 207cm x 60', 'A última medida está sem unidade no PDF ("60").'),
  p(121, 'Guarda-Roupa Modulado Dormitório Casal Canto com 4 Portas Versatille Branco', '1.399,00', 'T231026', '262719910', '235cm x 135cm x 130cm x 45cm x 40cm x 89cm x 88cm'),
  p(122, 'Guarda Roupa de Canto Closet Planejado com 6 Prateleiras e Portas de Espelho Hera Marrom/Louro/Algodão', '2.599,00', 'T021026', '894627', '54cm x 91cm x 54cm x 240cm'),
  p(123, 'Guarda Roupa Casal 6 Portas com 9 Gavetas 100% MDF Urbano', '2.899,00', 'T021026', '844915', '243cm x 273cm x 55cm'),
  p(124, 'Guarda-Roupa 1 Porta Cancun Marrom/Jequitibá/Off White', '249,00', 'T180926', '637211', '200cm x 31cm x 46cm'),
  p(125, 'Guarda-Roupa Solteiro com Cama Solteiro 4 Portas 3 Gavetas Advantage Branco', '999,00', 'T180926', '908507697', undefined, SEM_DIM),
  p(126, 'Guarda-Roupa Closet Industrial para Casal de Ferro 2 Gavetas 5 Prateleiras Barcelona Marrom/Preto/de', '499,00', 'T170726', '672269543', '119cm x 187cm x 48cm', 'O nome termina em "Marrom/Preto/de" no PDF (texto cortado).'),
  p(127, 'Guarda Roupa Casal 3 Portas de Correr 6 Gavetas com Espelho 100% MDF Spazio Super Glass Branco', '3.299,00', 'T190626', '517287', undefined, 'O campo "Dimensão:" está em branco (e repetido) no PDF.'),
  p(128, 'Módulo Closet Smart Aéreo com Criado 2 Gavetas com Maleiro Branco', '899,00', 'T080526', '883136', '217cm x 185cm x 40cm'),
  p(129, 'Módulo para Guarda-roupa Smart Canto 1 Porta Branco', '399,00', 'T080526', '881995', '217cm x 46cm x 85cm'),
  p(130, 'Guarda Roupa Solteiro Modulado 4 Peças Elegance Níquel', '1.999,00', 'T170426', '870016', undefined, NAO_TEM_DIM),
  p(131, 'Kit 2 Portas para Guarda-roupa Modular 80cm Jade Avelã', '299,00', 'T060326', '975707', undefined, NAO_TEM_DIM),
  p(132, 'Ponte Modular 40cm com 1 Porta Jade Avelã', '199,00', 'T060326', '975702', undefined, NAO_TEM_DIM),
  p(133, 'Ponte para Mesa de Cabeceira com Prateleira Jade Avelã', '1.799,00', 'T060326', '975706', undefined, NAO_TEM_DIM + ' O preço (1.799,00) é muito acima do produto equivalente da p. 20 (459,00); confira se está correto.'),
  p(134, 'Ponte Modular 80cm com 2 Portas Jade Avelã', '299,00', 'T060326', '975701', undefined, NAO_TEM_DIM),
  p(135, 'Guarda-roupa Modular 80cm sem Portas com Prateleiras Jade Avelã', '699,00', 'T060326', '975692', '200cm x 80cm x 54cm x 6cm'),
  p(136, 'Guarda-roupa de Canto Reto Modular 95cm sem Portas com Cabideiros Jade Avelã', '999,00', 'T060326', '975699', '200cm x 95cm x 95cm x 54cm x 54cm'),
  p(137, 'Módulo Closet Smart Aéreo com Criado 2 Gavetas com Maleiro Cinamomo/Off White', '699,00', 'T060226', '883139', '217cm x 40cm x 185cm'),
  p(138, 'Estante Nicho Módulo 45cm X 120cm Frame Acácia', '299,00', 'T230126', '983135', '120cm x 45cm x 44cm 42cm'),
  p(139, 'Módulo Guarda-Roupa Innova Reflecta 1 Porta com LED 100% MDF Off White', '1.923,00', 'T160126', '518225537', '240cm x 52cm'),
  p(140, 'Guarda-roupa Modular 40cm 1 Porta com Prateleiras Jade', '599,00', 'C1903', '917403', '6cm x 40cm x 54cm x 200cm', 'O PDF traz a observação "A cada 02 unidades" abaixo do preço.'),
  p(141, 'Armário 2 Portas Aço 4 Prateleiras AP409SL Branco', '799,00', 'C1203', '646587', '40cm x 192cm x 80cm'),
]

const bebes: Produto[] = [
  p(143, 'Berço Mini Cama Alegria Bege/Nature/Branco', '599,00', 'T091026', '798229', '135cm x 85cm x 118cm'),
  p(144, 'Berço Mini Cama Alegria Bege/Nature/Branco', '599,00', 'T180926', '798229', undefined, SEM_DIM + ' (A p. 143 traz 135cm x 85cm x 118cm para o mesmo SKU.)'),
  p(145, 'Cama Montessoriana de Solteiro com Escada e Escorrega Affetto Branco', '499,00', 'T240426', '891495', '68cm x 86cm x 193cm'),
  p(146, 'Cama Infantil em Ferro 199x110x95 Cm Hope Azul', '1.399,00', 'T270326', '968601', '95cm x 200cm x 113cm'),
  p(147, 'Cama Solteiro Infantil com Escada e 2 Baús Serena Branco', '599,00', 'T270226', '857568', '43cm x 194cm x 96cm 78cm'),
  p(148, 'Nicho Retangular 2 Portas 230 Branco/Rosa', '199,00', 'T130226', '287946', '205cm x 46cm x 133cm'),
  p(149, 'Mini Cama Infantil com Proteção Lateral 1590 Baby Branco/Rosa', '249,00', 'T130226', '282302', '155cm x 68cm'),
  p(150, 'Kit CapitonêBerço 2 Peças Elô Corino Branco', '299,00', 'T2908', '523483', '4cm x 62cm x 77cm'),
  p(151, '-Berço Evolutivo 2 em 1 com Pés e Palitos em Madeira Maciça Baby / Caramelo', '1.199,00', 'T0808', '980339', '75cm x 135cm x 85cm'),
  p(152, 'Cama MontessorianoReversível Casinha Garden Casatema Branco/Natural', '499,00', 'T2609', '837210', '185cm x 195cm x 95cm'),
]

const escritorio: Produto[] = [
  p(154, 'Escrivaninha Mesa Escritório em L Office Nt 2005 2 Gavetas 3 Portas 157cm Branco New', '399,00', 'T181226', '544542', undefined, SEM_DIM),
  p(155, 'Escrivaninha Mesa Escritório em L 160cm Preto', '449,00', 'T181226', '867060', undefined, SEM_DIM),
  p(156, 'Escrivaninha Mesa Escritório Madeira Maciça 125,6cm Aura Marrom/Garapa', '999,00', 'T181226', '778984020', undefined, SEM_DIM),
  p(157, 'Escrivaninha Mesa Escritório em L com Gaveteiro com Chave 120CMX150CM 150cm', '899,00', 'T250926', '968613', '120cm x 120cm x 76cm x 42cm'),
  p(158, 'Balcão Atendimento Recepção Consultório 120x60cm Marrom/Nogal', '299,00', 'T110926', '864811', '120cm x 60cm'),
  p(159, 'Balcão Atendimento Recepção Consultório com Gaveta 120x60cm Preto', '499,00', 'T280826', '864924', '71cm x 138cm x 135cm x 45cm', 'O SKU 864924 também aparece na p. 183 (Gabinete Suspenso Cecília).'),
  p(160, 'Escrivaninha em L ou Reta Oring 6 Gavetas 139,8cm', '999,00', 'T061126', '932642', '71cm x 138cm x 135cm x 45cm'),
  p(161, 'Balcão Atendimento Recepção Consultório 120x60cm Preto', '299,00', 'T140826', '864807', '114cm x 120cm x 60cm'),
  p(162, 'Balcão Atendimento Recepção Consultório 140x60cm com Gaveta Branco', '499,00', 'T080826', '864958', undefined, NAO_TEM_DIM),
  p(163, 'Escrivaninha em L ou Reta Oring 6 Gavetas 230cm Branco Branco', '899,00', 'T230326', '932642', '71cm x 138cm x 135cm x 45cm'),
  p(164, 'Balcão Atendimento Recepção Consultório 120x60cm Branco', '399,00', 'T060226', '864809', '98cm x 55cm x 191cm'),
  p(165, 'Mesa para Escritório de Reuniões 220cm Office Carvalho/Munique', '840,00', 'T160126', '932591', '77cm x 220cm x 91cm'),
  p(166, 'Balcão Atendimento Recepção Consultório 120x60cm Preto', '299,00', 'T1909', '864807', '114cm x 120cm x 60cm'),
  p(167, 'Balcão de Atendimento para Escritório/Recepção em L - Elegante e Funcional 147,7x147,7cm Carvalho/Branco', '1.199,00', 'T0404', '824534', '73cm x 147cm x 147cm x 114cm x 60cm'),
  p(168, 'Armário para Escritório Alto 2 Portas com Chave em TamburatoExecutiva Charuto/Preto', '999,00', 'T2305', '708767', '44cm x 89cm x 173cm'),
  p(169, 'Armário para Escritório Semi-Aberto2 Portas com Chave Branco', '349,00', 'T180725', '314793', '31cm x 178cm x 70cm'),
  p(170, 'Gaveteiro/Arquivo Executivo com Chave para Pasta Suspensa, 4 Gavetas, Tampo em TamburatoCharuto/Preto', '989,00', 'T2305', '696509', '44cm x 47cm x 132cm'),
  p(171, 'Armário LockerGuarda Volume Aço Light 4v 16 Portas Gr304/16 Cinza/Azul Delrei', '999,00', 'C2804', '931972', '32cm x 179cm x 138cm'),
  p(172, 'Gaveteiro Mapoteca para Escritório de Aço Fixa com 10 Gavetas Industrial Cinza', '5.000,00', 'T2305', '874029', '77cm x 120cm x 122cm'),
  p(173, 'Escrivaninha Industrial Mesa Escritório e Home Office em L 3 Gavetas 4 Nichos Home Office Ipê/Preto', '799,00', 'T071125', '824375', '75cm x 160cm x 136cm x 57cm x 45cm'),
  p(174, 'Mesa Escritório Com Regulagem De Altura Elétrica 120X60Cm Flexispot Grafite', '899,00', 'T3110', '928929554', '75cm x 160cm x 136cm x 57cm x 45cm', 'A dimensão impressa é idêntica à da p. 173 (escrivaninha em L) e não confere com o tamanho 120x60cm do título.'),
  p(175, 'Mesa Para Escritório Em L 130X130Cm Etp 1313 Maxxi Branco', '599,00', 'T1710', '851811', '130cm x 130xm', 'No PDF a dimensão está impressa como "130xm" (provável erro de digitação de "130cm").'),
  p(176, 'Mesa de Escritório em L Estilo Industrial 150x140cm Active Branco/Branco Chess', '399,00', 'T1010', '880573', '50cm x 150cm x 140cm x 45cm'),
  p(177, 'Escrivaninha de Canto 90x90cm Cubic Branco', '149,00', 'C1703', '693823', '32cm x 179cm x 138cm', 'A dimensão impressa é idêntica à do armário locker da p. 171 e não confere com o tamanho 90x90cm do título.'),
  p(178, 'Mesa para Escritório em L com Armário Lateral Pé Painel 150x150cm Preto/Marrom', '999,00', 'T2006', '906974', '45cm x 150cm'),
  p(179, 'Mesa de Escritório em TamburatoAcabamento em BP 150cm Rovere', '749,00', 'T2703', '837360', '74cm x 150cm x 59cm'),
  p(180, 'Mesa para Escritório em L Diretor em Tamburato Carvalho/Branco', '1.399,00', 'T0404', '824534', '75cm x 200cm x 180cm x 49cm', 'Mesmo SKU (824534) do balcão de atendimento da p. 167, com nome e preço diferentes.'),
]

const banheiros: Produto[] = [
  p(182, 'Gabinete de Banheiro 110cm com 2 Portas e Gavetas sem Cuba Antônia Preto/Mel/Grafite', '599,00', 'T091026', '867963', undefined, SEM_DIM + ' O SKU 867963 também aparece na p. 10 (Cristaleira Roma).'),
  p(183, 'Gabinete Suspenso para Banheiro Cecília 80cm com Cuba 3 Portas Mel/Arenas', '499,00', 'T091026', '864924', '62cm x 80cm'),
  p(184, 'Box para Banheiro de PVC 185x100cm Sanfonado Frontal Bcf Marrom/Bege', '499,00', 'T310726', '877576', '100cm x 185cm'),
  p(185, 'Conjunto Gabinete para Banheiro com Cuba de Sobrepor e Espelheira 60cm Avelato/Branco', '499,00', 'T120626', '898788', '52cm x 38cm x 17cm; 60cm x 41cm x 36cm'),
  p(186, 'Conjunto de Móveis para Banheiro 80cm Aurora Branco', '799,00', 'T230126', '110430809', '80cm x 40cm x 62cm; 80cm x 12cm x 61cm'),
  p(187, 'Kit Gabinete de Banheiro com Espelheira Boa Vista 60cm Branco', '359,00', 'T301225', '973705', '57cm x 33cm x 45cm x 45cm x57cm'),
  p(188, 'Espelho para Banheiro Redondo Ripy 100cm Branco', '559,98', undefined, '880318', '100cm x 80cm', 'Esta página não traz código de promoção.'),
  p(189, 'Guarda-roupa Modular 80cm sem Portas com Prateleiras Jade', '699,00', 'T1303', '913251', '72cm x 14cm x 100cm', 'O nome impresso (guarda-roupa modular) não combina com a imagem e as dimensões da página, que mostram um armário com espelho de banheiro.'),
  p(190, 'Armário para Banheiro Suspenso Ripy60cm Wood', '499,00', 'T0505', '896337', '38cm x 40cm x 60cm'),
  p(191, 'Gabinete de Banheiro Suspenso 70cm Laura com 1 Porta e 2 Prateleiras com Cuba Branco', '579,98', 'T1303', '880089', '70cm x 60cm'),
  p(192, 'Gabinete Para Banheiro Em Aço 3 Gavetas Ameixa Branco', '1.018,49', 'T1303', '739064', '35cm x 54cm x 36cm'),
  p(193, 'Gabinete para Banheiro em Aço 3 Gavetas 81cm Damasco Branco', '1.199,24', 'T1303', '739108', '81cm x 54cm x 36cm'),
  p(194, 'Gabinete Para Banheiro Com Espelheira E Cuba Bn3623 Mármore Branco', '808,86', 'T1303', '840441', '60cm x 54cm x 15cm; 38cm x 46cm x 60cm'),
  p(195, 'Prateleira Em Porcelanato Para Banheiro Ripy 100Cm Calacata', '699,00', 'T3110', '885720', '70cm x 60cm', 'A dimensão impressa (70cm x 60cm) não confere com o tamanho 100cm do título.'),
  p(196, 'Bancada em Porcelanato 100cm com Cuba Esculpida Ripy Calacata', '2.411,08', 'T1303', '879578', '100cm x 45cm'),
  p(197, 'Bancada em Porcelanato para Banheiro Completa Alto Padrão 100cm Com Cuba Esculpida Preto', '1.994,97', 'T1303', '841385', '100cm x 45cm'),
  p(198, 'Prateleira em Porcelanato para Banheiro Ripy 70 Travertino', '871,08', 'T1303', '949259', '70cm x 40cm'),
  p(199, 'Cuba de Apoio para Banheiro Rt45 Messina Compace Branco', '311,08', 'T1303', '503756', '44cm x 35cm'),
  p(200, 'Cuba de Semi Encaixe para Banheiro Xq395 Quadrada Compace Branco', '404,42', 'T1303', '537242', '39cm x 37cm'),
  p(201, 'Torneira Misturador Docol Invicta de Bancada Cromada Cromado', '815,00', 'T1303', '722706', undefined, NAO_TEM_DIM),
]

export const secoes: Secao[] = [
  { id: 'cozinha', titulo: 'Armários de Cozinha', paginas: 'pp. 3–35', produtos: cozinha },
  { id: 'mesas', titulo: 'Mesas de Jantar', paginas: 'pp. 37–50', produtos: mesas },
  { id: 'camas', titulo: 'Camas e Cabeceiras', paginas: 'pp. 52–90', produtos: camas },
  { id: 'sala', titulo: 'Sala de Estar', paginas: 'pp. 92–101', produtos: sala },
  { id: 'guarda-roupas', titulo: 'Guarda-Roupas e Closet', paginas: 'pp. 103–141', produtos: guardaRoupas },
  { id: 'bebes', titulo: 'Bebês e Crianças', paginas: 'pp. 143–152', produtos: bebes },
  { id: 'escritorio', titulo: 'Escritório', paginas: 'pp. 154–180', produtos: escritorio },
  { id: 'banheiros', titulo: 'Banheiros', paginas: 'pp. 182–201', produtos: banheiros },
]

export const contato = {
  nome: 'OUTELETRO BH',
  descricao: 'Móveis & Decoração & Construção',
  endereco: 'Av. Brg. Eduardo Gomes, 380 - Glória, Belo Horizonte, Brazil',
  cep: '30870100',
  whatsapp: '(31) 99082-1040',
  whatsappLink: 'https://wa.me/5531990821040',
  instagram: '@outeletrobh',
  instagramLink: 'https://www.instagram.com/outeletrobh',
}
