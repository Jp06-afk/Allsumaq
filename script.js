// Configuracion y datos de establecimientos
window.CONFIG_MAPA = {
    centro: [-12.082, -77.035],
    zoom: 14,
    tiles: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    distritos: {
    lince: { nombre: "Lince", centro: [-12.082, -77.035] },
    brena: { nombre: "Breña", centro: [-12.059, -77.05] },
    victoria: { nombre: "La Victoria", centro: [-12.074, -77.019] },
    "jesus-maria": { nombre: "Jesús María", centro: [-12.077, -77.048] },
    "surco": { nombre: "Santiago de Surco", centro: [-12.142, -76.990] },
    "chorrillos": { nombre: "Chorrillos", centro: [-12.184, -77.010] },
    "villa-el-salvador": { nombre: "Villa El Salvador", centro: [-12.211, -76.943] },
    "villa-maria-del-triunfo": { nombre: "Villa María del Triunfo", centro: [-12.185, -76.950] },
    },
};

window.ESTABLECIMIENTOS = [
    {
    id: "buena-sazon",
    nombre: "Rest. La Buena Sazón",
    plato: "Sangrecita salteada con papas",
    distritoId: "jesus-maria",
    coordenadas: [-12.07520, -77.04778],
    precio: 15,
    tipo: "salteado",
    hierro: "hemo",
    ingredientes: "sangrecita, papa, cebolla, ajo y ají amarillo",
    imagen: "platos/plato-1.webp",
    imagenPlatoTransparente: "platos/plato-1.png",
    imagenEstablecimiento: "lugar/point-1.png",
    direccion: "Zona de Jesús María, Lima. Referencia: -12.07520, -77.04778",
    horario: "Lunes a sábado, 8:00 a. m. - 5:00 p. m.",
    tipoEstablecimiento: "Restaurante criollo",
    descripcion:
    "Propuesta criolla de Jesús María que presenta sangrecita salteada con papas como alternativa tradicional. Combina una preparación de origen animal con una guarnición cotidiana.",
    descripcionPlato:
    "Sangrecita de textura menuda y suave, salteada con cebolla, ajo y un toque de ají amarillo. Las papas de bordes dorados contrastan con el aderezo jugoso y los tonos oscuros de la sangrecita, en una preparación de sabor criollo y picor ligero.",
    },
    {
    id: "el-encuentro",
    nombre: "Rest. El Encuentro",
    plato: "Bazo de res encebollado",
    distritoId: "lince",
    coordenadas: [-12.08245, -77.03409],
    precio: 16,
    tipo: "salteado",
    hierro: "hemo",
    ingredientes: "bazo de res, cebolla, arroz, ajo, ají amarillo y comino",
    imagen: "platos/plato-2.webp",
    imagenPlatoTransparente: "platos/plato-2.png",
    imagenEstablecimiento: "lugar/point-2.png",
    direccion: "Zona de Lince, Lima. Referencia: -12.08245, -77.03409",
    horario: "Lunes a sábado, 11:00 a. m. - 5:00 p. m.",
    tipoEstablecimiento: "Restaurante",
    descripcion: "En esta ficha de Lince, el bazo encebollado representa una opción de cocina casera acompañada de arroz. Está pensado para explorar preparaciones menos habituales en el buscador.",
    descripcionPlato: "Láminas de bazo bañadas en un encebollado de ajo, ají amarillo y una pizca de comino. La cebolla queda suave y brillante, mientras la carne conserva una textura tierna con un punto firme; se sirve sobre arroz blanco que recoge los jugos del aderezo."
    },
    {
    id: "tradicion-criolla",
    nombre: "Rest. Tradición Criolla",
    plato: "Cau cau de bofe",
    distritoId: "brena",
    coordenadas: [-12.06614, -77.04744],
    precio: 14,
    tipo: "guiso",
    hierro: "hemo",
    ingredientes: "bofe, papa, hierbabuena, cebolla, ajo, ají amarillo y palillo",
    imagen: "platos/plato-3.webp",
    imagenPlatoTransparente: "platos/plato-3.png",
    imagenEstablecimiento: "lugar/point-3.png",
    direccion: "Zona de Breña, Lima. Referencia: -12.06614, -77.04744",
    horario: "Lunes a domingo, 11:00 a. m. - 6:00 p. m.",
    tipoEstablecimiento: "Restaurante criollo",
    descripcion: "Esta propuesta de cocina criolla de Breña destaca el cau cau de bofe, un guiso de papa y hierbabuena. Recupera una preparación tradicional de la mesa limeña.",
    descripcionPlato: "Cubitos de bofe y papa cocidos en un aderezo de cebolla, ajo y ají amarillo, con el color dorado del palillo. El guiso queda espeso, con papas suaves y bofe de textura ligeramente elástica; la hierbabuena aporta un aroma fresco que acompaña cada cucharada."
    },
    {
    id: "don-luis",
    nombre: "Anticuchería Don Luis",
    plato: "Anticuchos con papas",
    distritoId: "victoria",
    coordenadas: [-12.07514, -77.02356],
    precio: 12,
    tipo: "parrilla",
    hierro: "hemo",
    ingredientes: "corazón de res, papa, choclo, ají panca, ajo, comino y vinagre",
    imagen: "platos/plato-4.webp",
    imagenPlatoTransparente: "platos/plato-4.png",
    imagenEstablecimiento: "lugar/point-4.png",
    direccion: "Zona de La Victoria, Lima. Referencia: -12.07514, -77.02356",
    horario: "Martes a domingo, 5:00 p. m. - 11:00 p. m.",
    tipoEstablecimiento: "Anticuchería",
    descripcion: "Anticuchería de ejemplo en La Victoria centrada en la preparación a la parrilla. Los anticuchos con papa y choclo permiten representar una alternativa habitual de comida vespertina.",
    descripcionPlato: "Trozos de corazón macerados con ají panca, ajo, comino y vinagre, llevados a la parrilla hasta lograr una superficie tostada. El adobo rojizo deja un sabor profundo y ligeramente ahumado; las papas suaves y el choclo de granos dulces equilibran la textura firme de los anticuchos."
    },
    {
    id: "cocina-natural",
    nombre: "Rest. Cocina Natural",
    plato: "Tarwi guisado con verduras",
    distritoId: "victoria",
    coordenadas: [-12.06547, -77.01033],
    precio: 22,
    tipo: "guiso",
    hierro: "no-hemo",
    ingredientes: "tarwi, zanahoria, pimiento, cebolla, ajo y ají amarillo",
    imagen: "platos/plato-5.webp",
    imagenPlatoTransparente: "platos/plato-5.png",
    imagenEstablecimiento: "lugar/point-5.png",
    direccion: "Zona de La Victoria, Lima. Referencia: -12.06547, -77.01033",
    horario: "Lunes a sábado, 9:00 a. m. - 7:00 p. m.",
    tipoEstablecimiento: "Restaurante de comida saludable",
    descripcion: "Propuesta de alimentación vegetal en La Victoria que incluye tarwi guisado con zanahoria y pimiento. Presenta una leguminosa andina como ingrediente central.",
    descripcionPlato: "Tarwi guisado en un aderezo suave de cebolla, ajo y ají amarillo, con zanahoria y pimiento. Los granos claros, de interior mantecoso y consistencia firme, quedan envueltos en una salsa ligera donde resaltan los colores de las verduras y su dulzor natural."
    },
    {
    id: "brasas-barrio",
    nombre: "Rest. Brasas del Barrio",
    plato: "Bofe a la parrilla con papas",
    distritoId: "victoria",
    coordenadas: [-12.06110, -77.00774],
    precio: 19,
    tipo: "parrilla",
    hierro: "hemo",
    ingredientes: "bofe de res, papa, ají panca, ajo, comino y vinagre",
    imagen: "platos/plato-6.webp",
    imagenPlatoTransparente: "platos/plato-6.png",
    imagenEstablecimiento: "lugar/point-6.png",
    direccion: "Zona de La Victoria, Lima. Referencia: -12.06110, -77.00774",
    horario: "Martes a domingo, 12:00 p. m. - 10:00 p. m.",
    tipoEstablecimiento: "Restaurante de parrillas",
    descripcion: "Alternativa de parrilla de La Victoria que presenta bofe acompañado de papas y ají. La ficha permite explorar una víscera preparada fuera del guiso habitual.",
    descripcionPlato: "Bofe sazonado con ají panca, ajo, comino y vinagre, dorado a la parrilla para concentrar el sabor del adobo. Su superficie tostada y ligeramente crujiente contrasta con el interior firme y poroso, acompañado de papas suaves y los tonos rojizos del ají."
    },
    {
    id: "olla-victoria",
    nombre: "Rest. La Olla de la Victoria",
    plato: "Lentejas guisadas con verduras",
    distritoId: "victoria",
    coordenadas: [-12.07645, -77.01602],
    precio: 9,
    tipo: "guiso",
    hierro: "no-hemo",
    ingredientes: "lentejas, zanahoria, espinaca, cebolla y ajo",
    imagen: "platos/plato-7.webp",
    imagenPlatoTransparente: "platos/plato-7.png",
    imagenEstablecimiento: "lugar/point-7.png",
    direccion: "Zona de La Victoria, Lima. Referencia: -12.07645, -77.01602",
    horario: "Lunes a sábado, 8:00 a. m. - 4:00 p. m.",
    tipoEstablecimiento: "Restaurante de menú",
    descripcion: "Restaurante de menú de referencia en La Victoria que propone lentejas guisadas con zanahoria y espinaca. Se enfoca en una combinación vegetal cotidiana y económica.",
    descripcionPlato: "Lentejas guisadas con cebolla y ajo, en un jugo espeso que recoge el dulzor de la zanahoria. Los granos tiernos se mezclan con espinaca suave, formando un plato de tonos pardos, verdes y naranjas, con textura cremosa y pequeños trozos de verdura en cada cucharada."
    },
    {
    id: "sazon-mercado",
    nombre: "Rest. Sazón del Mercado",
    plato: "Hígado de pollo salteado",
    distritoId: "victoria",
    coordenadas: [-12.064661, -77.01475],
    precio: 12,
    tipo: "salteado",
    hierro: "hemo",
    ingredientes: "hígado de pollo, cebolla, arroz, ajo y ají amarillo",
    imagen: "platos/plato-8.webp",
    imagenPlatoTransparente: "platos/plato-8.png",
    imagenEstablecimiento: "lugar/point-8.png",
    direccion: "Zona de La Victoria, Lima. Referencia: -12.064661, -77.01475",
    horario: "Lunes a sábado, 7:00 a. m. - 3:00 p. m.",
    tipoEstablecimiento: "Puesto de comida",
    descripcion: "Puesto de comida de ejemplo en La Victoria con hígado de pollo salteado, cebolla y arroz. Representa una alternativa de comida preparada para el almuerzo.",
    descripcionPlato: "Higaditos de pollo salteados con cebolla y un aderezo de ajo y ají amarillo. Quedan dorados por fuera y suaves al comer, cubiertos por jugos brillantes y acompañados de arroz blanco; las tiras de cebolla aportan dulzor y un contraste ligero de textura."
    },
    {
    id: "fogon-victoriano",
    nombre: "Rest. Fogón Victoriano",
    plato: "Anticuchos de corazón",
    distritoId: "victoria",
    coordenadas: [-12.05977, -77.02961],
    precio: 15,
    tipo: "parrilla",
    hierro: "hemo",
    ingredientes: "corazón de res, papa, choclo, ají panca, ajo, comino y vinagre",
    imagen: "platos/plato-9.webp",
    imagenPlatoTransparente: "platos/plato-9.png",
    imagenEstablecimiento: "lugar/point-9.png",
    direccion: "Zona de La Victoria, Lima. Referencia: -12.05977, -77.02961",
    horario: "Martes a domingo, 5:00 p. m. - 11:00 p. m.",
    tipoEstablecimiento: "Anticuchería",
    descripcion: "Ficha de anticuchería en La Victoria que presenta corazón de res a la parrilla con papa y choclo. Es una referencia de la tradición anticuchera limeña.",
    descripcionPlato: "Corazón de res ensartado y pincelado con un adobo de ají panca, ajo, vinagre y comino. La parrilla dibuja bordes tostados sobre su superficie rojiza y deja un aroma ahumado; se acompaña de papas tiernas y choclo que aporta un contraste dulce al sabor del aderezo."
    },
    {
    id: "el-quinual",
    nombre: "Rest. El Quinual",
    plato: "Quinua guisada con lentejas",
    distritoId: "brena",
    coordenadas: [-12.05491, -77.04581],
    precio: 17,
    tipo: "guiso",
    hierro: "no-hemo",
    ingredientes: "quinua, lentejas, zanahoria, cebolla, ajo y comino",
    imagen: "platos/plato-10.webp",
    imagenPlatoTransparente: "platos/plato-10.png",
    imagenEstablecimiento: "lugar/point-10.png",
    direccion: "Zona de Breña, Lima. Referencia: -12.05491, -77.04581",
    horario: "Lunes a sábado, 9:00 a. m. - 5:00 p. m.",
    tipoEstablecimiento: "Restaurante de comida saludable",
    descripcion: "Alternativa de cocina vegetal en Breña que reúne quinua, lentejas y zanahoria en un guiso. La combinación aporta variedad de granos y legumbres al catálogo.",
    descripcionPlato: "Guiso espeso de quinua y lentejas con un sofrito de cebolla, ajo y una pizca de comino. Los pequeños granos de quinua se mezclan con lentejas tiernas y cubitos naranjas de zanahoria, dando una textura cremosa con pequeños contrastes y un aroma de cocción lenta."
    },
    {
    id: "bocados-barrio",
    nombre: "Rest. Bocados del Barrio",
    plato: "Bofe salteado con papas",
    distritoId: "brena",
    coordenadas: [-12.05754, -77.04193],
    precio: 14,
    tipo: "salteado",
    hierro: "hemo",
    ingredientes: "bofe de res, papa, cebolla, ajo y ají amarillo",
    imagen: "platos/plato-11.webp",
    imagenPlatoTransparente: "platos/plato-11.png",
    imagenEstablecimiento: "lugar/point-11.png",
    direccion: "Zona de Breña, Lima. Referencia: -12.05754, -77.04193",
    horario: "Lunes a sábado, 11:00 a. m. - 6:00 p. m.",
    tipoEstablecimiento: "Restaurante",
    descripcion: "Propuesta de restaurante de Breña con bofe salteado, cebolla y papas. Representa una preparación tradicional que permite conocer otras fuentes animales de hierro.",
    descripcionPlato: "Trozos de bofe salteados a fuego vivo con cebolla, ajo y ají amarillo, hasta tomar un ligero dorado. El bofe conserva una textura porosa y firme, acompañado de papas suaves y cebolla brillante que envuelve el conjunto en un aderezo de picor moderado."
    },
    {
    id: "granos-oro",
    nombre: "Rest. Granos de Oro",
    plato: "Frejoles negros guisados",
    distritoId: "brena",
    coordenadas: [-12.05889, -77.05558],
    precio: 10,
    tipo: "guiso",
    hierro: "no-hemo",
    ingredientes: "frejoles negros, arroz, ajo",
    imagen: "platos/plato-12.webp",
    imagenPlatoTransparente: "platos/plato-12.png",
    imagenEstablecimiento: "lugar/point-12.png",
    direccion: "Zona de Breña, Lima. Referencia: -12.05889, -77.05558",
    horario: "Lunes a sábado, 8:00 a. m. - 4:00 p. m.",
    tipoEstablecimiento: "Restaurante de menú",
    descripcion: "Menú de referencia en Breña que pone en primer plano los frejoles negros guisados con arroz. Su combinación destaca el uso de legumbres en una comida casera.",
    descripcionPlato: "Frejoles negros cocidos hasta formar un caldo espeso, con ajo dorado que resalta su sabor terroso y suave. Los granos conservan la piel delicada y un interior cremoso, servidos junto a arroz blanco y suelto que destaca frente al tono oscuro del guiso."
    },
    {
    id: "sangrecita-casa",
    nombre: "Rest. Sangrecita de la Casa",
    plato: "Sangrecita salteada con yuca",
    distritoId: "brena",
    coordenadas: [-12.06361, -77.05287],
    precio: 11,
    tipo: "salteado",
    hierro: "hemo",
    ingredientes: "sangrecita, yuca, cebolla, ajo y ají amarillo",
    imagen: "platos/plato-13.webp",
    imagenPlatoTransparente: "platos/plato-13.png",
    imagenEstablecimiento: "lugar/point-13.png",
    direccion: "Zona de Breña, Lima. Referencia: -12.06361, -77.05287",
    horario: "Lunes a sábado, 7:00 a. m. - 2:00 p. m.",
    tipoEstablecimiento: "Puesto de comida",
    descripcion: "Puesto de comida de ejemplo en Breña cuyo plato de referencia es sangrecita salteada con yuca. Presenta una opción de preparación sencilla con acompañamiento de raíz cocida.",
    descripcionPlato: "Sangrecita salteada con un aderezo de ajo, cebolla y ají amarillo, de sabor cálido y picor suave. Su textura fina y desmenuzada se sirve junto a trozos de yuca blanca, suaves y harinosos, que contrastan con el color oscuro y el brillo del salteado."
    },
    {
    id: "tradicion-brena",
    nombre: "Rest. La Tradición de Breña",
    plato: "Cau cau de mondongo",
    distritoId: "brena",
    coordenadas: [-12.05103, -77.04765],
    precio: 13,
    tipo: "guiso",
    hierro: "hemo",
    ingredientes: "mondongo, papa, hierbabuena, cebolla, ajo, ají amarillo y palillo",
    imagen: "platos/plato-14.webp",
    imagenPlatoTransparente: "platos/plato-14.png",
    imagenEstablecimiento: "lugar/point-14.png",
    direccion: "Zona de Breña, Lima. Referencia: -12.05103, -77.04765",
    horario: "Lunes a domingo, 11:00 a. m. - 5:00 p. m.",
    tipoEstablecimiento: "Restaurante criollo",
    descripcion: "Propuesta de restaurante criollo de Breña dedicada al cau cau de mondongo. Este plato utiliza papa y hierbabuena en una combinación reconocible de la gastronomía limeña.",
    descripcionPlato: "Mondongo tierno y papas en cubos, envueltos en una salsa amarilla de cebolla, ajo, ají y palillo. La papa espesa el guiso y acompaña la textura suave y ligeramente elástica del mondongo; la hierbabuena picada deja un aroma fresco sobre su superficie dorada."
    },
    {
    id: "quinua-saludable",
    nombre: "Rest. Quinua Saludable",
    plato: "Quinua salteada con espinaca",
    distritoId: "lince",
    coordenadas: [-12.08622, -77.02667],
    precio: 16,
    tipo: "salteado",
    hierro: "no-hemo",
    ingredientes: "quinua, espinaca, pimiento, ajo, limón y aceite",
    imagen: "platos/plato-15.webp",
    imagenPlatoTransparente: "platos/plato-15.png",
    imagenEstablecimiento: "lugar/point-15.png",
    direccion: "Zona de Lince, Lima. Referencia: -12.08622, -77.02667",
    horario: "Lunes a sábado, 8:00 a. m. - 7:00 p. m.",
    tipoEstablecimiento: "Restaurante de comida saludable",
    descripcion: "Alternativa vegetal de Lince que presenta quinua salteada con espinaca y pimiento. Permite identificar una preparación con cereales andinos y verduras.",
    descripcionPlato: "Quinua salteada con ajo y unas gotas de limón, con granos sueltos y ligeramente húmedos. Entre ellos aparecen hojas verdes de espinaca y tiras de pimiento de color vivo, que conservan un punto firme y aportan dulzor frente al toque fresco del aliño."
    },
    {
    id: "sazon-lince",
    nombre: "Rest. Sazón de Lince",
    plato: "Bazo salteado con papas",
    distritoId: "lince",
    coordenadas: [-12.08073, -77.03634],
    precio: 15,
    tipo: "salteado",
    hierro: "hemo",
    ingredientes: "bazo de res, papa, cebolla, ajo y ají amarillo",
    imagen: "platos/plato-16.webp",
    imagenPlatoTransparente: "platos/plato-16.png",
    imagenEstablecimiento: "lugar/point-16.png",
    direccion: "Zona de Lince, Lima. Referencia: -12.08073, -77.03634",
    horario: "Lunes a sábado, 10:00 a. m. - 6:00 p. m.",
    tipoEstablecimiento: "Restaurante",
    descripcion: "Propuesta de restaurante en Lince con un salteado de bazo, papa y cebolla. Su preparación combina trozos de origen animal con una guarnición típica de la cocina casera.",
    descripcionPlato: "Bazo cortado en trozos y salteado con cebolla, ajo y ají amarillo hasta quedar cubierto por un aderezo brillante. Las papas doradas por fuera y suaves por dentro acompañan la textura firme de la carne, mientras la cebolla aporta un dulzor ligero al fondo picante."
    },
    {
    id: "parrillita-lince",
    nombre: "Rest. La Parrillita",
    plato: "Brochetas de hígado de res",
    distritoId: "lince",
    coordenadas: [-12.08678, -77.04237],
    precio: 18,
    tipo: "parrilla",
    hierro: "hemo",
    ingredientes: "hígado de res, pimiento, papa, ajo, limón y comino",
    imagen: "platos/plato-17.webp",
    imagenPlatoTransparente: "platos/plato-17.png",
    imagenEstablecimiento: "lugar/point-17.png",
    direccion: "Zona de Lince, Lima. Referencia: -12.08678, -77.04237",
    horario: "Martes a domingo, 12:00 p. m. - 10:00 p. m.",
    tipoEstablecimiento: "Restaurante de parrillas",
    descripcion: "Alternativa de parrilla en Lince que incorpora brochetas de hígado con pimiento y papa. La ficha destaca una forma distinta de presentar vísceras en una comida.",
    descripcionPlato: "Brochetas de hígado sazonadas con ajo, limón y comino, alternadas con pimiento y doradas a la parrilla. Los trozos tienen una superficie tostada y un centro de textura suave; el pimiento aporta dulzor y color, acompañado de papas cocidas que recogen los jugos."
    },
    {
    id: "olla-limena",
    nombre: "Rest. La Olla Limeña",
    plato: "Frejoles con quinua",
    distritoId: "lince",
    coordenadas: [-12.08794, -77.03419],
    precio: 13,
    tipo: "guiso",
    hierro: "no-hemo",
    ingredientes: "frejoles, quinua, ajo, cebolla",
    imagen: "platos/plato-18.webp",
    imagenPlatoTransparente: "platos/plato-18.png",
    imagenEstablecimiento: "lugar/point-18.png",
    direccion: "Zona de Lince, Lima. Referencia: -12.08794, -77.03419",
    horario: "Lunes a sábado, 11:00 a. m. - 5:00 p. m.",
    tipoEstablecimiento: "Restaurante criollo",
    descripcion: "Ficha de cocina criolla en Lince que combina frejoles con quinua. Su propuesta reúne una legumbre tradicional y un grano andino en una misma preparación.",
    descripcionPlato: "Frejoles suaves y de caldo cremoso, sazonados con ajo y cebolla dorados a fuego lento. La quinua aporta pequeños granos de textura delicada que se distinguen entre los frejoles, formando una combinación de tonos crema y dorados, con sabor a cocina casera."
    },
    {
    id: "buen-guiso",
    nombre: "Rest. El Buen Guiso",
    plato: "Lentejas guisadas con arroz",
    distritoId: "lince",
    coordenadas: [-12.08470, -77.03571],
    precio: 9,
    tipo: "guiso",
    hierro: "no-hemo",
    ingredientes: "lentejas, arroz, cebolla, ajo y comino",
    imagen: "platos/plato-19.webp",
    imagenPlatoTransparente: "platos/plato-19.png",
    imagenEstablecimiento: "lugar/point-19.png",
    direccion: "Zona de Lince, Lima. Referencia: -12.08470, -77.03571",
    horario: "Lunes a sábado, 8:00 a. m. - 4:00 p. m.",
    tipoEstablecimiento: "Restaurante de menú",
    descripcion: "Restaurante de menú de referencia en Lince que presenta lentejas con arroz. Es una combinación familiar de legumbres y cereal, útil para explorar opciones de presupuesto accesible.",
    descripcionPlato: "Lentejas cocidas lentamente con un aderezo de cebolla y ajo, y el aroma suave del comino. Se sirven cremosas, con algunos granos enteros y un jugo que se extiende sobre el arroz blanco y graneado, creando un contraste de texturas en cada bocado."
    },
    {
    id: "casa-grano",
    nombre: "Rest. Casa del Grano",
    plato: "Garbanzos guisados con verduras",
    distritoId: "jesus-maria",
    coordenadas: [-12.07272, -77.05031],
    precio: 12,
    tipo: "guiso",
    hierro: "no-hemo",
    ingredientes: "garbanzos, zanahoria, espinaca, cebolla, ajo y comino",
    imagen: "platos/plato-20.webp",
    imagenPlatoTransparente: "platos/plato-20.png",
    imagenEstablecimiento: "lugar/point-20.png",
    direccion: "Zona de Jesús María, Lima. Referencia: -12.07272, -77.05031",
    horario: "Lunes a sábado, 9:00 a. m. - 5:00 p. m.",
    tipoEstablecimiento: "Restaurante de comida saludable",
    descripcion: "Opción de alimentación basada en legumbres de Jesús María. El guiso de garbanzos con zanahoria y espinaca propone una combinación vegetal sencilla para el almuerzo.",
    descripcionPlato: "Garbanzos tiernos guisados sobre un sofrito de cebolla y ajo, perfumados con un toque de comino. Su interior cremoso contrasta con los cubitos de zanahoria y las hojas suaves de espinaca, que pintan de naranja y verde un guiso cálido y de jugo espeso."
    },
    {
        id: "surco-sabor-tinoco",
        nombre: "Rest. Sabor de Surco",
        plato: "Caigua rellena con higadito y cañihua",
        distritoId: "surco",
        coordenadas: [-12.14330, -76.98595],
        precio: 15,
        tipo: "guiso",
        hierro: "hemo",
        ingredientes: "caigua, hígado de pollo, cañihua, cebolla, ajo, ají amarillo, pan rallado, leche, aguaymanto, queso fresco, huevo sancochado, arroz y ensalada de col, zanahoria y rabanito",
        imagen: "platos/plato-21.png",
        imagenAlt: "Ilustración de referencia de comida",
        imagenPlatoTransparente: "platos/plato-21-sinfondo.png",
        encuadrePlato: { ancho: 1.0338, centroX: 0.516488, margenInferior: 0.108453 },
        imagenEstablecimiento: "lugar/point-21.png",
        direccion: "Referencia geográfica: Los 4 Sabores, Av. Andrés Tinoco 440, Santiago de Surco, Lima. Oferta del plato ilustrativa.",
        horario: "Lunes a sábado, 10:00 a. m. - 7:00 p. m.",
        tipoEstablecimiento: "Restaurante",
        referenciaReal: "Los 4 Sabores, Av. Andrés Tinoco 440",
        tiempoObtencion: 8,
        fuenteTiempo: "Simulación académica",
        descripcion: "Ficha académica de Santiago de Surco con caigua rellena con higadito y cañihua. El marcador corresponde a Los 4 Sabores, Av. Andrés Tinoco 440; el plato, precio, horario y tiempo de atención son ejemplos y deben confirmarse.",
        descripcionPlato: "Caiguas de pulpa suave rellenas de higadito y cañihua, sazonados con un aderezo de ajo, cebolla y ají amarillo. El queso aporta cremosidad y el aguaymanto una nota ácida; al abrir la caigua verde se descubre el relleno de granos menudos, acompañado de arroz y ensalada crujiente.",
        referenciasHierro: ["higadoPollo"],
        fuentePlato: "https://cdn.www.gob.pe/uploads/document/file/1304197/Segunda%20edici%C3%B3n%20del%20Recetario%20Andino.pdf",
        fuentePlatoNombre: "Minam · Recetario andino",
    },
    {
        id: "chorrillos-brasas-villa",
        nombre: "Rest. Brasas de Villa",
        plato: "Pollo a la plancha con ensalada",
        distritoId: "chorrillos",
        coordenadas: [-12.17317, -77.02005],
        precio: 18,
        tipo: "plancha",
        hierro: "hemo",
        ingredientes: "pechuga de pollo sin piel, lechuga, tomate, pepino, zanahoria, limón, ajo y aceite",
        imagen: "platos/plato-22.png",
        imagenAlt: "Ilustración de referencia de comida",
        imagenPlatoTransparente: "platos/plato-22-sinfondo.png",
        encuadrePlato: { ancho: 1.082382, centroX: 0.541599, margenInferior: 0.145441 },
        imagenEstablecimiento: "lugar/point-22.png",
        direccion: "Referencia geográfica: CoCo's Burger, Av. Defensores del Morro, Chorrillos, Lima. Oferta del plato ilustrativa.",
        horario: "Lunes a sábado, 11:00 a. m. - 9:00 p. m.",
        tipoEstablecimiento: "Restaurante de comida rápida",
        referenciaReal: "CoCo's Burger, Av. Defensores del Morro",
        tiempoObtencion: 12,
        fuenteTiempo: "Simulación académica",
        descripcion: "Ficha académica de Chorrillos con pollo a la plancha con ensalada. El marcador corresponde a CoCo's Burger, Av. Defensores del Morro; el plato, precio, horario y tiempo de atención son ejemplos y deben confirmarse.",
        descripcionPlato: "Pechuga sazonada con ajo y limón, cocinada a la plancha hasta formar una superficie dorada y un interior tierno. Se acompaña de lechuga, pepino, tomate y zanahoria con aliño cítrico, que suman frescura, textura crujiente y colores vivos alrededor del pollo.",
        referenciasHierro: ["pollo"],
        fuentePlato: "https://www.recetasnestle.com.pe/recetas/pollo-a-la-plancha",
        fuentePlatoNombre: "Recetas Nestlé · Pollo a la plancha",
    },
    {
        id: "vmt-sazon-miguel-iglesias",
        nombre: "Rest. Sazón del Triunfo",
        plato: "Quinua con pollo",
        distritoId: "villa-maria-del-triunfo",
        coordenadas: [-12.18502, -76.96043],
        precio: 15,
        tipo: "guiso",
        hierro: "hemo",
        ingredientes: "quinua, pollo sin piel, cebolla, ajo, ají amarillo, culantro, zanahoria y arvejas",
        imagen: "platos/plato-23.png",
        imagenAlt: "Ilustración de referencia de comida",
        imagenPlatoTransparente: "platos/plato-23-sinfondo.png",
        encuadrePlato: { ancho: 1.037137, centroX: 0.514855, margenInferior: 0.020508 },
        imagenEstablecimiento: "lugar/point-23.png",
        direccion: "Referencia geográfica: El Pollo 108, Av. Miguel Iglesias, Villa María del Triunfo, Lima. Oferta del plato ilustrativa.",
        horario: "Lunes a domingo, 11:00 a. m. - 9:00 p. m.",
        tipoEstablecimiento: "Restaurante de pollo",
        referenciaReal: "El Pollo 108, Av. Miguel Iglesias",
        tiempoObtencion: 10,
        fuenteTiempo: "Simulación académica",
        descripcion: "Ficha académica de Villa María del Triunfo con quinua con pollo. El marcador corresponde a El Pollo 108, Av. Miguel Iglesias; el plato, precio, horario y tiempo de atención son ejemplos y deben confirmarse.",
        descripcionPlato: "Quinua guisada con pollo en un aderezo de ajo, cebolla, ají amarillo y culantro. Los granos quedan húmedos y suaves alrededor de la carne tierna, con cubitos de zanahoria y arvejas que destacan en naranja y verde sobre el fondo cremoso del guiso.",
        referenciasHierro: ["quinua", "pollo"],
        fuentePlato: "https://www.gob.pe/institucion/minsa/noticias/34316-minsa-impulsa-consumode-quinua-a-base-de-novedosas-recetas",
        fuentePlatoNombre: "INS / Minsa · Recetario de la quinua",
    },
    {
        id: "vmt-menu-huascar",
        nombre: "Rest. Menú Huáscar",
        plato: "Sopa de quinua con pollo",
        distritoId: "villa-maria-del-triunfo",
        coordenadas: [-12.18029, -76.94529],
        precio: 9,
        tipo: "sopa",
        hierro: "hemo",
        ingredientes: "quinua, pollo sin piel, papa blanca, apio, nabo, poro, zanahoria, zapallo y orégano",
        imagen: "platos/plato-24.png",
        imagenAlt: "Ilustración de referencia de comida",
        imagenPlatoTransparente: "platos/plato-24-sinfondo.png",
        encuadrePlato: { ancho: 1.093238, centroX: 0.5, margenInferior: 0.004883 },
        imagenEstablecimiento: "lugar/point-24.png",
        direccion: "Referencia geográfica: Fuente de Soda Palomino, Av. Elías Aguirre 201, Villa María del Triunfo, Lima. Oferta del plato ilustrativa.",
        horario: "Lunes a sábado, 8:00 a. m. - 5:00 p. m.",
        tipoEstablecimiento: "Fuente de soda",
        referenciaReal: "Fuente de Soda Palomino, Av. Elías Aguirre 201",
        tiempoObtencion: 5,
        fuenteTiempo: "Simulación académica",
        descripcion: "Ficha académica de Villa María del Triunfo con sopa de quinua con pollo. El marcador corresponde a Fuente de Soda Palomino, Av. Elías Aguirre 201; el plato, precio, horario y tiempo de atención son ejemplos y deben confirmarse.",
        descripcionPlato: "Caldo de pollo con quinua y verduras, perfumado con apio, poro y orégano. Los granos pequeños y las papas suaves acompañan al pollo tierno, mientras el zapallo y la zanahoria dan al caldo un tono dorado y un dulzor ligero que se aprecia en cada cucharada.",
        referenciasHierro: ["quinua", "pollo"],
        fuentePlato: "https://portal.insnsb.gob.pe/logistica/app2/1/FICHAS%20TECNICAS%20-%20DIETAS%20COMPLETAS%202026%20ULTIMO%20ENVIADO.pdf",
        fuentePlatoNombre: "INSN San Borja · SND088-DC",
    },
    {
        id: "ves-chispa-criolla",
        nombre: "Rest. Chispa Criolla",
        plato: "Olluco guisado con sangrecita",
        distritoId: "villa-el-salvador",
        coordenadas: [-12.19851, -76.93988],
        precio: 13,
        tipo: "guiso",
        hierro: "hemo",
        ingredientes: "olluco, sangrecita de pollo, cebolla, ajo, ají amarillo, perejil y aceite",
        imagen: "platos/plato-25.png",
        imagenAlt: "Ilustración de referencia de comida",
        imagenPlatoTransparente: "platos/plato-25-sinfondo.png",
        encuadrePlato: { ancho: 1.054221, centroX: 0.514413, margenInferior: 0.014648 },
        imagenEstablecimiento: "lugar/point-25.png",
        direccion: "Referencia geográfica: La Chispa, Av. El Sol, Villa El Salvador, Lima. Oferta del plato ilustrativa.",
        horario: "Lunes a sábado, 11:00 a. m. - 6:00 p. m.",
        tipoEstablecimiento: "Restaurante",
        referenciaReal: "La Chispa, Av. El Sol",
        tiempoObtencion: 8,
        fuenteTiempo: "Simulación académica",
        descripcion: "Ficha académica de Villa El Salvador con olluco guisado con sangrecita. El marcador corresponde a La Chispa, Av. El Sol; el plato, precio, horario y tiempo de atención son ejemplos y deben confirmarse.",
        descripcionPlato: "Tiras de olluco cocidas en un aderezo de cebolla, ajo y ají amarillo, con sangrecita de textura fina. El olluco conserva un punto firme dentro del jugo espeso; sus tonos amarillos contrastan con la sangrecita oscura y el perejil verde que perfuma el plato.",
        referenciasHierro: ["sangrecita"],
        fuentePlato: "https://www.gob.pe/institucion/minsa/noticias/35712-preparaciones-ricas-nutritivas-y-balanceadas",
        fuentePlatoNombre: "INS / Minsa · La Mejor Receta",
    },
    {
        id: "ves-granos-alameda",
        nombre: "Rest. Granos de la Alameda",
        plato: "Tacu tacu de quinua",
        distritoId: "villa-el-salvador",
        coordenadas: [-12.21103, -76.94518],
        precio: 12,
        tipo: "plancha",
        hierro: "no-hemo",
        ingredientes: "quinua, frejoles, cebolla, ajo, ají amarillo y aceite",
        imagen: "platos/plato-26.png",
        imagenAlt: "Ilustración de referencia de comida",
        imagenPlatoTransparente: "platos/plato-26-sinfondo.png",
        encuadrePlato: { ancho: 1.034343, centroX: 0.511448, margenInferior: 0.022461 },
        imagenEstablecimiento: "lugar/point-26.png",
        direccion: "Referencia geográfica: Amorino Tortas, Av. Juan Velasco Alvarado, Villa El Salvador, Lima. Oferta del plato ilustrativa.",
        horario: "Lunes a sábado, 8:00 a. m. - 7:00 p. m.",
        tipoEstablecimiento: "Cafetería",
        referenciaReal: "Amorino Tortas, Av. Juan Velasco Alvarado",
        tiempoObtencion: 5,
        fuenteTiempo: "Simulación académica",
        descripcion: "Ficha académica de Villa El Salvador con tacu tacu de quinua. El marcador corresponde a Amorino Tortas, Av. Juan Velasco Alvarado; el plato, precio, horario y tiempo de atención son ejemplos y deben confirmarse.",
        descripcionPlato: "Quinua y frejoles unidos con un aderezo de cebolla, ajo y ají amarillo, y dorados en sartén. Se forma una costra fina y tostada que guarda un centro cremoso, donde todavía se distinguen los pequeños granos de quinua y el sabor suave de los frejoles.",
        referenciasHierro: ["quinua", "frejoles"],
        fuentePlato: "https://www.gob.pe/institucion/minsa/noticias/34316-minsa-impulsa-consumode-quinua-a-base-de-novedosas-recetas",
        fuentePlatoNombre: "INS / Minsa · Recetario de la quinua",
    },
    {
        id: "ves-sazon-revolucion",
        nombre: "Rest. Sazón de Villa",
        plato: "Pepián de choclo con pollo",
        distritoId: "villa-el-salvador",
        coordenadas: [-12.21151, -76.93824],
        precio: 11,
        tipo: "guiso",
        hierro: "hemo",
        ingredientes: "choclo, pollo sin piel, cebolla, ajo, ají amarillo, culantro y aceite",
        imagen: "platos/plato-27.png",
        imagenAlt: "Ilustración de referencia de comida",
        imagenPlatoTransparente: "platos/plato-27-sinfondo.png",
        encuadrePlato: { ancho: 1.115468, centroX: 0.550109, margenInferior: 0.005859 },
        imagenEstablecimiento: "lugar/point-27.png",
        direccion: "Referencia geográfica: Pollería El Real Sabor, Villa El Salvador, Villa El Salvador, Lima. Oferta del plato ilustrativa.",
        horario: "Lunes a domingo, 11:00 a. m. - 9:00 p. m.",
        tipoEstablecimiento: "Pollería",
        referenciaReal: "Pollería El Real Sabor, Villa El Salvador",
        tiempoObtencion: 10,
        fuenteTiempo: "Simulación académica",
        descripcion: "Ficha académica de Villa El Salvador con pepián de choclo con pollo. El marcador corresponde a Pollería El Real Sabor, Villa El Salvador; el plato, precio, horario y tiempo de atención son ejemplos y deben confirmarse.",
        descripcionPlato: "Crema espesa de choclo molido cocinada con cebolla, ajo y ají amarillo, acompañada de trozos tiernos de pollo. El dulzor del maíz se combina con el aroma del culantro, que deja pequeñas notas verdes sobre un pepián amarillo, suave y de textura ligeramente granulada.",
        referenciasHierro: ["pollo"],
        fuentePlato: "https://www.gob.pe/institucion/minsa/noticias/35712-preparaciones-ricas-nutritivas-y-balanceadas",
        fuentePlatoNombre: "INS / Minsa · La Mejor Receta",
    },
    {
        id: "ves-fogon-familiar",
        nombre: "Rest. Fogón Familiar",
        plato: "Arroz a la jardinera con sangrecita",
        distritoId: "villa-el-salvador",
        coordenadas: [-12.22554, -76.94027],
        precio: 17,
        tipo: "arroz",
        hierro: "hemo",
        ingredientes: "arroz, sangrecita de pollo, arvejas, zanahoria, pimiento, cebolla, ajo y aceite",
        imagen: "platos/plato-28.png",
        imagenAlt: "Ilustración de referencia de comida",
        imagenPlatoTransparente: "platos/plato-28-sinfondo.png",
        encuadrePlato: { ancho: 1.045872, centroX: 0.518349, margenInferior: 0.096491 },
        imagenEstablecimiento: "lugar/point-28.png",
        direccion: "Referencia geográfica: Pollería Lo de Juan, Av. José Carlos Mariátegui, Villa El Salvador, Lima. Oferta del plato ilustrativa.",
        horario: "Lunes a domingo, 12:00 p. m. - 10:00 p. m.",
        tipoEstablecimiento: "Pollería",
        referenciaReal: "Pollería Lo de Juan, Av. José Carlos Mariátegui",
        tiempoObtencion: 12,
        fuenteTiempo: "Simulación académica",
        descripcion: "Ficha académica de Villa El Salvador con arroz a la jardinera con sangrecita. El marcador corresponde a Pollería Lo de Juan, Av. José Carlos Mariátegui; el plato, precio, horario y tiempo de atención son ejemplos y deben confirmarse.",
        descripcionPlato: "Arroz graneado con un aderezo de ajo y cebolla, arvejas, zanahoria y pimiento que aportan dulzor. Se acompaña de sangrecita de textura menuda y suave; los granos claros, las verduras de colores y los trozos oscuros forman un plato de contrastes visibles y sabor casero.",
        referenciasHierro: ["sangrecita"],
        fuentePlato: "https://www.gob.pe/institucion/minsa/noticias/35712-preparaciones-ricas-nutritivas-y-balanceadas",
        fuentePlatoNombre: "INS / Minsa · La Mejor Receta",
    },
    {
        id: "vmt-granos-del-parque",
        nombre: "Rest. Granos del Parque",
        plato: "Ají de gallina con arroz",
        distritoId: "villa-maria-del-triunfo",
        coordenadas: [-12.19132, -76.96936],
        precio: 14,
        tipo: "guiso",
        hierro: "hemo",
        ingredientes: "pechuga de pollo sin piel, pan, leche evaporada, ají amarillo, cebolla roja, ajo, pecanas, papa amarilla, arroz, huevo sancochado, aceitunas negras, aceite, sal y pimienta",
        imagen: "platos/plato-29.png",
        imagenAlt: "Ilustración de referencia de comida",
        imagenPlatoTransparente: "platos/plato-29-sinfondo.png",
        encuadrePlato: { ancho: 1.123351, centroX: 0.548099, margenInferior: 0.112339 },
        imagenEstablecimiento: "lugar/point-29.png",
        direccion: "Referencia geográfica: Patio de comidas, zona Club Metropolitano Huayna Cápac, Villa María del Triunfo, Lima. Oferta del plato ilustrativa.",
        horario: "Martes a domingo, 9:00 a. m. - 5:00 p. m.",
        tipoEstablecimiento: "Patio de comidas",
        referenciaReal: "Patio de comidas, zona Club Metropolitano Huayna Cápac",
        tiempoObtencion: 8,
        fuenteTiempo: "Simulación académica",
        descripcion: "Ficha académica de Villa María del Triunfo que presenta ají de gallina con arroz: pollo deshilachado en una crema de ají amarillo, pan, leche y pecanas. El marcador corresponde a Patio de comidas, zona Club Metropolitano Huayna Cápac; el plato, precio, horario y tiempo de atención son ejemplos y deben confirmarse.",
        descripcionPlato: "Hebras de pechuga de pollo envueltas en una crema espesa de ají amarillo, pan y leche evaporada, con pecanas molidas que aportan un sabor tostado. Se sirve sobre rodajas de papa amarilla, junto a arroz blanco graneado, huevo sancochado y aceitunas negras. La salsa de picor suave contrasta con el arroz suelto y el toque salado de las aceitunas.",
        referenciasHierro: ["pollo", "huevo"],
        fuentePlato: "https://www.tottus.com.pe/tottus-pe/content/recetas/aji-de-gallina",
        fuentePlatoNombre: "Tottus · Ají de gallina",
    },
    {
        id: "surco-alegria-criolla",
        nombre: "Rest. Alegría Criolla",
        plato: "Arroz con mariscos",
        distritoId: "surco",
        coordenadas: [-12.16082, -76.98927],
        precio: 20,
        tipo: "salteado",
        hierro: "hemo",
        ingredientes: "arroz, choros, calamar, langostinos, arvejas, choclo, pimiento, tomate, cebolla, ajo, kion, ají panca, ají amarillo, caldo de pescado, culantro, limón y aceite",
        imagen: "platos/plato-30.png",
        imagenAlt: "Fotografía referencial de arroz con mariscos, arvejas y pimiento",
        imagenPlatoTransparente: "platos/plato-30-sinfondo.png",
        encuadrePlato: { ancho: 1.136578, centroX: 0.567504, margenInferior: 0.019337 },
        imagenEstablecimiento: "lugar/point-30.png",
        direccion: "Referencia geográfica: Cevichería Don Álex, Av. Los Próceres, Santiago de Surco, Lima. Oferta del plato ilustrativa.",
        horario: "Lunes a domingo, 11:00 a. m. - 5:00 p. m.",
        tipoEstablecimiento: "Cevichería",
        referenciaReal: "Cevichería Don Álex, Av. Los Próceres",
        tiempoObtencion: 12,
        fuenteTiempo: "Simulación académica",
        descripcion: "Ficha académica de cocina marina en Santiago de Surco que presenta arroz con mariscos, preparado con un aderezo de ajíes y caldo de pescado. El marcador corresponde a Cevichería Don Álex, Av. Los Próceres; el plato, precio, horario y tiempo de atención son ejemplos y deben confirmarse.",
        descripcionPlato: "Arroz de grano suelto que recoge el sabor del caldo de pescado y el color rojizo del ají panca. Se mezcla con choros, aros de calamar y langostinos, entre arvejas, choclo y tiras de pimiento. El culantro y unas gotas de limón perfuman una preparación jugosa, con bocados marinos de distintas texturas.",
        referenciasHierro: ["choros"],
        fuentePlato: "https://cocineroperuano.com/recetas/arroz-con-mariscos",
        fuentePlatoNombre: "Cocinero Peruano · Arroz con mariscos",
    },
    {
        id: "surco-grano-andino",
        nombre: "Rest. Grano Andino",
        plato: "Locro de zapallo con habas",
        distritoId: "surco",
        coordenadas: [-12.08544, -76.96984],
        precio: 12,
        tipo: "guiso",
        hierro: "no-hemo",
        ingredientes: "zapallo macre, papa, habas, arvejas, choclo, queso fresco, leche evaporada, cebolla, ajo, ají amarillo, huacatay, arroz y aceite",
        imagen: "platos/plato-31.png",
        imagenAlt: "Fotografía referencial de locro de zapallo con queso y arroz blanco",
        imagenPlatoTransparente: "platos/plato-31-sinfondo.png",
        encuadrePlato: { ancho: 1.055394, centroX: 0.524052, margenInferior: 0.040516 },
        imagenEstablecimiento: "lugar/point-31.png",
        direccion: "Referencia geográfica: Marianne Café Restaurant, zona Universidad de Lima, Santiago de Surco, Lima. Oferta del plato ilustrativa.",
        horario: "Lunes a sábado, 8:00 a. m. - 6:00 p. m.",
        tipoEstablecimiento: "Cafetería-restaurante",
        referenciaReal: "Marianne Café Restaurant, zona Universidad de Lima",
        tiempoObtencion: 6,
        fuenteTiempo: "Simulación académica",
        descripcion: "Ficha académica de Santiago de Surco dedicada al locro de zapallo con habas, una opción vegetariana de olla acompañada de arroz. El marcador corresponde a Marianne Café Restaurant, zona Universidad de Lima; el plato, precio, horario y tiempo de atención son ejemplos y deben confirmarse.",
        descripcionPlato: "Zapallo macre cocido hasta formar una base cremosa de color naranja, con papas suaves, habas, arvejas y choclo. La leche y los cubos de queso fresco redondean el aderezo de cebolla, ajo y ají amarillo; el huacatay aporta su aroma herbal. Se sirve caliente junto a una porción de arroz blanco.",
        referenciasHierro: ["habas"],
        fuentePlato: "https://www.tottus.com.pe/tottus-pe/content/recetas/locro-de-zapallo",
        fuentePlatoNombre: "Tottus · Locro de zapallo",
    },
    {
        id: "surco-sarten-casero",
        nombre: "Rest. Sartén Casero",
        plato: "Chicharrón de pescado con yuca",
        distritoId: "surco",
        coordenadas: [-12.16309, -76.99061],
        precio: 18,
        tipo: "frito",
        hierro: "hemo",
        ingredientes: "pescado jurel, harina de trigo, maicena, huevo, ajo, mostaza, yuca, cebolla roja, limón, rocoto, lechuga y aceite",
        imagen: "platos/plato-32.png",
        imagenAlt: "Fotografía referencial de chicharrón de pescado con yuca y salsa criolla",
        imagenPlatoTransparente: "platos/plato-32-sinfondo.png",
        encuadrePlato: { ancho: 1.012525, centroX: 0.507251, margenInferior: 0.015625 },
        imagenEstablecimiento: "lugar/point-32.png",
        direccion: "Referencia geográfica: Cevichería La Chalupa, Av. Los Próceres, Santiago de Surco, Lima. Oferta del plato ilustrativa.",
        horario: "Martes a domingo, 11:00 a. m. - 6:00 p. m.",
        tipoEstablecimiento: "Cevichería",
        referenciaReal: "Cevichería La Chalupa, Av. Los Próceres",
        tiempoObtencion: 12,
        fuenteTiempo: "Simulación académica",
        descripcion: "Ficha académica de Santiago de Surco con chicharrón de pescado y yuca, una preparación marina de bocados dorados y salsa criolla. El marcador corresponde a Cevichería La Chalupa, Av. Los Próceres; el plato, precio, horario y tiempo de atención son ejemplos y deben confirmarse.",
        descripcionPlato: "Trozos de jurel sazonados con ajo y mostaza, cubiertos con una capa ligera de harina y maicena y fritos hasta quedar crocantes. El pescado conserva un interior jugoso, acompañado de yuca de centro harinoso y salsa criolla de cebolla y limón. Una crema de rocoto aporta el punto picante al servir.",
        referenciasHierro: ["jurel", "huevo"],
        fuentePlato: "https://sibarita.pe/receta/chicharron-de-pescado/",
        fuentePlatoNombre: "Sibarita · Chicharrón de pescado",
    },
    {
        id: "chorrillos-huerto-verde",
        nombre: "Rest. Huerto Verde",
        plato: "Tallarines verdes con bistec",
        distritoId: "chorrillos",
        coordenadas: [-12.18359, -77.00028],
        precio: 18,
        tipo: "pasta",
        hierro: "hemo",
        ingredientes: "tallarines, bistec de res, espinaca, albahaca, queso fresco, queso parmesano, leche evaporada, pecanas, ajo, aceite, sal y pimienta",
        imagen: "platos/plato-33.png",
        imagenAlt: "Fotografía referencial de tallarines en salsa verde con bistec y queso rallado",
        imagenPlatoTransparente: "platos/plato-33-sinfondo.png",
        encuadrePlato: { ancho: 1.023318, centroX: 0.501332, margenInferior: 0.051758 },
        imagenEstablecimiento: "lugar/point-33.png",
        direccion: "Referencia geográfica: Sanguchería Kenny's, Av. Guardia Civil Sur, Chorrillos, Lima. Oferta del plato ilustrativa.",
        horario: "Lunes a sábado, 8:00 a. m. - 6:00 p. m.",
        tipoEstablecimiento: "Sanguchería",
        referenciaReal: "Sanguchería Kenny's, Av. Guardia Civil Sur",
        tiempoObtencion: 10,
        fuenteTiempo: "Simulación académica",
        descripcion: "Ficha académica de Chorrillos que incorpora tallarines verdes con bistec, una combinación de pasta con salsa de albahaca y carne a la plancha. El marcador corresponde a Sanguchería Kenny's, Av. Guardia Civil Sur; el plato, precio, horario y tiempo de atención son ejemplos y deben confirmarse.",
        descripcionPlato: "Tallarines al dente envueltos en una salsa verde de espinaca y albahaca, licuada con leche, queso fresco y pecanas. Se acompañan de bistec de res dorado a la plancha y queso parmesano rallado. El aroma de las hojas y la cremosidad de la pasta contrastan con los bordes tostados de la carne.",
        referenciasHierro: ["res", "espinaca"],
        fuentePlato: "https://www.tottus.com.pe/tottus-pe/content/recetas/tallarines-verdes",
        fuentePlatoNombre: "Tottus · Tallarines verdes",
    },
    {
        id: "chorrillos-olla-campina",
        nombre: "Rest. La Olla de la Campiña",
        plato: "Hamburguesa de garbanzos",
        distritoId: "chorrillos",
        coordenadas: [-12.18335, -76.99881],
        precio: 12,
        tipo: "plancha",
        hierro: "no-hemo",
        ingredientes: "garbanzos cocidos, cebolla, ajo, zanahoria, pan rallado, comino, orégano, culantro, pimentón, aceite y ensalada de lechuga, tomate y palta",
        imagen: "platos/plato-34.png",
        imagenAlt: "Fotografía referencial de hamburguesas de garbanzos doradas con hierbas",
        imagenPlatoTransparente: "platos/plato-34-sinfondo.png",
        encuadrePlato: { ancho: 1.029491, centroX: 0.512735, margenInferior: 0.036133 },
        imagenEstablecimiento: "lugar/point-34.png",
        direccion: "Referencia geográfica: La Gocha Burguer, zona La Campiña, Chorrillos, Lima. Oferta del plato ilustrativa.",
        horario: "Martes a domingo, 12:00 p. m. - 9:00 p. m.",
        tipoEstablecimiento: "Hamburguesería",
        referenciaReal: "La Gocha Burguer, zona La Campiña",
        tiempoObtencion: 10,
        fuenteTiempo: "Simulación académica",
        descripcion: "Ficha académica de Chorrillos con hamburguesa de garbanzos a la plancha, una alternativa vegetal servida con ensalada. El marcador corresponde a La Gocha Burguer, zona La Campiña; el plato, precio, horario y tiempo de atención son ejemplos y deben confirmarse.",
        descripcionPlato: "Medallón de garbanzos triturados con zanahoria, cebolla y hierbas, ligado con pan rallado y sazonado con comino y pimentón. Se dora a la plancha para obtener una costra fina y un centro suave con pequeños trozos de legumbre. La lechuga, el tomate y la palta acompañan con frescura y una textura cremosa.",
        referenciasHierro: ["garbanzos"],
        fuentePlato: "https://www.recetasnestle.cl/recetas/hamburguesa-de-garbanzos",
        fuentePlatoNombre: "Recetas Nestlé · Hamburguesa de garbanzos",
    },
    {
        id: "chorrillos-cocina-costera",
        nombre: "Rest. Cocina Costera",
        plato: "Parihuela de mariscos",
        distritoId: "chorrillos",
        coordenadas: [-12.19507, -77.00183],
        precio: 20,
        tipo: "sopa",
        hierro: "hemo",
        ingredientes: "pescado jurel, choros, langostinos, calamar, pulpo, cangrejo, tomate, cebolla roja, ajo, ají mirasol, caldo de pescado, chicha de jora, orégano, perejil, limón y aceite",
        imagen: "platos/plato-35.png",
        imagenAlt: "Fotografía referencial de parihuela con mariscos en caldo rojizo",
        imagenPlatoTransparente: "platos/plato-35-sinfondo.png",
        encuadrePlato: { ancho: 1.041356, centroX: 0.521695, margenInferior: 0.035156 },
        imagenEstablecimiento: "lugar/point-35.png",
        direccion: "Referencia geográfica: La Casita del Pescado Frito, Chorrillos, Chorrillos, Lima. Oferta del plato ilustrativa.",
        horario: "Lunes a domingo, 10:00 a. m. - 6:00 p. m.",
        tipoEstablecimiento: "Restaurante marino",
        referenciaReal: "La Casita del Pescado Frito, Chorrillos",
        tiempoObtencion: 15,
        fuenteTiempo: "Simulación académica",
        descripcion: "Ficha académica de Chorrillos centrada en la parihuela de mariscos, una sopa de caldo concentrado con pescado y distintas especies marinas. El marcador corresponde a La Casita del Pescado Frito, Chorrillos; el plato, precio, horario y tiempo de atención son ejemplos y deben confirmarse.",
        descripcionPlato: "Caldo rojizo de tomate y ají mirasol, enriquecido con pescado, choros, langostinos, calamar, pulpo y cangrejo. La chicha de jora y el orégano aportan profundidad al fondo marino, donde se alternan lascas de jurel y mariscos de consistencias variadas. Se termina con perejil picado y limón al gusto, y se sirve bien caliente.",
        referenciasHierro: ["jurel", "choros"],
        fuentePlato: "https://www.bosch-home.pe/especiales/recetas/pescados/parihuela-de-mariscos",
        fuentePlatoNombre: "Bosch · Parihuela de mariscos",
    },
    {
        id: "vmt-huerto-atocongo",
        nombre: "Rest. Huerto Atocongo",
        plato: "Pollo tipakay",
        distritoId: "villa-maria-del-triunfo",
        coordenadas: [-12.20571, -76.90701],
        precio: 19,
        tipo: "salteado",
        hierro: "hemo",
        ingredientes: "pechuga de pollo sin piel, chuño, piña, tamarindo, durazno, cáscara de naranja, miel, pimiento, holantao, cebolla china, sal y aceite",
        imagen: "platos/plato-36.png",
        imagenAlt: "Fotografía referencial de pollo tipakay en salsa agridulce; la guarnición puede variar",
        imagenPlatoTransparente: "platos/plato-36-sinfondo.png",
        encuadrePlato: { ancho: 1.027425, centroX: 0.507358, margenInferior: 0.035156 },
        imagenEstablecimiento: "lugar/point-36.png",
        direccion: "Referencia geográfica: La Real Bajada, Av. Atocongo, Villa María del Triunfo, Lima. Oferta del plato ilustrativa.",
        horario: "Lunes a sábado, 8:00 a. m. - 6:00 p. m.",
        tipoEstablecimiento: "Chifa",
        referenciaReal: "La Real Bajada, Av. Atocongo",
        tiempoObtencion: 12,
        fuenteTiempo: "Simulación académica",
        descripcion: "Ficha académica de Villa María del Triunfo que presenta pollo tipakay, una especialidad chifa con salsa agridulce de frutas y verduras salteadas. El marcador corresponde a La Real Bajada, Av. Atocongo; el plato, precio, horario y tiempo de atención son ejemplos y deben confirmarse.",
        descripcionPlato: "Bocados de pollo cubiertos con chuño y dorados antes de mezclarse con una salsa brillante de tamarindo, piña y miel. El pimiento, el holantao y la cebolla china conservan un punto crujiente entre las piezas de pollo. El resultado combina dulzor y acidez con una cobertura ligera y un centro jugoso.",
        referenciasHierro: ["pollo"],
        fuentePlato: "https://buenazo.pe/recetas/platos-de-fondo/pollo-tipakay-receta-217",
        fuentePlatoNombre: "Buenazo · Pollo tipakay",
    },
];

function normalizarTexto(valor) { return String(valor ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim(); }
function numeroValido(n) { return typeof n === "number" && Number.isFinite(n) && n >= 0; }
function coordenadasValidas(c) { return Array.isArray(c) && c.length === 2 && c.every(Number.isFinite) && Math.abs(c[0]) <= 90 && Math.abs(c[1]) <= 180; }
function precioTexto(n) { return numeroValido(n) ? "S/ " + n + " (ref.)" : "No disponible"; }
function fuentesHierro(item) {
    const i = normalizarTexto(item?.ingredientes);
    const fuentes = [];
    if (/\b(sangrecita|sangre|bazo|bofe|mondongo|res|corazon|higado|pollo|pescado|atun|anchoveta|choros|carne|cerdo|pavo|huevos?)\b/.test(i)) fuentes.push("animal");
    if (/\b(lentejas|garbanzos|frejoles|frijoles|pallares|habas|tarwi|espinaca|quinua|canihua|champinones|menestras)\b/.test(i)) fuentes.push("vegetal");
    return fuentes;
}
const FUENTE_HIERRO = "https://ods.od.nih.gov/factsheets/Iron-HealthProfessional/";
// Navegacion y funciones de la aplicacion
function activarHotbar(id) {
    document.querySelectorAll(".hotbar a").forEach(function(enlace) {
        const activo = enlace.getAttribute("href") === "#" + id;
        enlace.classList.toggle("activo", activo);
        if (activo) enlace.setAttribute("aria-current", "page"); else enlace.removeAttribute("aria-current");
    });
}

let vistaActual = "inicio";
const historialVistas = [];
let regresandoVista = false;
let navegando = false;
const vistasPermitidas = ["inicio","mapa","recetas","registrar","progreso","perfil","detalle-receta","detalle-establecimiento"];
function volverVista(destino = "inicio") {
    let anterior = historialVistas.pop();
    while (anterior === vistaActual) anterior = historialVistas.pop();
    regresandoVista = true;
    try { mostrarVista(anterior || destino); } finally { regresandoVista = false; }
}
function mostrarVista(id) {
    if (!vistasPermitidas.includes(id) || !document.getElementById(id)) return;
    if (id !== vistaActual && !regresandoVista) historialVistas.push(vistaActual);
    vistaActual = id;
    navegando = true;
    const principal = document.getElementById("pagina-principal");
    activarHotbar(id === "detalle-establecimiento" ? "mapa" : id === "detalle-receta" ? "recetas" : id);
    document.querySelectorAll(".vista").forEach(vista => vista.classList.remove("activa"));
    principal.style.display = id === "inicio" || id === "mapa" ? "block" : "none";
    if (id === "inicio" || id === "mapa") {
        const destino = document.getElementById(id);
        const alto = document.querySelector(".encabezado").getBoundingClientRect().height;
        window.scrollTo({ top: id === "inicio" ? 0 : Math.max(0, destino.getBoundingClientRect().top + window.scrollY - alto - 8), behavior: "instant" });
    } else {
        document.getElementById(id).classList.add("activa");
        window.scrollTo({ top: 0, behavior: "instant" });
    }
    document.dispatchEvent(new CustomEvent("allsumaq:vista", { detail: id }));
    requestAnimationFrame(() => { navegando = false; });
}
// Navegación principal y accesos contextuales de las secciones.
document.querySelectorAll(".hotbar a").forEach(enlace => {
    enlace.removeAttribute("onclick");
    enlace.addEventListener("click", ev => { ev.preventDefault(); mostrarVista(enlace.hash.slice(1)); });
});
activarHotbar("inicio");
const logoInicio = document.querySelector(".encabezado .logo");
if (logoInicio) { logoInicio.tabIndex = 0; logoInicio.setAttribute("role","button"); logoInicio.setAttribute("aria-label","Ir al inicio de Allsumaq"); logoInicio.addEventListener("click",()=>mostrarVista("inicio")); logoInicio.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();mostrarVista("inicio");}}); }

window.addEventListener("scroll", function() {
    const principal = document.getElementById("pagina-principal");
    if (navegando || principal.style.display === "none") {
        return;
    }
    const mapa = document.getElementById("mapa");
    const id = mapa.getBoundingClientRect().top <= document.querySelector(".encabezado").getBoundingClientRect().height + 20 ? "mapa" : "inicio";
    vistaActual = id;
    activarHotbar(id);
});

// Detalles de establecimientos
(function () {
    "use strict";
    const claveGuardados = "establecimientosGuardadosAllsumaq";
    const botonGuardar = document.getElementById("detalle-guardar");
    const estado = document.getElementById("detalle-estado");
    let actual;
    let acciones;

    function texto(id, valor) {
        document.getElementById(id).textContent = valor;
    }

    function leerGuardados() {
        const valor = JSON.parse(localStorage.getItem(claveGuardados) || "[]");
        return Array.isArray(valor) ? valor.filter(function (id) { return typeof id === "string"; }) : [];
    }

    function actualizarGuardar(guardado) {
        botonGuardar.setAttribute("aria-pressed", String(guardado));
        texto("detalle-guardar-texto", guardado ? "Guardado" : "Guardar");
        document.getElementById("detalle-guardar-icono").src = guardado ? "img/heart-rojo.png" : "img/heart.png";
    }

    window.mostrarDetalleEstablecimiento = function (local, opciones) {
        actual = local;
        acciones = opciones;
        const distrito = window.CONFIG_MAPA.distritos[local.distritoId].nombre;
        texto("detalle-nombre", local.nombre);
        texto("detalle-zona", distrito);
        texto("detalle-distrito", distrito);
        texto("detalle-precio", precioTexto(local.precio));
        texto("detalle-direccion", local.direccion || "Por confirmar. Consulta la ubicación de referencia en el mapa.");
        texto("detalle-horario", local.horario ? local.horario + " (referencial)" : "No disponible");
        texto("detalle-distancia", opciones.distancia + " · en línea recta");
        texto("detalle-tipo", local.tipoEstablecimiento || "Establecimiento de comida");
        texto("detalle-descripcion", local.descripcion || "Este local figura en nuestro catálogo con una opción de comida en " + distrito + ". Confirma su dirección, horario y disponibilidad antes de visitarlo.");
        texto("detalle-plato", local.plato);
        texto("detalle-ingredientes", local.ingredientes ? "Ingredientes: " + local.ingredientes : "");
        texto("detalle-plato-descripcion", local.descripcionPlato || "");
        document.getElementById("detalle-plato").dataset.catalogoId = local.id;
        
        const imagen = document.getElementById("detalle-imagen");
        const imagenLocal = document.getElementById("detalle-imagen-local");
        const franja = document.getElementById("detalle-franja-local");
        const contenedor = document.querySelector(".detalle-hero-imagen");
        imagen.src = local.imagenPlatoTransparente || local.imagen;
        imagen.alt = local.imagenAlt || local.plato;
        // Las medidas del recorte compensan el margen transparente de cada PNG.
        // El ancho visible se toma del tamaño habitual de los primeros 20 platos.
        const encuadre = local.imagenPlatoTransparente && local.encuadrePlato;
        imagen.classList.toggle("detalle-plato-uniforme", Boolean(encuadre));
        ["ancho", "centroX", "margenInferior"].forEach(propiedad => {
            const variable = "--plato-" + propiedad;
            if (encuadre) imagen.style.setProperty(variable, encuadre[propiedad]);
            else imagen.style.removeProperty(variable);
        });
        contenedor.classList.toggle(
            "sin-recorte",
            !local.imagenPlatoTransparente
        );
        if (local.imagenEstablecimiento) {
            imagenLocal.src = local.imagenEstablecimiento;
            franja.hidden = false;
        } else {
            imagenLocal.removeAttribute("src");
            franja.hidden = true;
        }
        
        estado.textContent = "";
        try {
            actualizarGuardar(leerGuardados().includes(local.id));
        } catch (_) {
            actualizarGuardar(false);
            estado.textContent = "No se pudieron leer tus guardados en este navegador.";
        }
        document.getElementById("detalle-ver-mapa").disabled = !opciones.mapaDisponible;
        mostrarVista("detalle-establecimiento");
        document.getElementById("detalle-nombre").focus({ preventScroll: true });
    };
    document.getElementById("detalle-volver").addEventListener("click", function () {
        if (acciones) acciones.alVolver();
    });
    document.getElementById("detalle-ver-mapa").addEventListener("click", function () {
        if (acciones && acciones.mapaDisponible) acciones.alVerMapa();
    });
    botonGuardar.addEventListener("click", function () {
        if (!actual) return;
        try {
            const guardados = leerGuardados();
            const guardado = guardados.includes(actual.id);
            const nuevos = guardado ? guardados.filter(function (id) { return id !== actual.id; }) : [...guardados, actual.id];
            localStorage.setItem(claveGuardados, JSON.stringify(nuevos));
            actualizarGuardar(!guardado);
            document.dispatchEvent(new Event("allsumaq:favoritos"));
            estado.textContent = guardado ? "Establecimiento eliminado de tus guardados." : "Establecimiento guardado en este navegador.";
        } catch (_) {
            estado.textContent = "No se pudo guardar. Comprueba que tu navegador permita el almacenamiento local.";
        }
    });
})();

// Mapa y filtros de establecimientos
(function () {
    "use strict";
    const config = window.CONFIG_MAPA;
    const locales = window.ESTABLECIMIENTOS;
    // INS, Tablas Peruanas de Composición de Alimentos, versión 2023.
    // Cada registro corresponde a 100 g del alimento en el estado indicado.
    // No representa el hierro total de una porción del restaurante.
    const referenciasNutricionales = {
        sangrecita: { alimento: "Sangre de pollo sancochada sin sal", hierro100g: 52, codigo: "F29", nodo: 1106 },
        bazo: { alimento: "Bazo de res sancochado sin sal", hierro100g: 17.6, codigo: "F87", nodo: 1164 },
        bofe: { alimento: "Bofe de res crudo", hierro100g: 6.5, codigo: "F42", nodo: 1119 },
        corazon: { alimento: "Corazón de res crudo", hierro100g: 3.6, codigo: "F36", nodo: 1113 },
        garbanzos: { alimento: "Garbanzo cocido", hierro100g: 1.9, codigo: "T43", nodo: 1679 },
        lentejas: { alimento: "Lentejas chicas cocidas", hierro100g: 1.7, codigo: "T53", nodo: 1689 },
        frejoles: { alimento: "Frejol bayo sancochado sin sal (variedad de referencia)", hierro100g: 3.19, codigo: "T63", nodo: 1699 },
        quinua: { alimento: "Quinua cocida", hierro100g: 1.6, codigo: "A53", nodo: 477 },
        higadoRes: { alimento: "Hígado de res frito en aceite vegetal, sin sal", hierro100g: 4.34, codigo: "F94", nodo: 1171 },
        mondongo: { alimento: "Mondongo de res sancochado sin sal", hierro100g: 1.33, codigo: "F96", nodo: 1173 },
        frejolesNegros: { alimento: "Frejol negro sancochado sin sal", hierro100g: 2.3, codigo: "T69", nodo: 1705 },
        higadoPollo: { alimento: "Hígado de pollo sancochado sin sal", hierro100g: 13.86, codigo: "F125", nodo: 1202 },
        tarwi: { alimento: "Tarwi o chocho cocido con cáscara", hierro100g: 1.4, codigo: "T37", nodo: 1673 },
        pollo: { alimento: "Pechuga de pollo sin piel, sancochada sin sal", hierro100g: 0.5, codigo: "F82", nodo: 1159 },
        choros: { alimento: "Choros crudos, parte comestible", hierro100g: 5.05, codigo: "E11", nodo: 985 },
        habas: { alimento: "Habas frescas sin cáscara y sin vaina, antes de cocinar", hierro100g: 2, codigo: "T47", nodo: 1683 },
        champinones: { alimento: "Champiñones frescos (hongos)", hierro100g: 0.32, codigo: "L9", nodo: 1751 },
        pallares: { alimento: "Pallares cocidos con cáscara", hierro100g: 1.28, codigo: "T58", nodo: 1694 },
        huevo: { alimento: "Huevo de gallina entero, crudo", hierro100g: 2.6, codigo: "J4", nodo: 1805 },
        res: { alimento: "Carne de res, pulpa cruda", hierro100g: 3.4, codigo: "F35", nodo: 1112 },
        espinaca: { alimento: "Espinaca negra sin tronco, antes de cocinar", hierro100g: 4.3, codigo: "B45", nodo: 667 },
        jurel: { alimento: "Jurel, pulpa con piel, sancochado sin sal", hierro100g: 1.85, codigo: "E98", nodo: 1072 }
    };
    const referenciasPorPlato = {
        "buena-sazon": ["sangrecita"],
        "el-encuentro": ["bazo"],
        "tradicion-criolla": ["bofe"],
        "don-luis": ["corazon"],
        "casa-grano": ["garbanzos"],
        "buen-guiso": ["lentejas"],
        "olla-limena": ["frejoles", "quinua"],
        "parrillita-lince": ["higadoRes"],
        "sazon-lince": ["bazo"],
        "quinua-saludable": ["quinua"],
        "tradicion-brena": ["mondongo"],
        "sangrecita-casa": ["sangrecita"],
        "granos-oro": ["frejolesNegros"],
        "bocados-barrio": ["bofe"],
        "el-quinual": ["quinua", "lentejas"],
        "fogon-victoriano": ["corazon"],
        "sazon-mercado": ["higadoPollo"],
        "olla-victoria": ["lentejas"],
        "brasas-barrio": ["bofe"],
        "cocina-natural": ["tarwi"]
    };
    function referenciasDelPlato(local) {
        return (local.referenciasHierro || referenciasPorPlato[local.id] || [])
            .map(clave => referenciasNutricionales[clave]);
    }
    function hierroDeReferencia(local) {
        const bloque = nodo("div", "comparacion-nutricion");
        const referencias = referenciasDelPlato(local);
        if (!referencias.length) return "Sin referencia documentada para este plato";
        referencias.forEach(referencia => {
            const detalle = nodo("p");
            detalle.append(
                nodo("strong", "", referencia.hierro100g.toLocaleString("es-PE", { maximumFractionDigits: 2 }) + " mg de hierro"),
                nodo("span", "", "Por 100 g de " + referencia.alimento.toLocaleLowerCase("es-PE"))
            );
            bloque.append(detalle);
        });
        return bloque;
    }
    function fuentesDeReferencia(local) {
        const bloque = nodo("div", "comparacion-nutricion");
        const referencias = referenciasDelPlato(local);
        if (!referencias.length) return "Sin fuente específica registrada";
        referencias.forEach(referencia => {
            const detalle = nodo("p");
            const enlace = nodo("a", "", "INS · TPCA 2023 · " + referencia.codigo);
            enlace.href = "https://tablasperuanas.ins.gob.pe/node/" + referencia.nodo;
            enlace.target = "_blank";
            enlace.rel = "noopener noreferrer";
            detalle.append(enlace, nodo("span", "", referencia.alimento));
            bloque.append(detalle);
        });
        return bloque;
    }
    // Datos fijos simulados solo para la demostración académica; no son tiempos reales.
    const tiemposDemo = [5, 10, 8, 12, 8, 15, 10, 12, 5, 8, 15, 10, 8, 5, 12, 10, 15, 8, 5, 5];
    locales.forEach((local, i) => {
    if (!numeroValido(local.tiempoObtencion)) {
        local.tiempoObtencion =
            tiemposDemo[i % tiemposDemo.length];
    }
    if (!local.fuenteTiempo) {
        local.fuenteTiempo = "Simulación académica";
    }
});
    const formulario = document.getElementById("filtros-mapa");
    const lista = document.getElementById("lista-establecimientos");
    const distrito = document.getElementById("distrito");
    const aviso = document.getElementById("estado-mapa");
    const ubicacion = document.getElementById("mi-ubicacion");
    let punto = config.centro.slice();
    let resultadosActuales = [];
    const comparados = new Set();
    formulario.querySelector('label[for="distrito"]').textContent = "Distrito";
    document.getElementById("mapa-ayuda").textContent = "Distancias en línea recta. Usa Mi ubicación o elige un punto del mapa. La zona guardada se configura en Perfil.";
    function controlMapa(titulo, id, opciones) {
        const bloque = document.createElement("div"); bloque.className = "filtro";
        const label = document.createElement("label"); label.htmlFor = id; label.textContent = titulo;
        const input = document.createElement(opciones ? "select" : "input"); input.id = id; input.name = id;
        if (opciones) opciones.forEach(([v,t])=>input.append(new Option(t,v))); else {input.type = "search"; input.maxLength=100; input.placeholder = "Ej. sangrecita";}
        bloque.append(label,input); formulario.insertBefore(bloque, formulario.querySelector('[type="reset"]')); return input;
    }
    const buscarPlato = controlMapa("Buscar plato", "mapa-buscar");
    const filtroHierro = controlMapa("Fuente de hierro", "mapa-hierro", [["","Todas"],["animal","Animal"],["vegetal","Vegetal"]]);
    const filtroTiempo = controlMapa("Tiempo de atención (simulado)", "mapa-tiempo", [["","Cualquier tiempo"],["5","Hasta 5 min"],["10","Hasta 10 min"],["15","Hasta 15 min"],["30","Hasta 30 min"]]);
    const distanciaSelect = document.getElementById("distancia");
    distanciaSelect.prepend(new Option("Hasta 500 m", "0.5")); distanciaSelect.prepend(new Option("Hasta 300 m", "0.3"));
    const comparador = document.createElement("button"); comparador.type="button"; comparador.className="mapa-ver mapa-accion-listado"; comparador.textContent="Comparar (0/2)";
    document.querySelector(".mapa-resultados-cabecera").after(comparador);
    const panelComparar = document.createElement("dialog"); panelComparar.className="recetas-dialogo"; panelComparar.setAttribute("aria-label","Comparación de platos"); document.body.append(panelComparar);
    const avisoComparacion = nodo("dialog", "recetas-dialogo dialogo-limite-comparacion");
    avisoComparacion.id = "mapa-limite-comparacion";
    avisoComparacion.setAttribute("role", "alertdialog");
    avisoComparacion.setAttribute("aria-labelledby", "mapa-limite-titulo");
    avisoComparacion.setAttribute("aria-describedby", "mapa-limite-descripcion");
    const iconoAviso = nodo("span", "comparacion-aviso-icono", "!");
    iconoAviso.setAttribute("aria-hidden", "true");
    const tituloAviso = nodo("h2", "", "Solo puedes comparar dos platos");
    tituloAviso.id = "mapa-limite-titulo";
    const descripcionAviso = nodo("p");
    descripcionAviso.id = "mapa-limite-descripcion";
    const cerrarAviso = nodo("button", "recetas-cerrar", "×");
    cerrarAviso.type = "button";
    cerrarAviso.setAttribute("aria-label", "Cerrar aviso de comparación");
    const entendido = nodo("button", "registro-guardar", "Entendido");
    entendido.type = "button";
    cerrarAviso.addEventListener("click", () => avisoComparacion.close());
    entendido.addEventListener("click", () => avisoComparacion.close());
    avisoComparacion.append(cerrarAviso, iconoAviso, tituloAviso, descripcionAviso, entendido);
    document.body.append(avisoComparacion);
    let origenAviso = null;
    avisoComparacion.addEventListener("close", () => {
        if (origenAviso?.isConnected) origenAviso.focus({ preventScroll: true });
    });
    function mostrarLimiteComparacion(local, botonOrigen) {
        origenAviso = botonOrigen;
        descripcionAviso.textContent = `Ya tienes dos platos seleccionados. Para añadir «${local.plato}», quita primero uno de la comparación usando «Quitar de comparación».`;
        if (!avisoComparacion.open) avisoComparacion.showModal();
        entendido.focus();
    }
    comparador.addEventListener("click",()=>{
        panelComparar.replaceChildren(); const titulo = nodo("h2","","Comparar alternativas"); panelComparar.append(titulo);
        const elegidos = resultadosActuales.filter(x=>comparados.has(x.id));
        if (elegidos.length !== 2) panelComparar.append(nodo("p","","Selecciona dos platos distintos de la lista para comparar."));
        else {
            const tabla=nodo("table","comparacion-allsumaq"); const cab=nodo("tr"); cab.append(nodo("th","","Dato")); elegidos.forEach(x=>{const th=nodo("th","",x.plato);const img=nodo("img","comparacion-foto");img.src=x.imagen;img.alt=x.imagenAlt||"Imagen referencial de "+x.plato;th.prepend(img);cab.append(th);});tabla.append(cab);
            const filas = [
                ["Establecimiento", x => x.nombre],
                ["Precio referencial", x => precioTexto(x.precio)],
                ["Distancia en línea recta", x => distanciaTexto(x.distancia)],
                ["Fuente de hierro", x => fuentesHierro(x).join(" y ") || "No disponible"],
                ["Atención simulada", x => numeroValido(x.tiempoObtencion) ? x.tiempoObtencion + " min (demo)" : "No disponible"],
                ["Hierro de referencia (100 g de ingrediente)", hierroDeReferencia],
                ["Fuente nutricional específica", fuentesDeReferencia]
            ];
            filas.forEach(([titulo, valor]) => {
                const fila = nodo("tr");
                fila.append(nodo("th", "", titulo));
                elegidos.forEach(local => {
                    const celda = nodo("td");
                    celda.append(valor(local));
                    fila.append(celda);
                });
                tabla.append(fila);
            });
            tabla.querySelectorAll("tr:first-child th").forEach(th => th.scope = "col");
            tabla.querySelectorAll("tr:not(:first-child) th").forEach(th => th.scope = "row");
            panelComparar.append(
                tabla,
                nodo("p", "comparacion-nota-nutricional", "El hierro corresponde a 100 g de cada ingrediente indicado, en el estado descrito (crudo, cocido o frito). En platos con dos referencias, cada valor se consulta por separado. El total de la porción servida depende de las cantidades, guarniciones y preparación del local."),
                nodo("p", "", "Imágenes, precios y tiempos de atención referenciales para la demostración académica.")
            );
        }
        const cerrar = nodo("button", "recetas-cerrar", "×");
        cerrar.type = "button";
        cerrar.setAttribute("aria-label", "Cerrar comparación");
        cerrar.onclick = () => panelComparar.close();
        panelComparar.prepend(cerrar);
        panelComparar.showModal();
    });
    function actualizarComparados() { comparador.textContent = "Comparar ("+comparados.size+"/2)"; comparador.disabled = comparados.size !== 2; comparador.title = comparados.size !== 2 ? "Selecciona dos platos" : "Abrir comparación"; }
    const notaDatos = nodo("p","mapa-ayuda","Catálogo académico: precios y ubicaciones referenciales; tiempos de atención simulados (no incluyen desplazamiento).");
    formulario.after(notaDatos);
    const panelMapa = document.querySelector(".mapa-panel");
    const paneles = document.querySelector(".mapa-paneles");
    const alternarLista = nodo("button","mapa-ver mapa-accion-listado","Ver solo lista"); alternarLista.type="button"; alternarLista.setAttribute("aria-pressed","false"); comparador.after(alternarLista);
    alternarLista.addEventListener("click",()=>{panelMapa.hidden=!panelMapa.hidden; paneles.classList.toggle("solo-lista",panelMapa.hidden); alternarLista.textContent=panelMapa.hidden?"Ver mapa y lista":"Ver solo lista"; alternarLista.setAttribute("aria-pressed",String(panelMapa.hidden)); if(!panelMapa.hidden && mapa) setTimeout(()=>mapa.invalidateSize(),50);});
    const bloqueFiltros = nodo("div", "mapa-bloque-v8"); formulario.before(bloqueFiltros);
    bloqueFiltros.append(nodo("h2","mapa-bloque-titulo","Filtra tus opciones"), formulario, notaDatos);
    const bloqueExploracion = nodo("div","mapa-bloque-v8"); paneles.before(bloqueExploracion);
    const contexto = document.querySelector(".mapa-contexto");
    bloqueExploracion.append(contexto,paneles,document.getElementById("mapa-ayuda"));
    const accionesResultados = nodo("div","mapa-acciones-v8"); document.querySelector(".mapa-resultados").append(accionesResultados); accionesResultados.append(comparador,alternarLista);
    const zonaGuardada=nodo("button","mapa-zona-v8","Usar zona de Perfil"); zonaGuardada.type="button"; contexto.append(zonaGuardada);
    zonaGuardada.addEventListener("click",()=>{let zona="lince";try{zona=JSON.parse(localStorage.getItem("perfilAllsumaq")||"{}").zona||zona;}catch(_){} window.AllsumaqMapa.zona(zona);});
    let mapa;
    let capaLocales;
    let marcadorPunto;
    let seleccionado = null;
    const marcadores = new Map();

    function distanciaKm(a, b) {
        if (!coordenadasValidas(a) || !coordenadasValidas(b)) return null;
        const rad = Math.PI / 180;
        const lat = (b[0] - a[0]) * rad;
        const lng = (b[1] - a[1]) * rad;
        const h = Math.sin(lat / 2) ** 2 + Math.cos(a[0] * rad) *
            Math.cos(b[0] * rad) * Math.sin(lng / 2) ** 2;
        return 6371 * 2 * Math.asin(Math.sqrt(Math.min(1, h)));
    }

    function distanciaTexto(km) {
        if (!numeroValido(km)) return "No disponible";
        return km < 1 ? Math.round(km * 1000) + " m" : km.toLocaleString("es-PE", {
            minimumFractionDigits: 1, maximumFractionDigits: 1
        }) + " km";
    }

    function nodo(etiqueta, clase, texto) {
        const elemento = document.createElement(etiqueta);
        if (clase) elemento.className = clase;
        if (texto !== undefined) elemento.textContent = texto;
        return elemento;
    }

    function mensaje(texto) {
        aviso.textContent = texto;
        aviso.hidden = !texto;
    }

    Object.entries(config.distritos).forEach(function ([id, datos]) {
        distrito.add(new Option(datos.nombre, id));
    });

    function seleccionar(id, desdeMapa) {
        seleccionado = id;
        lista.querySelectorAll(".mapa-local").forEach(function (tarjeta) {
            const activa = tarjeta.dataset.id === id;
            tarjeta.classList.toggle("seleccionado", activa);
            if (activa && desdeMapa) {
                // Desplaza solamente la lista, sin mover toda la página.
                lista.scrollTop = tarjeta.offsetTop;
            }
        });
        marcadores.forEach(function (marcador, clave) {
            marcador.setZIndexOffset(clave === id ? 500 : 0);
            const elemento = marcador.getElement();
            if (elemento) elemento.classList.toggle("seleccionado", clave === id);
        });
        const marcador = marcadores.get(id);
        if (marcador && !desdeMapa) {
            mapa.setView(marcador.getLatLng(), Math.max(mapa.getZoom(), 15));
            marcador.openPopup();
        }
    }

    function actualizarBotonFavorito(boton, activo, nombre) {
        const icono = nodo("img", "mapa-favorito-icono");
        icono.src = activo ? "img/heart-rojo.png" : "img/heart.png";
        icono.alt = "";
        boton.replaceChildren(icono, nodo("span", "", activo ? "Guardado" : "Guardar"));
        boton.setAttribute("aria-pressed", String(activo));
        boton.setAttribute("aria-label", (activo ? "Quitar de favoritos: " : "Guardar favorito: ") + nombre);
    }

    function crearTarjeta(local) {
        const tarjeta = nodo("article", "mapa-local");
        tarjeta.dataset.id = local.id;
        const imagen = nodo("img", "mapa-local-imagen");
        imagen.src = local.imagen;
        imagen.alt = local.imagenAlt || local.plato;
        imagen.loading = "lazy";
        tarjeta.append(imagen);
        const contenido = nodo("div", "mapa-local-contenido");
        contenido.append(nodo("h3", "", local.plato), nodo("p", "mapa-restaurante", local.nombre),
            nodo("p", "mapa-distrito", (config.distritos[local.distritoId]?.nombre || "Distrito no disponible")));
        const detalles = nodo("div", "mapa-local-detalles");
        detalles.append(nodo("span", "mapa-precio", precioTexto(local.precio)),
            nodo("span", "mapa-hierro", fuentesHierro(local).length ? "Fuente " + fuentesHierro(local).join(" y ") : "Hierro no clasificado"));
        contenido.append(nodo("p", "mapa-distrito", numeroValido(local.tiempoObtencion) && local.fuenteTiempo ? "Atención: " + local.tiempoObtencion + " min (simulada)" : "Tiempo de obtención: No disponible"));
        contenido.append(detalles);
        const iconoPoint = nodo("img", "mapa-icono");
        iconoPoint.src = "img/point.png";
        iconoPoint.alt = "";
        contenido.querySelector(".mapa-distrito").prepend(iconoPoint);
        const iconoMonedas = nodo("img", "mapa-icono");
        iconoMonedas.src = "img/monedas.png";
        iconoMonedas.alt = "";
        detalles.querySelector(".mapa-precio").prepend(iconoMonedas);
        const acciones = nodo("div", "mapa-local-acciones");
        const distancia = nodo("span", "mapa-distancia", distanciaTexto(local.distancia));
        distancia.title = "Distancia en línea recta al punto de referencia";
        if(numeroValido(local.distancia)) distancia.textContent += " (recta)";
        const ver = nodo("button", "mapa-ver mapa-accion-detalles", "Detalles");
        ver.type = "button";
        ver.setAttribute("aria-label", "Ver detalles de " + local.nombre);
        ver.addEventListener("click", function () {
            const scrollPagina = window.scrollY;
            const scrollLista = lista.scrollTop;
            function volver() {
                volverVista("mapa");
                if (mapa) mapa.invalidateSize();
                lista.scrollTop = scrollLista;
                window.scrollTo({ top: scrollPagina, behavior: "instant" });
                ver.focus({ preventScroll: true });
            }
            window.mostrarDetalleEstablecimiento(local, {
                distancia: distanciaTexto(distanciaKm(punto, local.coordenadas)),
                mapaDisponible: Boolean(mapa),
                alVolver: volver,
                alVerMapa: function () {
                    volver();
                    seleccionar(local.id, false);
                    document.querySelector(".mapa-panel").scrollIntoView({ behavior: "smooth", block: "center" });
                }
            });
        });
        const elegir = nodo("button","mapa-ver mapa-accion-comparar",comparados.has(local.id)?"Quitar de comparación":"Comparar"); elegir.type="button"; elegir.setAttribute("aria-pressed",String(comparados.has(local.id)));
        elegir.addEventListener("click", () => {
            if (comparados.has(local.id)) comparados.delete(local.id);
            else if (comparados.size < 2) comparados.add(local.id);
            else {
                mostrarLimiteComparacion(local, elegir);
                return;
            }
            elegir.textContent = comparados.has(local.id) ? "Quitar de comparación" : "Comparar";
            elegir.setAttribute("aria-pressed", String(comparados.has(local.id)));
            actualizarComparados();
        });
        const fav = nodo("button","mapa-ver mapa-accion-favorito",""); fav.type="button"; fav.dataset.favoritoLocal=local.id;
        function estadoFav() { let ids=[];try{ids=JSON.parse(localStorage.getItem("establecimientosGuardadosAllsumaq")||"[]");}catch(_){} actualizarBotonFavorito(fav, Array.isArray(ids)&&ids.includes(local.id), local.nombre); }
        estadoFav(); fav.onclick=()=>{try{let ids=JSON.parse(localStorage.getItem("establecimientosGuardadosAllsumaq")||"[]");if(!Array.isArray(ids))ids=[];ids=ids.includes(local.id)?ids.filter(x=>x!==local.id):[...new Set([...ids,local.id])];localStorage.setItem("establecimientosGuardadosAllsumaq",JSON.stringify(ids));estadoFav();document.dispatchEvent(new Event("allsumaq:favoritos"));}catch(_){mensaje("No se pudo guardar el favorito.");}};
        acciones.append(distancia, ver, elegir, fav);
        tarjeta.append(contenido, acciones);
        return tarjeta;
    }

    function crearMarcador(local) {
        const marcador = L.marker(local.coordenadas, {
            icon: L.divIcon({
                className: "mapa-pin",
                html: '<span class="mapa-pin-cuerpo"><img src="img/icono-map.webp" alt=""></span>',
                iconSize: [36, 44], iconAnchor: [18, 44], popupAnchor: [0, -40]
            }),
            title: local.nombre + ": " + local.plato,
            alt: local.nombre,
            bubblingMouseEvents: false
        }).addTo(capaLocales);
        const popup = nodo("div", "mapa-popup");
        popup.append(nodo("strong", "", local.plato), nodo("p", "", local.nombre),
            nodo("p", "", "S/ " + local.precio + " · " + (config.distritos[local.distritoId]?.nombre || "Distrito no disponible")));
        const enlace = nodo("a", "", "Abrir ubicación en OpenStreetMap");
        enlace.href = "https://www.openstreetmap.org/?mlat=" + local.coordenadas[0] +
            "&mlon=" + local.coordenadas[1] + "#map=18/" + local.coordenadas.join("/");
        enlace.target = "_blank";
        enlace.rel = "noopener noreferrer";
        const ver = nodo("button","mapa-ver","Ver ficha"); ver.type="button"; ver.onclick=()=>window.AllsumaqMapa.detalle(local.id); popup.append(ver,enlace);
        marcador.bindPopup(popup);
        marcador.on("click", function () { seleccionar(local.id, true); });
        marcadores.set(local.id, marcador);
    }

    function actualizar(encuadrar) {
        const filtros = new FormData(formulario);
        const limite = k => filtros.get(k) === "" || filtros.get(k) === null ? null : Number(filtros.get(k));
        const presupuesto = limite("presupuesto"), radio = limite("distancia"), minutos = limite("mapa-tiempo");
        if ([presupuesto,radio,minutos].some(x=>x!==null&&!numeroValido(x))) { mensaje("Ingresa límites válidos, mayores o iguales a cero."); return; }
        const termino = normalizarTexto(filtros.get("mapa-buscar"));
        const resultados = locales.map(local => ({...local, distancia: distanciaKm(punto,local.coordenadas)})).filter(local =>
            (!termino || normalizarTexto(local.plato).includes(termino)) &&
            (!filtros.get("distrito") || local.distritoId === filtros.get("distrito")) &&
            (presupuesto === null || (numeroValido(local.precio) && local.precio <= presupuesto)) &&
            (radio === null || (numeroValido(local.distancia) && local.distancia <= radio + 1e-9)) &&
            (!filtros.get("mapa-hierro") || fuentesHierro(local).includes(filtros.get("mapa-hierro"))) &&
            (minutos === null || (numeroValido(local.tiempoObtencion) && local.fuenteTiempo && local.tiempoObtencion <= minutos))
        ).sort((a,b)=> { const k = filtros.get("orden") === "precio" ? "precio" : "distancia"; const av=numeroValido(a[k])?a[k]:Infinity, bv=numeroValido(b[k])?b[k]:Infinity; return (av===bv?0:av-bv)||a.plato.localeCompare(b.plato,"es"); });
        resultadosActuales=resultados;
        for(const id of comparados) if(!resultados.some(x=>x.id===id)) comparados.delete(id);
        actualizarComparados();
        lista.replaceChildren(...resultados.map(crearTarjeta));
        document.getElementById("cantidad-resultados").textContent = resultados.length +
            (resultados.length === 1 ? " resultado" : " resultados");
        document.getElementById("mapa-sin-resultados").hidden = resultados.length > 0;
        document.querySelector("#mapa-sin-resultados p").textContent = minutos!==null && !locales.some(x=>numeroValido(x.tiempoObtencion)&&x.fuenteTiempo) ? "Aún no hay tiempos de atención documentados. Retira el filtro de tiempo para consultar el catálogo." : "Ajusta la búsqueda, el distrito, precio, distancia, fuente o tiempo para ampliar los resultados.";
        if (mapa) {
            capaLocales.clearLayers();
            marcadores.clear();
            resultados.filter(local=>coordenadasValidas(local.coordenadas)).forEach(crearMarcador);
            if (encuadrar) {
                mapa.fitBounds([punto, ...resultados.filter(local=>coordenadasValidas(local.coordenadas)).map(local=>local.coordenadas)],
                    { padding: [45, 55], maxZoom: 15 });
            }
        }
        if (resultados.some(function (local) { return local.id === seleccionado; })) {
            seleccionar(seleccionado, false);
        } else {
            seleccionado = null;
        }
    }

    function cambiarPunto(coordenadas, nombre) {
        punto = coordenadas.slice();
        if (marcadorPunto) marcadorPunto.setLatLng(punto);
        document.getElementById("punto-referencia").textContent = "Distancia desde: " + nombre + ".";
        seleccionado = null;
        actualizar(true);
    }

    if (window.L) {
        mapa = L.map("mapa-interactivo", { zoomControl: false, scrollWheelZoom: false })
            .setView(punto, config.zoom);
        L.control.zoom({ position: "topright", zoomInTitle: "Acercar", zoomOutTitle: "Alejar" }).addTo(mapa);
        const tiles = L.tileLayer(config.tiles, {
            maxZoom: 19,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(mapa);
        tiles.on("tileerror", function () {
            mensaje("No se pudo cargar parte del mapa. Revisa tu conexión; puedes seguir usando los filtros.");
        });
        capaLocales = L.layerGroup().addTo(mapa);
        marcadorPunto = L.marker(punto, {
            icon: L.divIcon({ className: "mapa-punto", html: '<span></span>',
                iconSize: [24, 24], iconAnchor: [12, 12] }),
            title: "Punto de referencia de la búsqueda", interactive: false
        }).addTo(mapa);
        mapa.on("click", function (evento) {
            cambiarPunto([evento.latlng.lat, evento.latlng.lng], "punto seleccionado en el mapa");
        });
        if (window.ResizeObserver) {
            new ResizeObserver(function () { mapa.invalidateSize(); })
                .observe(document.getElementById("mapa-interactivo"));
        }
    } else {
        mensaje("No se pudo cargar el mapa. Revisa tu conexión y recarga la página. Los filtros y la lista siguen disponibles.");
        // El GPS y la referencia manual también son útiles con la lista sin mapa.
        alternarLista.textContent="Ver solo lista";
        // No ocultar el mensaje de error ni el acceso a GPS.
    }

    buscarPlato.addEventListener("input",()=>actualizar(false));
    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();
        actualizar(true);
    });
    document.getElementById("orden").addEventListener("change", function () {
        seleccionado = null;
        actualizar(false);
    });
    formulario.addEventListener("change", function () {
        seleccionado = null;
        // Los filtros cambian los resultados, conservando el punto de referencia.
        actualizar(true);
    });
    formulario.addEventListener("reset", function () {
        setTimeout(function () {
            seleccionado = null;
            actualizar(true);
        }, 0);
    });
    document.getElementById("restablecer-mapa").addEventListener("click", function () { formulario.reset(); });

    ubicacion.addEventListener("click", function () {
        if (!navigator.geolocation) {
            mensaje("Tu navegador no permite obtener la ubicación. Selecciona un punto en el mapa o usa tu zona de Perfil.");
            return;
        }
        ubicacion.disabled = true;
        mensaje("Buscando tu ubicación…");
        navigator.geolocation.getCurrentPosition(function (posicion) {
            ubicacion.disabled = false;
            mensaje("");
            cambiarPunto([posicion.coords.latitude, posicion.coords.longitude], "tu ubicación");
        }, function (error) {
            ubicacion.disabled = false;
            mensaje(error.code === 1 ? "No se autorizó la ubicación. Selecciona un punto en el mapa o usa tu zona de Perfil." :
                "No pudimos obtener tu ubicación. Selecciona un punto en el mapa o usa tu zona de Perfil.");
        }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
    });

    window.AllsumaqMapa = {
        zona: function(id) {
            if (!config.distritos[id]) return;
            try {const datos=JSON.parse(localStorage.getItem("perfilAllsumaq")||"{}"); localStorage.setItem("perfilAllsumaq",JSON.stringify({...datos,zona:id}));} catch (_) {}
            cambiarPunto(config.distritos[id].centro, config.distritos[id].nombre);
            document.dispatchEvent(new Event("allsumaq:referencia"));
        },
        detalle: function(id) {
            const local = locales.find(item => item.id === id);
            if (!local) return;
            window.mostrarDetalleEstablecimiento(local, {
                distancia: distanciaTexto(distanciaKm(punto, local.coordenadas)),
                mapaDisponible: Boolean(mapa),
                alVolver: function() { volverVista("perfil"); },
                alVerMapa: function() {
                    mostrarVista("mapa");
                    setTimeout(function() { seleccionar(local.id, false); }, 20);
                }
            });
        }
    };
    document.addEventListener("allsumaq:vista",ev=>{if(ev.detail==="mapa" && mapa) setTimeout(()=>mapa.invalidateSize(),50);});
    document.addEventListener("allsumaq:favoritos",()=>{let ids=[];try{ids=JSON.parse(localStorage.getItem("establecimientosGuardadosAllsumaq")||"[]");}catch(_){} lista.querySelectorAll("[data-favorito-local]").forEach(b=>{actualizarBotonFavorito(b, Array.isArray(ids)&&ids.includes(b.dataset.favoritoLocal), locales.find(l=>l.id===b.dataset.favoritoLocal)?.nombre||"local");});});
    actualizar(true);
})();

// Recetas: listado, favoritos y detalle.
(function () {
    "use strict";
    // Datos de demostración.
    // Los precios, tiempos y fotografías deben verificarse o sustituirse.

    
const recetas = [
    {
        id: "solterito-arequipeno",
        nombre: "Solterito arequipeño",
        imagen: "platos/receta-fondo-1.png",
        tiempo: 35,
        costo: 9,
        tipo: "Vegetariana",
        hierro: "no-hemo",
        ingredientes: "Habas frescas, choclo, queso fresco, tomate, cebolla roja, aceitunas negras, rocoto, perejil, limón, vinagre, aceite, orégano, sal y pimienta.",
        pasos: "1. Retirar las habas de sus vainas y cocinarlas en una olla con agua hirviendo y una pizca de sal durante 8 a 10 minutos, hasta que estén tiernas, pero mantengan su forma. Escurrir y dejar enfriar. Si tienen una cáscara exterior gruesa, retirarla para obtener una textura más suave. 2. Cocinar el choclo desgranado en otra olla con agua y una pizca de sal durante 10 a 15 minutos, hasta que los granos estén tiernos. Escurrir, dejar enfriar y reservar junto con las habas. 3. Lavar los tomates y cortarlos en cubos pequeños, retirando las semillas si se desea evitar el exceso de líquido. Cortar la cebolla roja en cuadraditos o en pluma fina y, para suavizar su sabor, dejarla reposar unos minutos en agua fría y escurrirla. Retirar las semillas y venas del rocoto y picarlo finamente, conservando algunas venas si se desea un sabor más picante. 4. Cortar el queso fresco en cubos medianos, retirar las pepas de las aceitunas negras y cortarlas en rodajas o trozos pequeños. En un recipiente aparte, preparar el aliño mezclando el jugo de limón, el vinagre tinto, el aceite, el orégano, la sal y la pimienta hasta integrar todos los ingredientes. 5. Colocar en un recipiente amplio las habas, el choclo, los tomates, la cebolla, el rocoto, las aceitunas y el perejil picado. Agregar el aliño y mezclar suavemente. Finalmente, incorporar los cubos de queso fresco y remover con cuidado para evitar que se deshagan. 6. Colocar hojas de lechuga en una fuente o en platos individuales y servir encima la preparación. Decorar opcionalmente con rodajas adicionales de aceituna y perejil picado. Servir fresco como entrada o acompañamiento.",
        resumen: "Ensalada tradicional de Arequipa con habas, choclo y queso fresco.",
        enlace: "https://www.infobae.com/peru/2026/11/18/receta-de-solterito-de-queso-arequipeno/"
    },
    {
        id: "choritos-chalaca",
        nombre: "Choritos a la chalaca",
        imagen: "platos/receta-fondo-2.png",
        tiempo: 30,
        costo: 12,
        tipo: "Saludable",
        hierro: "hemo",
        ingredientes: "Choros frescos, cebolla roja, rocoto, perejil, tomate, choclo cocido, limón, aceite, sal y pimienta.",
        pasos: "1. Lava los choros uno a uno, escobillando bien sus valvas. 2. Cocina los choros en una olla con agua y ramas de apio (opcional). Retíralos a medida que se abran, desecha los que permanezcan cerrados y deja enfriar. 3. Separa las valvas, retira la parte comestible de cada choro y elimina los filamentos verdes. Reserva las valvas y los choros limpios. 4. Prepara la chalaquita mezclando la cebolla, el tomate, el choclo, el rocoto y el culantro al gusto. Sazona con sal y jugo de limón. 5. Coloca cada choro en una valva y cúbrelo con la chalaquita. 6. Sirve fresco como entrada o piqueo.",
        enlace: "https://www.infobae.com/peru/2026/03/15/choritos-a-la-chalaca-receta-de-la-deliciosa-entrada-peruana/"
    },
    {
        id: "chaufa-pollo",
        nombre: "Arroz chaufa de pollo",
        imagen: "platos/receta-fondo-3.webp",
        tiempo: 30,
        costo: 10,
        tipo: "Tradicional",
        hierro: "hemo",
        ingredientes: "Arroz blanco previamente cocido, pechuga de pollo, huevos, cebolla china, kion, ajo, sillao, aceite vegetal, aceite de ajonjolí, sal y pimienta.",
        pasos: "1. Calienta una cucharada de aceite en un wok o sartén grande y prepara una tortilla delgada con los huevos batidos. Retira, corta en tiras y reserva. 2. Añade el resto del aceite y saltea el pollo sazonado con sal y pimienta hasta que esté bien cocido. Retira y reserva. 3. Incorpora el ajo y el kion, saltea durante unos segundos. 4. Agrega el arroz cocido y saltea a fuego alto, separando los granos. Añade el pollo y el sillao, y mezcla bien. 5. Incorpora la tortilla en tiras, la cebollita china y unas gotas de aceite de ajonjolí. 6. Saltea todos los ingredientes durante dos minutos más y sirve inmediatamente.",
        resumen: "Clásico de la cocina chifa peruana con pollo, arroz y huevo.",
        enlace: "https://www.tottus.com.pe/tottus-pe/content/recetas/arroz-chaufa"
    },
    {
        id: "sudado-pescado",
        nombre: "Sudado de pescado",
        imagen: "platos/receta-fondo-4.webp",
        tiempo: 30,
        costo: 14,
        tipo: "Tradicional",
        hierro: "hemo",
        ingredientes: "Medallones de pescado, cebolla roja, tomate, pimiento, ají amarillo, ajo, culantro, caldo de pescado, chicha de jora, aceite, sal y pimienta.",
        pasos: "1. Sazona los medallones de pescado con sal y pimienta. 2. Calienta el aceite en una olla, sofríe el ajo brevemente y añade el ají amarillo molido y la sal. Cocina durante unos minutos. 3. Incorpora la mitad de las tiras de cebolla, tomate, pimiento y ají amarillo. Mezcla y vierte la chicha de jora. 4. Coloca los medallones de pescado sobre la base de vegetales y cubre con el resto de las verduras. Añade el culantro picado y el caldo de pescado, mezclando con cuidado. 5. Tapa la olla y cocina durante 15 minutos o hasta que el pescado esté bien cocido. 6. Sirve decorado con culantro picado y acompaña con yuca cocida.",
        resumen: "Preparación costera de pescado cocido en sus jugos con verduras.",
        enlace: "https://cocineroperuano.com/recetas/sudado-de-pescado"
    },
    {
        id: "causa-atun",
        nombre: "Causa limeña de atún",
        imagen: "platos/receta-fondo-5.png",
        tiempo: 40,
        costo: 11,
        tipo: "Tradicional",
        hierro: "hemo",
        ingredientes: "Papa amarilla, atún en conserva, ají amarillo, limón, aceite vegetal, mayonesa, palta, huevo sancochado, choclo cocido, aceitunas, tomate, sal y pimienta.",
        pasos: "1. Corta los ajíes por la mitad a lo largo, retira las venas y semillas, y cocina en agua hirviendo. Retira la piel y licúa con una o dos cucharadas de agua hasta obtener una crema. Reserva. 2. Cocina las papas enteras y sin pelar en agua hirviendo durante 20 minutos o hasta que estén suaves. Escurre, pela mientras estén calientes y aplasta con un prensapapas. 3. Mezcla las papas con el ají amarillo molido, el aceite vegetal, el jugo de limón y la sal al gusto hasta obtener una masa bien sazonada. 4. Mezcla el atún escurrido con la mayonesa y corta la palta en tajadas. 5. Coloca en un molde aceitado o aro de pastelería una capa de masa de papa, una de atún con mayonesa, las tajadas de palta sazonadas con sal y pimienta, y otra capa de masa de papa. Refrigera. 6. Decora con huevos duros cortados en cuatro, aceitunas negras, perejil, cubitos de tomate y choclo cocido. Sirve frío.",
        enlace: "https://perudelicias.com/causa/"
    },
    {
        id: "ensalada-pallares",
        nombre: "Ensalada de pallares",
        imagen: "platos/receta-fondo-6.png",
        tiempo: 30,
        costo: 8,
        tipo: "Vegetariana",
        hierro: "no-hemo",
        ingredientes: "Pallares cocidos, tomate, cebolla roja, ají amarillo, lechuga, perejil, orégano, limón, aceite vegetal, sal y pimienta.",
        pasos: "1. Retira los pallares frescos de sus vainas y lávalos bien. No es necesario remojarlos previamente. 2. Cocina los pallares en una olla con agua y hojas de laurel durante 15 a 20 minutos. Verifica su cocción a partir de los 10 minutos para evitar que se deshagan. Escurre y deja enfriar. 3. Corta el tomate, la cebolla, el queso y las aceitunas, y pica finamente el perejil. 4. Mezcla los pallares con el tomate y la cebolla. Sazona con jugo de limón, sal, pimienta y vinagre blanco. 5. Incorpora el queso, las aceitunas y el perejil picado. Añade un chorrito de aceite, mezcla suavemente y rectifica la sazón. 6. Deja reposar durante 5 minutos y sirve fresco.",
        resumen: "Ensalada peruana de legumbres con vegetales y aliño cítrico.",
        enlace: "https://comidasperuanas.net/ensalada-de-pallares/"
    },
    //Ya está
    {
        id: "tortilla-espinaca",
        nombre: "Tortilla de espinaca",
        imagen: "platos/receta-fondo-7.png",
        tiempo: 20,
        costo: 6,
        tipo: "Vegetariana",
        hierro: "no-hemo",
        ingredientes: "Huevos, hojas de espinaca, queso rallado, harina de quinua opcional, aceite vegetal, sal y pimienta.",
        pasos: "1. Lavar muy bien toda la verdura, picarla en pequeñas porciones, llevarla a cocción y reservar hasta que se enfríe. 2. Picar finamente la cebolla y un diente de ajo. Saltear ambos en una sartén con un poco de aceite y reservar. 3. Batir dos huevos con ayuda de un tenedor, incorporando una cucharadita de sal y una pizca de pimienta. 4. En un recipiente, mezclar la espinaca ya fría con la cebolla y el ajo salteados. Añadir el queso rallado y los huevos batidos, e integrar bien todos los ingredientes. 5. Calentar una sartén con un poco de aceite en la base. Una vez caliente, verter toda la preparación y cocinar durante 5 minutos a fuego medio. 6. Cuando los bordes comiencen a desprenderse, colocar un plato sobre la sartén para voltear la tortilla. Cocinar durante 5 minutos más por el otro lado.",
        resumen: "Desayuno o cena sencilla con espinaca, huevo y queso.",
        enlace: "https://cookpad.com/pe/recetas/15483339"
    },
    {
        id: "ceviche-champinones",
        nombre: "Ceviche de champiñones",
        imagen: "platos/receta-fondo-8.png",
        tiempo: 22,
        costo: 10,
        tipo: "Vegetariana",
        hierro: "no-hemo",
        ingredientes: "Champiñones frescos, limón, cebolla roja, ají limo, ajo, culantro, camote cocido, choclo cocido, lechuga, sal y pimienta.",
        pasos: "1. Limpia los champiñones con un paño húmedo o papel de cocina, evitando lavarlos directamente con agua para conservar su textura. 2. Corta los champiñones en láminas delgadas o en cuartos, procurando que tengan un grosor uniforme. 3. Coloca la cebolla en un recipiente con agua fría y sal durante 10 minutos. Escurre bien para reducir su intensidad y mantenerla crocante. 4. Coloca los champiñones en un recipiente amplio, añade sal e incorpora poco a poco el jugo de limón hasta cubrirlos. Mezcla suavemente. 5. Agrega la cebolla, el ají picado, el ajo rallado (opcional), la pimienta y el culantro. Mezcla, deja reposar entre 5 y 8 minutos y rectifica la sazón con sal o limón. 6. Sirve inmediatamente acompañado de camote, choclo, canchita serrana y lechuga.",
        resumen: "Versión vegetariana del ceviche peruano con champiñones y limón.",
        enlace: "https://recetascocinaperuana.com/ceviche-de-champinones/"
    }
];


    const fichasRecetas = {
        "solterito-arequipeno": {
            porciones: 2,
            dificultad: "Fácil",
            ingredientes: [
                "1 taza de habas cocidas",
                "1 choclo cocido y desgranado",
                "100 g de queso fresco",
                "1 tomate mediano",
                "1/2 cebolla roja",
                "6 aceitunas negras",
                "1/4 de rocoto, al gusto",
                "2 limones",
                "1 cucharadita de aceite",
                "Perejil, orégano, sal y pimienta"
            ],
            nutricion: "Las habas aportan proteína vegetal, fibra y hierro no hemo. El choclo proporciona carbohidratos y el queso aporta calcio. El limón agrega vitamina C, que favorece la absorción del hierro vegetal.",
            tips: [
                "Enfría las habas y el choclo antes de mezclarlos.",
                "Agrega el limón al final para conservar la frescura."
            ],
            idealPara: "Estudiantes que buscan una comida vegetariana con legumbres y verduras.",
            momento: "Almuerzo o cena ligera.",
            galeria: [
                {
                    nombre: "Habas",
                    imagen: "ingredientes/habas.png"
                },
                {
                    nombre: "Choclo",
                    imagen: "ingredientes/choclos.png"
                },
                {
                    nombre: "Queso fresco",
                    imagen: "ingredientes/queso.png"
                },
                {
                    nombre: "Tomate",
                    imagen: "ingredientes/tomates.png"
                }
            ],
        },
        "choritos-chalaca": {
            porciones: 2,
            dificultad: "Fácil",
            ingredientes: [
                "12 choros frescos",
                "1/2 cebolla roja",
                "1 tomate mediano",
                "1/2 taza de choclo cocido",
                "3 limones",
                "1/4 de rocoto",
                "Perejil o culantro",
                "Aceite, sal y pimienta"
            ],
            nutricion: "Los choros aportan proteínas, hierro y vitamina B12. Los vegetales complementan el plato con fibra y vitamina C. El contenido nutricional depende del tamaño de los mariscos.",
            tips: [
                "Limpia bien los choros antes de cocinarlos.",
                "Descarta los choros que no se abran durante la cocción.",
                "Coloca la salsa fresca justo antes de servir."
            ],
            idealPara: "Estudiantes que buscan una comida vegetariana con legumbres y verduras.",
            momento: "Almuerzo o cena ligera.",
            galeria: [
                {
                    nombre: "Choros",
                    imagen: "ingredientes/choros.png"
                },
                {
                    nombre: "Culantro",
                    imagen: "ingredientes/culantro.png"
                },
                {
                    nombre: "Limon",
                    imagen: "ingredientes/limones.png"
                },
                {
                    nombre: "Rocoto",
                    imagen: "ingredientes/rocoto.png"
                }
            ],
        },
        "chaufa-pollo": {
            porciones: 2,
            dificultad: "Fácil",
            ingredientes: [
                "2 tazas de arroz previamente cocido",
                "200 g de pechuga de pollo",
                "2 huevos",
                "3 tallos de cebolla china",
                "1 diente de ajo",
                "1 cucharadita de kion rallado",
                "2 cucharadas de sillao",
                "1 cucharada de aceite vegetal",
                "Sal y pimienta"
            ],
            nutricion: "El pollo y el huevo aportan proteínas. El arroz proporciona carbohidratos para obtener energía. El pollo también contiene hierro, aunque no es de las fuentes más concentradas.",
            tips: [
                "Utiliza arroz cocido y refrigerado previamente.",
                "Saltea en pequeñas cantidades para evitar que el arroz quede húmedo.",
                "Cocina completamente el pollo antes de mezclarlo."
            ],
            idealPara: "Estudiantes que buscan una comida vegetariana con legumbres y verduras.",
            momento: "Almuerzo o cena ligera.",
            galeria: [
                {
                    nombre: "Pechuga de pollo",
                    imagen: "ingredientes/pollo.png"
                },
                {
                    nombre: "Sillao",
                    imagen: "ingredientes/sillao.png"
                },
                {
                    nombre: "Kion",
                    imagen: "ingredientes/kion.png"
                },
                {
                    nombre: "Cebolla china",
                    imagen: "ingredientes/china.png"
                }
            ],
        },
        "sudado-pescado": {
            porciones: 2,
            dificultad: "Fácil",
            ingredientes: [
                "2 medallones de pescado de 150 g",
                "1 cebolla roja",
                "2 tomates",
                "1/2 pimiento",
                "1 cucharada de ají amarillo",
                "1 diente de ajo",
                "1/2 taza de caldo de pescado",
                "Un chorrito de chicha de jora, opcional",
                "Culantro, aceite, sal y pimienta"
            ],
            nutricion: "El pescado aporta proteínas de buena calidad y vitamina B12. También proporciona hierro en cantidades variables según la especie. Las verduras añaden vitaminas y otros micronutrientes.",
            tips: [
                "Utiliza pescado fresco y de corte firme.",
                "Cocina a fuego medio con la olla tapada.",
                "Evita remover demasiado el pescado para que no se deshaga."
            ],
            idealPara: "Estudiantes que buscan una comida vegetariana con legumbres y verduras.",
            momento: "Almuerzo o cena ligera.",
            galeria: [
                {
                    nombre: "Pescado",
                    imagen: "ingredientes/pescado.png"
                },
                {
                    nombre: "Ají amarillo",
                    imagen: "ingredientes/aji-amarillo.png"
                },
                {
                    nombre: "Ajo",
                    imagen: "ingredientes/ajo.png"
                },
                {
                    nombre: "Chicha de jora",
                    imagen: "ingredientes/jora.png"
                }
            ],
        },
        "causa-atun": {
            porciones: 2,
            dificultad: "Media",
            ingredientes: [
                "400 g de papa amarilla",
                "1 lata de atún escurrido",
                "1 palta pequeña",
                "2 cucharadas de mayonesa",
                "2 cucharadas de pasta de ají amarillo",
                "2 limones",
                "1 huevo sancochado",
                "4 aceitunas",
                "Sal y aceite vegetal"
            ],
            nutricion: "El atún aporta proteínas y vitamina B12. La papa proporciona carbohidratos y la palta contiene grasas insaturadas. La cantidad de energía cambia según la mayonesa y el tamaño de la porción.",
            tips: [
                "Aplasta la papa mientras está caliente para conseguir una masa uniforme.",
                "Agrega el limón progresivamente para controlar la acidez.",
                "Refrigera antes de servir si deseas una presentación más firme."
            ],
            idealPara: "Estudiantes que buscan una comida vegetariana con legumbres y verduras.",
            momento: "Almuerzo o cena ligera.",
            galeria: [
                {
                    nombre: "Papa amarilla",
                    imagen: "ingredientes/papa-amarilla.png"
                },
                {
                    nombre: "Huevo",
                    imagen: "ingredientes/huevo.png"
                },
                {
                    nombre: "Palta",
                    imagen: "ingredientes/palta.png"
                },
                {
                    nombre: "Mayonesa",
                    imagen: "ingredientes/mayonesa.png"
                }
            ],
        },
        "ensalada-pallares": {
            porciones: 2,
            dificultad: "Fácil",
            ingredientes: [
                "2 tazas de pallares previamente cocidos",
                "1 tomate grande",
                "1/2 cebolla roja",
                "1/2 ají amarillo",
                "2 hojas de lechuga",
                "2 limones",
                "1 cucharadita de aceite",
                "Perejil, orégano, sal y pimienta"
            ],
            nutricion: "Los pallares aportan proteína vegetal, fibra y hierro no hemo. El limón proporciona vitamina C, que ayuda a aprovechar mejor el hierro procedente de alimentos vegetales.",
            tips: [
                "Usa pallares completamente cocidos y fríos.",
                "Enjuaga brevemente la cebolla si deseas reducir su intensidad.",
                "Mezcla el aliño antes de servir para evitar exceso de líquido."
            ],
            idealPara: "Estudiantes que buscan una comida vegetariana con legumbres y verduras.",
            momento: "Almuerzo o cena ligera.",
            galeria: [
                {
                    nombre: "Pallares",
                    imagen: "ingredientes/pallares.png"
                },
                {
                    nombre: "Lechuga",
                    imagen: "ingredientes/lechuga.png"
                },
                {
                    nombre: "Aceite",
                    imagen: "ingredientes/aceite.png"
                },
                {
                    nombre: "Cebolla",
                    imagen: "ingredientes/cebolla.png"
                }
            ],
        },
        "tortilla-espinaca": {
            porciones: 2,
            dificultad: "Fácil",
            ingredientes: [
                "3 huevos",
                "1 taza de hojas de espinaca",
                "50 g de queso fresco rallado",
                "1 cucharadita de aceite",
                "Sal y pimienta",
                "1 cucharada de harina de quinua, opcional"
            ],
            nutricion: "Los huevos aportan proteínas y vitamina B12. La espinaca contiene hierro no hemo y folatos, aunque parte de su hierro tiene una absorción limitada. El queso aporta calcio.",
            tips: [
                "Escurre bien la espinaca después de lavarla.",
                "Cocina a fuego medio para evitar que la tortilla se queme.",
                "Comprueba que el huevo esté completamente cocido."
            ],
            idealPara: "Estudiantes que buscan una comida vegetariana con legumbres y verduras.",
            momento: "Almuerzo o cena ligera.",
            galeria: [
                {
                    nombre: "Espinaca",
                    imagen: "ingredientes/espinaca.png"
                },
                {
                    nombre: "Sal y pimienta",
                    imagen: "ingredientes/sal-pimienta.png"
                },
                {
                    nombre: "Queso rallado",
                    imagen: "ingredientes/queso-rallado.png"
                },
                {
                    nombre: "Harina de quinua",
                    imagen: "ingredientes/harina-quinua.png"
                }
            ],
        },
        "ceviche-champinones": {
            porciones: 2,
            dificultad: "Fácil",
            ingredientes: [
                "250 g de champiñones frescos",
                "1/2 cebolla roja",
                "3 limones",
                "1 ají limo pequeño",
                "1 diente de ajo",
                "1 camote pequeño previamente cocido",
                "1/2 taza de choclo cocido",
                "Culantro, lechuga, sal y pimienta"
            ],
            nutricion: "Los champiñones aportan algunas vitaminas del grupo B y minerales. El limón contribuye con vitamina C y el camote aporta carbohidratos. Esta preparación no debe considerarse una fuente importante de hierro sin evaluar sus cantidades.",
            tips: [
                "Utiliza champiñones frescos y bien limpios.",
                "Córtalos en láminas uniformes.",
                "Añade el limón poco antes de servir para mantener la textura."
            ],
            idealPara: "Estudiantes que buscan una comida vegetariana con legumbres y verduras.",
            momento: "Almuerzo o cena ligera.",
            galeria: [
                {
                    nombre: "Champiñones",
                    imagen: "ingredientes/champinion.png"
                },
                {
                    nombre: "Aji limo",
                    imagen: "ingredientes/aji-limo.png"
                },
                {
                    nombre: "Camote",
                    imagen: "ingredientes/camote.png"
                },
                {
                    nombre: "Choclos",
                    imagen: "ingredientes/choclos.png"
                }
            ],
        }
    };

    const lista = document.getElementById("recetas-lista");
    if (!lista) return;
    const buscar = document.getElementById("recetas-buscar");
    const tiempo = document.getElementById("recetas-tiempo");
    const costo = document.getElementById("recetas-costo");
    const tipo = document.getElementById("recetas-tipo");
    const hierro = document.getElementById("recetas-hierro");
    const orden = document.getElementById("recetas-orden");
    const cantidad = document.getElementById("recetas-cantidad");
    const vacio = document.getElementById("recetas-vacio");
    const tarjetas = new Map(Array.from(lista.querySelectorAll("[data-receta-id]"), tarjeta => [tarjeta.dataset.recetaId, tarjeta]));
    function clonarPlantilla(id) {
        return document.getElementById(id).content.firstElementChild.cloneNode(true);
    }
    function completarLista(id, valores) {
        const elementos = valores.map(valor => {
            const item = clonarPlantilla("receta-item-template");
            item.textContent = valor;
            return item;
        });
        document.getElementById(id).replaceChildren(...elementos);
    }
    let favoritos = [];
    try {
        favoritos = JSON.parse(
            localStorage.getItem("recetasFavoritasAllsumaq") || "[]"
        );
        if (!Array.isArray(favoritos)) favoritos = [];
    } catch (_) {
        favoritos = [];
    }

    
    function abrirReceta(receta) {
        const extra = fichasRecetas[receta.id] || {};
        // Función para colocar texto
        function colocar(id, valor) {
            document.getElementById(id).textContent = valor;
        }
        // Encabezado
        colocar("ficha-receta-nombre", receta.nombre);
        document.getElementById("ficha-receta-nombre").dataset.catalogoId=receta.id;
        colocar("ficha-receta-resumen", receta.resumen);
        colocar(
            "ficha-receta-hierro",
            receta.hierro === "hemo"
                ? "Animal"
                : "Vegetal"
        );
        colocar(
            "ficha-receta-tipo",
            receta.tipo.charAt(0).toUpperCase() +
            receta.tipo.slice(1)
        );
        // Imagen
        const foto = document.getElementById("ficha-receta-foto");
        foto.src = receta.imagenTransparente || receta.imagen;
        foto.alt = receta.nombre;
        foto.classList.toggle(
            "ficha-receta-foto-transparente",
            Boolean(receta.imagenTransparente)
        );
        // Datos principales
        colocar("ficha-receta-tiempo", numeroValido(receta.tiempo)?receta.tiempo + " min aprox.":"No disponible");
        colocar("ficha-receta-costo", numeroValido(receta.costo)?"Hasta S/ " + receta.costo + " (ref.; " + ("preparación completa") + ")":"No disponible");
        colocar("ficha-receta-porciones", extra.porciones || "No disponible");
        colocar("ficha-receta-dificultad", extra.dificultad || "No disponible");
        // Información general
        colocar("ficha-receta-descripcion", receta.resumen || "Descripción no disponible.");
        colocar(
            "ficha-receta-nutricion",
            (extra.nutricion || "Información nutricional por completar.") + " Hierro por porción: " + (numeroValido(receta.hierroPorPorcion) && extra.porciones && receta.fuenteNutricional ? receta.hierroPorPorcion + " mg (estimado). Fuente: " + receta.fuenteNutricional : "no disponible sin cálculo documentado") + ". Fuente general: NIH ODS, Iron."
        );
        // Datos adicionales de la receta
        colocar(
            "ficha-receta-ideal",
            extra.idealPara || receta.idealPara || "Personas que buscan comidas variadas."
        );
        colocar("ficha-receta-tipo-info", receta.tipo);
        colocar(
            "ficha-receta-momento",
            extra.momento || receta.momento || "Almuerzo o cena."
        );
        // Ingredientes
        const listaIngredientes = extra.ingredientes ||
            receta.ingredientes.split(",").map(item => item.trim());
        completarLista("ficha-receta-ingredientes", listaIngredientes);
        // Galería de ingredientes
        const galeria = document.getElementById(
            "ficha-galeria-ingredientes"
        );
        galeria.replaceChildren();
        (extra.galeria || receta.galeria || []).forEach(item => {
            const contenedor = clonarPlantilla("receta-ingrediente-template");
            const imagen = contenedor.querySelector("img");
            imagen.src = item.imagen;
            imagen.alt = item.nombre;
            const nombre = contenedor.querySelector("span");
            nombre.textContent = item.nombre;
            galeria.appendChild(contenedor);
        });
        // Preparación numerada
        const listaPasos = Array.isArray(receta.pasos)
            ? receta.pasos
            : receta.pasos
                .split(/(?=\b\d+\.\s)/)
                .map(paso => paso.replace(/^\s*\d+\.\s*/, "").trim())
                .filter(Boolean);
        completarLista("ficha-receta-pasos", listaPasos);
        // Consejos
        completarLista("ficha-receta-consejos", extra.tips || [
            "Organiza los ingredientes antes de comenzar."
        ]);
        // Tres recetas relacionadas
        const contenedor = document.getElementById(
            "ficha-receta-lista-relacionadas"
        );
        contenedor.replaceChildren();
        const relacionadas = recetas
            .filter(otra => otra.id !== receta.id)
            .sort((a, b) =>
                Number(b.tipo === receta.tipo) -
                Number(a.tipo === receta.tipo)
            )
            .slice(0, 3);
        
        relacionadas.forEach(otra => {
            const tarjeta = clonarPlantilla("receta-relacionada-template");
            const imagen = tarjeta.querySelector(".ficha-relacionada-imagen");
            imagen.src = otra.imagen;
            imagen.alt = otra.nombre;
            const botonFavorito = tarjeta.querySelector(".ficha-relacionada-favorito");
            const corazon = botonFavorito.querySelector("img");
            function actualizarFavorito() {
                const guardado = favoritos.includes(otra.id);
                corazon.src = guardado ? "img/heart-rojo.png" : "img/heart.png";
                botonFavorito.setAttribute("aria-pressed", String(guardado));
                botonFavorito.setAttribute("aria-label", guardado ? "Quitar de favoritos" : "Guardar favorito");
            }
            actualizarFavorito();
            botonFavorito.addEventListener("click", () => {
                alternarFavorito(otra.id);
                actualizarFavorito();
            });
            tarjeta.querySelector("h4").textContent = otra.nombre;
            tarjeta.querySelector("[data-receta-tiempo]").textContent = otra.tiempo + " min";
            tarjeta.querySelector("[data-receta-costo]").textContent = "Hasta S/ " + otra.costo + " total";
            const botonVer = tarjeta.querySelector(".ficha-relacionada-ir");
            botonVer.setAttribute("aria-label", "Ver receta " + otra.nombre);
            botonVer.addEventListener("click", () => abrirReceta(otra));
            contenedor.appendChild(tarjeta);
        });
        // Mostrar la sección independiente
        mostrarVista("detalle-receta");
    }

    function alternarFavorito(id) {
        if (favoritos.includes(id)) {
            favoritos = favoritos.filter(item => item !== id);
        } else {
            favoritos.push(id);
        }
        try {
            localStorage.setItem("recetasFavoritasAllsumaq", JSON.stringify([...new Set(favoritos)]));
        } catch (_) {
            alert("El favorito solo se conserva en esta sesión; el navegador no permitió guardarlo.");
        }
        mostrarRecetas();
        document.dispatchEvent(new Event("allsumaq:favoritos"));
    }

    function mostrarRecetas() {
        const termino = normalizarTexto(buscar.value);
        let resultados = recetas.filter(receta => {
            return (
                (!termino ||
                    normalizarTexto(receta.nombre).includes(termino) ||
                    normalizarTexto(receta.ingredientes).includes(termino)) &&
                (!tiempo.value ||
                    (numeroValido(receta.tiempo) && receta.tiempo <= Number(tiempo.value))) &&
                (!costo.value ||
                    (numeroValido(receta.costo) && receta.costo <= Number(costo.value))) &&
                (!tipo.value ||
                    receta.tipo === tipo.value) &&
                (!hierro.value ||
                    (receta.hierro === "hemo" ? "animal" : "vegetal") === hierro.value)
            );
        });
        if (orden.value === "tiempo") {
            resultados.sort((a, b) => a.tiempo - b.tiempo);
        } else if (orden.value === "costo") {
            resultados.sort((a, b) => a.costo - b.costo);
        }
        cantidad.textContent = resultados.length;
        vacio.textContent = recetas.length ? "No se encontraron recetas. Ajusta la búsqueda o retira un filtro." : "Aún no hay recetas registradas.";
        vacio.hidden = resultados.length > 0;
        const visibles = new Set(resultados.map(receta => receta.id));
        tarjetas.forEach((tarjeta, id) => {
            tarjeta.hidden = !visibles.has(id);
            const guardado = favoritos.includes(id);
            const favorito = tarjeta.querySelector(".receta-favorito");
            favorito.classList.toggle("activo", guardado);
            favorito.setAttribute("aria-pressed", String(guardado));
            favorito.setAttribute("aria-label", guardado ? "Quitar de favoritos" : "A\u00f1adir a favoritos");
        });
        resultados.forEach(receta => lista.appendChild(tarjetas.get(receta.id)));
    }
    recetas.forEach(receta => {
        const tarjeta = tarjetas.get(receta.id);
        tarjeta.querySelector(".receta-ver").addEventListener("click", () => abrirReceta(receta));
        tarjeta.querySelector(".receta-favorito").addEventListener("click", () => alternarFavorito(receta.id));
    });
    [tiempo, costo, tipo, hierro, orden].forEach(filtro => {
        filtro.addEventListener("change", mostrarRecetas);
    });
    buscar.addEventListener("input", mostrarRecetas);
    const filtrosRecetas = document.getElementById("recetas-filtros");
    filtrosRecetas.addEventListener("submit", evento => evento.preventDefault());
    filtrosRecetas.addEventListener("reset", () => requestAnimationFrame(mostrarRecetas));
    document.getElementById("recetas-destacada")
        .addEventListener("click", () => abrirReceta(recetas[0]));
    document.getElementById("recetas-explorar")
        .addEventListener("click", () => {
            document.getElementById("recetas-lista")
                .scrollIntoView({ behavior: "smooth", block: "start" });
        });

    function volverARecetas() {
        volverVista("recetas");
        if (vistaActual !== "recetas") return;
        document.getElementById("recetas-lista")
            .scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
    }
    document.getElementById("ficha-receta-volver")
        .addEventListener("click", volverARecetas);
    document.getElementById("ficha-receta-ver-todas")
        .addEventListener("click", function() { mostrarVista("recetas"); });
    window.AllsumaqRecetas = {
        catalogo: recetas,
        abrir: function(id) { const receta = recetas.find(r => r.id === id); if (receta) abrirReceta(receta); },
        favoritos: function() { return favoritos.slice(); },
        actual: function() { return recetas.find(r=>r.id===document.getElementById("ficha-receta-nombre").dataset.catalogoId); },
        alternar: alternarFavorito,
        quitar: function(id) { if (favoritos.includes(id)) alternarFavorito(id); }
    };
    mostrarRecetas();
})();

// Registro, progreso, perfil y navegación: integración de la versión v4.
// Se reutilizan los componentes y clases del HTML/CSS original.
(function () {
    "use strict";
    const $ = (s, root = document) => root.querySelector(s);
    const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
    const claveRegistros = "registrosAllsumaq";
    const clavePerfil = "perfilAllsumaq";
    const valoresPerfil = { nombre: "Estudiante Allsumaq", meta: null, zona: "lince", preferencias: ["Rico en hierro", "Alto en proteína", "Tradicional"], alertas: true };
    function leer(clave, defecto) {
        try { const dato = JSON.parse(localStorage.getItem(clave)); return dato === null ? defecto : dato; } catch (_) { return defecto; }
    }
    function guardar(clave, valor) {
        try { localStorage.setItem(clave, JSON.stringify(valor)); return true; }
        catch (_) { alert("No se pudo guardar en este navegador. Revisa los permisos de almacenamiento."); return false; }
    }
    function lista(clave) { const x = leer(clave, []); return Array.isArray(x) ? x : []; }
    function perfil() { const p = leer(clavePerfil, {}); return Object.assign({}, valoresPerfil, p && typeof p === "object" && !Array.isArray(p) ? p : {}); }
    function normalizar(s) { return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim(); }
    function fechaLocal(d = new Date()) { return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; }
    function fechaBonita(s) { return new Date(s + "T12:00:00").toLocaleDateString("es-PE", { day: "numeric", month: "short", year: "numeric" }); }
    function diasRecientes() { const hoy = new Date(); hoy.setHours(12,0,0,0); return Array.from({length:7}, (_, i) => { const d = new Date(hoy); d.setDate(hoy.getDate()-6+i); return d; }); }
    function nodo(etiqueta, texto, clase) { const n = document.createElement(etiqueta); if (texto !== undefined) n.textContent = texto; if (clase) n.className = clase; return n; }
    function boton(texto, accion, clase = "mapa-ver") { const b = nodo("button", texto, clase); b.type = "button"; b.addEventListener("click", accion); return b; }
    function poner(sel, texto, root = document) { const e = $(sel, root); if (e) e.textContent = texto; }
    function activar(e, accion) {
        if (!e) return;
        if (!["BUTTON", "A"].includes(e.tagName)) {
            e.setAttribute("role", "button"); e.tabIndex = 0;
            e.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); accion(); } });
        }
        e.addEventListener("click", ev => { ev.preventDefault(); accion(); });
    }
    // Catálogo derivado de los datos del proyecto, no de estimaciones nutricionales inventadas.
    const catalogo = new Map();
    const porId = new Map();
    function agregar(nombre, imagen, hierro, id = null, ingredientes = "") { const k = normalizar(nombre); const dato={nombre,imagen,hierro,id,ingredientes}; if(k&&!catalogo.has(k)) catalogo.set(k,dato); if(id)porId.set(id,dato); }
    (window.ESTABLECIMIENTOS || []).forEach(x => agregar(x.plato, x.imagen, x.hierro, "mapa:"+x.id, x.ingredientes));
    (window.AllsumaqRecetas?.catalogo || []).forEach(x => agregar(x.nombre, x.imagen, x.hierro, "receta:"+x.id, x.ingredientes));
    const opcionesAcomp = ["Café", "Té", "Leche", "Agua", "Naranja", "Mandarina", "Limón", "Limonada", "Jugo de naranja", "Kiwi", "Papaya", "Guayaba", "Pimiento", "Manzana", "Arroz", "Pan", "Ensalada", "Yogur", "Palta", "Papa", "Huevo", "Lentejas", "Garbanzos", "Espinaca", "Plátano", "Quinua", "Pollo", "Pescado"];
    const catalogoAcomp = new Map(opcionesAcomp.map(x=>[normalizar(x),x]));
    function datosAlimento(nombre) { return catalogo.get(normalizar(nombre)); }
    function datosRegistro(r) { return (r.catalogoId && porId.get(r.catalogoId)) || datosAlimento(r.alimento); }
    function fuenteHierro(r) { return fuentesHierro(datosRegistro(r)).length > 0; }
    function registros() { return lista(claveRegistros).filter(r => r && typeof r.alimento === "string" && /^\d{4}-\d{2}-\d{2}$/.test(r.fecha)); }
    function ordenados() { return registros().slice().sort((a,b) => b.fecha.localeCompare(a.fecha) || String(b.creado || "").localeCompare(String(a.creado || ""))); }
    const tipos = { desayuno: "Desayuno", almuerzo: "Almuerzo", cena: "Cena", refrigerio: "Refrigerio" };
    function descripcion(r) { return `${fechaBonita(r.fecha)} · ${tipos[r.tipo] || r.tipo || "Sin tipo"}`; }
    function fechaHistorial(fechaIso) {
        return new Date(fechaIso + "T12:00:00").toLocaleDateString("es-PE", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    }

    function textoCantidadRegistros(total) {
        return total === 1 ? "1 registro" : `${total} registros`;
    }
    function iconoTipoConsumo(tipo) {
        const mapa = {
            desayuno: "img/desayuno.png",
            almuerzo: "img/almuerzo.png",
            cena: "img/cena.png",
            refrigerio: "img/refrigerio.png"
        };
        return mapa[tipo] || "img/almuerzo.png";
    }
    function textoTipoConsumo(tipo) {
        return tipos[tipo] || "Consumo";
    }
    // Un diálogo reutiliza los estilos existentes y conserva la navegación por teclado.
    const dialogo = $("#allsumaq-dialogo");
    const cerrar = $(".recetas-cerrar", dialogo); cerrar.addEventListener("click", () => dialogo.close());
    const titulo = $("#allsumaq-dialogo-titulo");
    const cuerpo = $("#allsumaq-dialogo-cuerpo");
    function abrir(t, construir, claseDialogo = "") {
    dialogo.className = "recetas-dialogo" + (claseDialogo ? " " + claseDialogo : "");
    titulo.textContent = t;
    cuerpo.replaceChildren();
    construir(cuerpo);
    if (!dialogo.open) dialogo.showModal();
    titulo.focus();
    }
    function campo(label, input, padre) { const div = nodo("div", undefined, "registro-campo"); const l = nodo("label", label); l.append(input); div.append(l); padre.append(div); return input; }
    function nota(padre, texto) { padre.append(nodo("p", texto)); }
    function accionDialogo(texto, fn) { const control = boton(texto, fn, "registro-guardar"); cuerpo.append(control); return control; }
    // Registro: catálogo de sugerencias y texto libre; fecha local y persistencia.
    const form = $("#formulario-consumo"), fecha = $("#fecha-consumo"), alimento = $("#buscar-consumo");
    alimento.setAttribute("aria-label", "Plato consumido (obligatorio)");
    const sugerencias = nodo("datalist"); sugerencias.id = "allsumaq-alimentos";
    for (const a of catalogo.values()) sugerencias.append(new Option(a.nombre, a.nombre));
    alimento.setAttribute("list", sugerencias.id); alimento.required = true; alimento.maxLength = 120; alimento.after(sugerencias);
    const acompanamiento = nodo("input"); acompanamiento.type = "text"; acompanamiento.placeholder = "Ej. café, té, naranja (opcional)"; acompanamiento.maxLength = 120; const sugerenciasAcomp=nodo("datalist"); sugerenciasAcomp.id="allsumaq-acompanamientos"; opcionesAcomp.forEach(x=>sugerenciasAcomp.append(new Option(x,x))); acompanamiento.setAttribute("list",sugerenciasAcomp.id);
    const bloqueAcomp = nodo("div", undefined, "registro-campo"); const etiquetaAcomp = nodo("label", "Bebida o acompañamiento (opcional)"); etiquetaAcomp.htmlFor = "allsumaq-acompanamiento"; acompanamiento.id = etiquetaAcomp.htmlFor; bloqueAcomp.append(etiquetaAcomp, acompanamiento,sugerenciasAcomp); alimento.closest(".registro-campo").after(bloqueAcomp);
    const estado = nodo("div", "", "registro-feedback-v8"); estado.setAttribute("role", "status"); estado.setAttribute("aria-live", "polite"); form.append(estado);
    const ayudaAlimento=nodo("small","Escribe y selecciona un plato del catálogo. Las bebidas y acompañamientos se eligen en el siguiente campo.","registro-ayuda-v8"); alimento.after(ayudaAlimento);
    bloqueAcomp.append(nodo("small","Elige una bebida o acompañamiento de la lista, o deja el campo vacío.","registro-ayuda-v8"));
    const validaciones = [alimento,acompanamiento,fecha,$("#observaciones")];
    function feedback(titulo,detalle,tipo="info") { estado.className="registro-feedback-v8 "+tipo;estado.replaceChildren(nodo("strong",titulo),nodo("p",detalle)); }
    function limpiarErrores(){validaciones.forEach(x=>{x.setCustomValidity("");x.removeAttribute("aria-invalid");});}
    function errorCampo(c,m){c.setCustomValidity(m);c.setAttribute("aria-invalid","true");feedback("Revisa los datos",m,"error");c.focus();c.reportValidity();return false;}
    function fechaValida(v){return /^\d{4}-\d{2}-\d{2}$/.test(v)&&v<=fechaLocal()&&v>="1900-01-01"&&!Number.isNaN(new Date(v+"T12:00:00").getTime());}
    function validarSeleccion(incluirAcomp=true){limpiarErrores();if(!datosAlimento(alimento.value))return errorCampo(alimento,"Selecciona un alimento o bebida disponible en la lista.");if(incluirAcomp&&acompanamiento.value.trim()&&!catalogoAcomp.has(normalizar(acompanamiento.value)))return errorCampo(acompanamiento,"Selecciona un acompañamiento de la lista o deja el campo vacío.");return true;}
    validaciones.forEach(x=>x.addEventListener("input",()=>{x.setCustomValidity("");x.removeAttribute("aria-invalid");}));
    const observaciones = $("#observaciones");
    const caracteresObservaciones = /^[\p{L} .,\r\n]*$/u;
    function filtrarObservaciones(evento) {
        if (evento.isComposing) return;
        const entrada = evento.currentTarget;
        const limpiar = texto => texto.normalize("NFC").replace(/[^\p{L} .,\r\n]/gu, "");
        const valor = entrada.value;
        const permitido = limpiar(valor);
        if (valor === permitido) return;
        const inicio = limpiar(valor.slice(0, entrada.selectionStart)).length;
        const fin = limpiar(valor.slice(0, entrada.selectionEnd)).length;
        entrada.value = permitido;
        entrada.setSelectionRange(inicio, fin);
    }
    observaciones.addEventListener("input", filtrarObservaciones);
    observaciones.addEventListener("compositionend", filtrarObservaciones);
    let referenciaConsumo = null;
    let filtroHistorial = "";
    alimento.addEventListener("input",()=>{ if(referenciaConsumo && normalizar(porId.get(referenciaConsumo)?.nombre)!==normalizar(alimento.value)) referenciaConsumo=null; });
    function prepararFecha() { fecha.max = fechaLocal(); if (!fecha.value) fecha.value = fechaLocal(); }
    prepararFecha();
    poner(".registro-aviso p", "Tus registros se guardan solo en este navegador. Puedes borrarlos desde Perfil.");
    function enlaceFuente(p, url, texto) { const a=nodo("a",texto); a.href=url; a.target="_blank"; a.rel="noopener noreferrer"; p.append(a); }
    function consejo(r) {
        if (!fuenteHierro(r)) return "Este alimento no tiene una fuente de hierro identificada en el catálogo. Puedes registrarlo sin asignarle nutrientes estimados.";
        const a=normalizar(r.acompanamiento);
        const inhibidor=/\b(cafe|te)\b/.test(a), vitamina=/\b(naranja|mandarina|limon|limonada|kiwi|papaya|guayaba|pimiento)\b/.test(a);
        if (inhibidor) return "El café o té puede reducir la absorción del hierro no hemo. El efecto depende de la combinación y no equivale a eliminar todo el hierro.";
        if (vitamina) return "La vitamina C puede favorecer la absorción del hierro no hemo.";
        if (!a) return "No indicaste acompañamiento. Puedes consultar alternativas con vitamina C si lo deseas.";
        if(a==="agua") return "El agua no aporta vitamina C. No se aplica una advertencia específica sobre esta combinación.";
        return "No hay una regla específica para este acompañamiento. Puedes mantener tu elección o consultar las alternativas con vitamina C.";
    }
    function borrador() { return {alimento:datosAlimento(alimento.value)?.nombre||alimento.value.trim(), acompanamiento:catalogoAcomp.get(normalizar(acompanamiento.value))||"",catalogoId:referenciaConsumo||datosAlimento(alimento.value)?.id||null}; }
    function mostrarEvaluacion(r) { abrir("Evaluar combinación",p=>{
        nota(p,r.alimento+" · "+(r.acompanamiento||"Sin acompañamiento"));
        const texto=consejo(r), tipo=texto.startsWith("El café")?"advertencia":texto.startsWith("La vitamina C")?"favorable":"informacion";
        const tarjeta=nodo("div",undefined,"evaluacion-v8 "+tipo);
        tarjeta.append(nodo("h3",tipo==="advertencia"?"Posible inhibidor":tipo==="favorable"?"Combinación favorable":"Orientación general"),nodo("p",texto));p.append(tarjeta);
        enlaceFuente(p,FUENTE_HIERRO,"Fuente: NIH ODS – Hierro"); nota(p,"Orientación general. No calcula hierro absorbido ni diagnostica anemia."); accionDialogo("Continuar con mi elección",()=>dialogo.close());}); }
    function mostrarAcompanamientos(r, desdeFicha=false) { abrir("Acompañamientos sugeridos",p=>{
        const contenido = $("#receta-acompanamientos-template").content.cloneNode(true);
        const disponible = fuenteHierro(r);
        $("[data-sugerencias]",contenido).hidden = !disponible;
        $("[data-sin-sugerencias]",contenido).hidden = disponible;
        $$("[data-acompanamiento]",contenido).forEach(b=>b.addEventListener("click",()=>{
            dialogo.close();
            if(desdeFicha)registrarDesde(r.alimento,r.catalogoId);
            acompanamiento.value=b.dataset.acompanamiento;
            acompanamiento.setCustomValidity("");acompanamiento.removeAttribute("aria-invalid");
            feedback("Acompañamiento seleccionado","Confirma Guardar para registrar el consumo.");
        }));
        $("[data-omitir]",contenido).addEventListener("click",()=>dialogo.close());
        p.append(contenido);
    }); }
    const evaluar = boton("Evaluar combinación",()=>{if(validarSeleccion())mostrarEvaluacion(borrador());});
    const sugerir = boton("Ver acompañamientos",()=>{if(validarSeleccion(false))mostrarAcompanamientos(borrador());});
    const orientacion=nodo("div",undefined,"registro-orientacion-v8");
    orientacion.append(nodo("h4","Orientación nutricional"),nodo("p","Consulta sugerencias de forma opcional antes de guardar."));
    const acciones=nodo("div",undefined,"registro-acciones-v8"); acciones.append(evaluar,sugerir);orientacion.append(acciones);bloqueAcomp.after(orientacion);
    form.noValidate=true;
    form.addEventListener("submit", ev => {
        ev.preventDefault();
        if(!validarSeleccion())return;
        const tipo = $('input[name="tipo-consumo"]:checked', form);
        if(!fechaValida(fecha.value)){errorCampo(fecha,"Selecciona una fecha válida que no sea futura.");return;}
        if(!tipo||!Object.hasOwn(tipos,tipo.value)){feedback("Revisa los datos","Selecciona desayuno, almuerzo, cena o refrigerio.","error");$('input[name="tipo-consumo"]',form).focus();return;}
        const obs=$("#observaciones");obs.value=obs.value.normalize("NFC");if(obs.value.length>300){errorCampo(obs,"Las observaciones admiten hasta 300 caracteres.");return;}
        if(!caracteresObservaciones.test(obs.value)){errorCampo(obs,"Solo se permiten letras, espacios, puntos y comas en Observaciones.");return;}
        const r={...borrador(),id:typeof crypto.randomUUID==="function"?crypto.randomUUID():String(Date.now())+Math.random(),fecha:fecha.value,tipo:tipo.value,observaciones:obs.value.trim(),creado:new Date().toISOString()};
        if(!guardar(claveRegistros,[...registros(),r])){feedback("No se pudo guardar","Revisa el almacenamiento de tu navegador e inténtalo nuevamente.","error");return;}
        referenciaConsumo=null;form.reset();limpiarErrores();prepararFecha();actualizarTodo();
        feedback("✓ Registro guardado correctamente",r.alimento+" · "+descripcion(r)+". Tu historial y progreso se han actualizado.","exito");
        estado.append(boton("Ver mi progreso",()=>mostrarVista("progreso"),"mapa-ver"));
    });
    // Historial: muestra registros reales; permite consultar y eliminar entradas propias.
    function verRegistro(r, volver) {
    const dato = datosRegistro(r) || {};
    const imagen = dato.imagen || "img/registro-historial.png";
    const acompanamiento = r.acompanamiento && r.acompanamiento.trim()
        ? r.acompanamiento
        : "No registrado";
    const observaciones = r.observaciones && r.observaciones.trim()
        ? r.observaciones
        : "Sin observaciones";
    const mensajeHierro = fuenteHierro(r)
        ? "Fuente de hierro según el catálogo."
        : "Aporte de hierro no clasificado en el catálogo.";

    abrir("Detalle del consumo", p => {
        const contenedor = nodo("div", undefined, "consumo-detalle");

        const encabezado = nodo("div", undefined, "consumo-detalle-encabezado");
        encabezado.innerHTML = `
            <h2>Detalle del consumo</h2>
        `;

        const tarjetaPrincipal = nodo("section", undefined, "consumo-detalle-tarjeta-principal");
        tarjetaPrincipal.innerHTML = `
            <img class="consumo-detalle-imagen" src="${imagen}" alt="${r.alimento}">
            <div class="consumo-detalle-info">
                <h3>${r.alimento}</h3>
                <div class="consumo-detalle-chips">
                    <div class="consumo-detalle-chip consumo-detalle-chip-fecha">
                        <img src="img/calendario.png" alt="Fecha">
                        <span>${fechaHistorial(r.fecha)}</span>
                    </div>
                    <div class="consumo-detalle-chip consumo-detalle-chip-tipo">
                        <img src="${iconoTipoConsumo(r.tipo)}" alt="${textoTipoConsumo(r.tipo)}">
                        <span>${textoTipoConsumo(r.tipo)}</span>
                    </div>
                </div>
            </div>
        `;

        const filaAcompanamiento = nodo("div", undefined, "consumo-detalle-fila");
        filaAcompanamiento.innerHTML = `
            <div class="consumo-detalle-fila-titulo">
                <span class="consumo-detalle-placeholder"><img src="img/acompanamiento.png" alt=""></span>
                <strong>Acompañamiento:</strong>
            </div>
            <p>${acompanamiento}</p>
        `;

        const filaObservaciones = nodo("div", undefined, "consumo-detalle-fila");
        filaObservaciones.innerHTML = `
            <div class="consumo-detalle-fila-titulo">
                <span class="consumo-detalle-placeholder"><img src="img/comentario.png" alt=""></span>
                <strong>Observaciones:</strong>
            </div>
            <p>${observaciones}</p>
        `;

        const avisoHierro = nodo("div", undefined, "consumo-detalle-aviso");
        avisoHierro.innerHTML = `
            <span class="consumo-detalle-placeholder"><img src="img/fuente-hierro.png" alt=""></span>
            <p>${mensajeHierro}</p>
        `;

        const acciones = nodo("div", undefined, "consumo-detalle-acciones");

        const botonEditar = nodo("button", undefined, "consumo-detalle-boton consumo-detalle-boton-principal");
        botonEditar.type = "button";
        botonEditar.innerHTML = `
            <span class="consumo-detalle-placeholder"><img src="img/lapiz.png" alt=""></span>
            <span>Editar registro</span>
        `;
        botonEditar.addEventListener("click", () => editarRegistro(r));

        const botonEliminar = nodo("button", undefined, "consumo-detalle-boton consumo-detalle-boton-secundario");
        botonEliminar.type = "button";
        botonEliminar.innerHTML = `
            <span class="consumo-detalle-placeholder"><img src="img/basura.png" alt=""></span>
            <span>Eliminar registro</span>
        `;
        botonEliminar.addEventListener("click", () => solicitarEliminarRegistro(r, volver));

        acciones.append(botonEditar, botonEliminar);

        const pie = nodo("div", undefined, "consumo-detalle-pie");

        if (volver) {
            const botonVolver = nodo("button", undefined, "consumo-detalle-volver boton-volver");
            botonVolver.type = "button";
            botonVolver.innerHTML = `
                <span>Volver al historial</span>
            `;
            botonVolver.addEventListener("click", volver);
            pie.append(botonVolver);
        }

        contenedor.append(
            encabezado,
            tarjetaPrincipal,
            filaAcompanamiento,
            filaObservaciones,
            avisoHierro,
            acciones,
            pie
        );

        p.append(contenedor);
    }, "dialogo-consumo-detalle");
}
    const confirmacionEliminar = $("#confirmar-eliminar-registro");
    $$("[data-cancelar-eliminacion]", confirmacionEliminar).forEach(b => b.addEventListener("click", () => confirmacionEliminar.close()));
    function solicitarEliminarRegistro(r, volver) {
        $("#confirmar-eliminar-alimento").textContent = r.alimento;
        const error = $("#confirmar-eliminar-error");
        error.hidden = true;
        error.textContent = "";
        $("#confirmar-eliminar-boton").onclick = () => {
            const rs = registros();
            const indice = rs.findIndex(x => r.id ? x.id === r.id : JSON.stringify(x) === JSON.stringify(r));
            if (indice < 0) {
                error.textContent = "Este registro ya no está disponible.";
                error.hidden = false;
                return;
            }
            rs.splice(indice, 1);
            try {
                localStorage.setItem(claveRegistros, JSON.stringify(rs));
            } catch (_) {
                error.textContent = "No se pudo eliminar el registro. Comprueba el almacenamiento del navegador e inténtalo de nuevo.";
                error.hidden = false;
                return;
            }
            confirmacionEliminar.close();
            actualizarTodo();
            if (volver) verHistorial(); else dialogo.close();
        };
        confirmacionEliminar.showModal();
        $(".confirmacion-cancelar", confirmacionEliminar).focus();
    }
    function editarRegistro(r) {
        abrir("Editar consumo",p=>{
            const nombre=nodo("input"); nombre.value=r.alimento; nombre.maxLength=120; nombre.setAttribute("list",sugerencias.id); campo("Alimento o bebida",nombre,p);
            const f=nodo("input"); f.type="date";f.value=r.fecha;f.max=fechaLocal();campo("Fecha",f,p);
            const t=nodo("select");Object.entries(tipos).forEach(([v,n])=>t.append(new Option(n,v)));t.value=r.tipo;campo("Tipo de consumo",t,p);
            const a=nodo("input");a.value=r.acompanamiento||"";a.setAttribute("list",sugerenciasAcomp.id);campo("Acompañamiento",a,p);
            const o=nodo("textarea");o.value=r.observaciones||"";o.maxLength=300;campo("Observaciones",o,p);
            o.addEventListener("input", filtrarObservaciones);
            o.addEventListener("compositionend", filtrarObservaciones);
            const ayudaObservaciones=nodo("small","Solo letras, espacios, puntos y comas. Máximo 300 caracteres.","registro-ayuda-v8");
            ayudaObservaciones.id="editar-observaciones-ayuda";
            o.setAttribute("aria-describedby",ayudaObservaciones.id);
            o.closest(".registro-campo").append(ayudaObservaciones);
            const error=nodo("p","");error.setAttribute("role","status");p.append(error);
            const guardarCambios = accionDialogo("Guardar cambios",()=>{o.value=o.value.normalize("NFC");if(!caracteresObservaciones.test(o.value)){error.textContent="Solo se permiten letras, espacios, puntos y comas en Observaciones.";o.focus();return;}if(!fechaValida(f.value)||!Object.hasOwn(tipos,t.value)||(!datosAlimento(nombre.value)&&normalizar(nombre.value)!==normalizar(r.alimento))||(a.value.trim()&&!catalogoAcomp.has(normalizar(a.value))&&normalizar(a.value)!==normalizar(r.acompanamiento))||o.value.length>300){error.textContent="Revisa la fecha, tipo, alimentos del catálogo y observaciones (máximo 300 caracteres).";return;}const rs=registros();const i=rs.findIndex(x=>r.id?x.id===r.id:JSON.stringify(x)===JSON.stringify(r));if(i<0){error.textContent="El registro ya no está disponible.";return;}rs[i]={...r,alimento:datosAlimento(nombre.value)?.nombre||r.alimento,fecha:f.value,tipo:t.value,acompanamiento:catalogoAcomp.get(normalizar(a.value))||a.value.trim(),observaciones:o.value.trim(),catalogoId:normalizar(nombre.value)===normalizar(r.alimento)?r.catalogoId||datosAlimento(nombre.value)?.id||null:datosAlimento(nombre.value)?.id||null};if(guardar(claveRegistros,rs)){actualizarTodo();verHistorial();}});
            const acciones = nodo("div", undefined, "editar-consumo-acciones");
            acciones.append(guardarCambios, boton("Cancelar",()=>verRegistro(r,verHistorial),"editar-consumo-cancelar"));
            p.append(acciones);
        });
    }
    function verHistorial() {
        const rs = ordenados().filter(r => !filtroHistorial || r.fecha === filtroHistorial);
        abrir("Historial de consumo", p => {
            const contenedor = nodo("div", undefined, "historial-consumo");
            const cabecera = nodo("div", undefined, "historial-consumo-cabecera");
            cabecera.innerHTML = `
                <div class="historial-consumo-cabecera-icono">
                    <img src="img/registro-historial.png" alt="">
                </div>
                <div class="historial-consumo-cabecera-texto">
                    <h2>Historial de consumo</h2>
                    <p>Consulta tus comidas registradas</p>
                </div>
            `;
            const separador1 = nodo("div", undefined, "historial-consumo-linea");
            const bloqueFiltro = nodo("div", undefined, "historial-consumo-bloque");
            const tituloFiltro = nodo("h3", "Consultar por fecha", "historial-consumo-subtitulo");
            const filaFiltro = nodo("div", undefined, "historial-consumo-fila-filtro");
            const campoFecha = nodo("div", undefined, "historial-consumo-campo-fecha");
            const filtro = nodo("input", "", "historial-consumo-input");
            filtro.type = "date";
            filtro.value = filtroHistorial;
            filtro.max = fechaLocal();
            filtro.addEventListener("change", () => {
                filtroHistorial = filtro.value;
                verHistorial();
            });
            campoFecha.append(filtro);
            const botonTodas = nodo("button", "Todas las fechas", "historial-consumo-boton-fecha");
            botonTodas.type = "button";
            botonTodas.addEventListener("click", () => {
                filtroHistorial = "";
                verHistorial();
            });
            filaFiltro.append(campoFecha, botonTodas);
            bloqueFiltro.append(tituloFiltro, filaFiltro);
            const resultadosEncabezado = nodo("div", undefined, "historial-consumo-resultados-encabezado");
            resultadosEncabezado.innerHTML = `
                <p class="historial-consumo-resultados-titulo">Resultados de la consulta</p>
                <span class="historial-consumo-badge">${textoCantidadRegistros(rs.length)}</span>
            `;
            const lista = nodo("div", undefined, "historial-consumo-lista");
            if (!rs.length) {
                const vacio = nodo("div", undefined, "historial-consumo-vacio");
                vacio.innerHTML = `
                    <p>${filtroHistorial ? "No hay registros para esta fecha." : "Aún no tienes registros guardados."}</p>
                    <small>${filtroHistorial ? "Prueba con otra fecha o pulsa “Todas las fechas”." : "Puedes comenzar registrando tu primera comida."}</small>
                `;
                lista.append(vacio);
            } else {
                rs.forEach(r => {
                    const tarjeta = nodo("article", undefined, "historial-consumo-item");
                    const bloqueIcono = nodo("div", undefined, "historial-consumo-item-icono");
                    const fotoPlato = nodo("img");
                    fotoPlato.src = datosRegistro(r)?.imagen || "img/registro-historial.png";
                    fotoPlato.alt = r.alimento;
                    fotoPlato.loading = "lazy";
                    bloqueIcono.append(fotoPlato);
                    const contenido = nodo("div", undefined, "historial-consumo-item-contenido");
                    const titulo = nodo("h4", r.alimento, "historial-consumo-item-titulo");
                    const meta = nodo("div", undefined, "historial-consumo-item-meta");
                    meta.innerHTML = `
                        <img src="img/calendario.png" alt="">
                        <span>${fechaHistorial(r.fecha)} · ${textoTipoConsumo(r.tipo)}</span>
                    `;
                    contenido.append(titulo, meta);
                    const botonDetalle = nodo("button", undefined, "historial-consumo-ver");
                    botonDetalle.type = "button";
                    botonDetalle.innerHTML = `
                        <span>Ver detalles</span>
                    `;
                    botonDetalle.setAttribute("aria-label", "Ver detalles de " + r.alimento);
                    botonDetalle.addEventListener("click", () => verRegistro(r, verHistorial));
                    tarjeta.append(bloqueIcono, contenido, botonDetalle);
                    lista.append(tarjeta);
                });
            }
            const separador2 = nodo("div", undefined, "historial-consumo-linea");
            const botonRegistrar = nodo("button", undefined, "historial-consumo-registrar");
            botonRegistrar.type = "button";
            botonRegistrar.innerHTML = `
                <span aria-hidden="true">＋</span>
                <span>Registrar comida</span>
            `;
            botonRegistrar.addEventListener("click", () => {
                dialogo.close();
                mostrarVista("registrar");
            });
            contenedor.append(
                cabecera,
                separador1,
                bloqueFiltro,
                resultadosEncabezado,
                lista,
                separador2,
                botonRegistrar
            );
            p.append(contenedor);
        }, "dialogo-historial-consumo");
    }
    const registro = $("#registrar"), progreso = $("#progreso"), perfilVista = $("#perfil");
    function actualizarRegistro() {
        const rs = ordenados(), ultimo = rs[0];
        poner("#total-registros", rs.length, registro); poner("#mensaje-historial", rs.length ? "Consulta tus consumos registrados." : "Tu actividad aparecerá aquí", registro);
        poner("#titulo-registro", ultimo ? "Último registro" : "Primer registro", registro);
        poner("#estado-registro", ultimo ? ultimo.alimento : "Aún no registras comidas.", registro);
        poner("#mensaje-registro", ultimo ? descripcion(ultimo) : "Completa el formulario para comenzar.", registro);
    }
    // Cálculo de indicadores de los últimos siete días, sin duplicar días con varios consumos.
    function resumenSemanal(rs, metaElegida, claves) {
        const semana = rs.filter(r => claves.includes(r.fecha));
        const conteos = claves.map(f => semana.filter(r => r.fecha === f).length);
        const dias = conteos.filter(n => n > 0).length;
        const ricos = semana.filter(fuenteHierro).length;
        const meta = Number.isInteger(metaElegida)&&metaElegida>=1&&metaElegida<=7?metaElegida:null;
        return { conteos, dias, ricos, meta, cifras: [dias + " de 7", ricos, Math.round(dias/7*100) + "%", meta===null?"Sin meta":Math.min(100,Math.round(dias/meta*100)) + "%"] };
    }
    function actualizarProgreso() {
        const ds = diasRecientes(), claves = ds.map(d => fechaLocal(d)), rs = ordenados();
        const { conteos, dias, ricos, meta, cifras } = resumenSemanal(rs, perfil().meta, claves);
        const tarjetas = $$(".progreso-contenedor .registro-resumen > .resumen-tarjeta", progreso);
        tarjetas.forEach((t,i) => poner("h2", cifras[i], t));
        poner("p", "Días con consumos registrados", tarjetas[0]); poner("p", "Comidas con fuentes identificadas · últimos 7 días. No mide hierro absorbido.", tarjetas[1]); poner("p", meta===null?"No hay meta activa":`${dias} días de registro · meta ${meta} días por semana`, tarjetas[3]);
        let periodo=$("#periodo-progreso"); if(!periodo){periodo=nodo("p","");periodo.id="periodo-progreso";$(".grafico-eje",progreso).closest(".grafico-eje").parentElement.before(periodo);} periodo.textContent=fechaBonita(claves[0])+" al "+fechaBonita(claves[6])+" · "+(rs.filter(r=>claves.includes(r.fecha)&&!fuenteHierro(r)).length)+" registros sin fuente de hierro identificada. Cero registros no significa que no comiste.";
        poner(".registro-semanal.texto h3", dias + " de 7", progreso);
        const max = Math.max(4, Math.ceil(Math.max(...conteos)/4)*4);
        $$(".grafico-eje span", progreso).forEach((e,i) => e.textContent = max - i*max/4);
        $$(".barra-dia", progreso).forEach((e,i) => {
            const b = $(".barra",e); b.style.height = (conteos[i]/max*100) + "%"; b.classList.toggle("barra-actual", i===6);
            const dia = ds[i].toLocaleDateString("es-PE", {weekday:"short"}).replace(".", "");
            poner("span", dia.charAt(0).toUpperCase()+dia.slice(1)+" "+ds[i].getDate(),e); e.title = `${fechaBonita(claves[i])}: ${conteos[i]?conteos[i]+" consumos":"Sin registro"}`; e.setAttribute("aria-label", e.title);
        });
        const recientes = $$(".actividad-reciente.tarjeta", progreso);
        recientes.forEach((t,i) => {
            const r = rs[i]; t.hidden = !r; t.style.display = r ? "" : "none";
            const abrirDetalle = $(".progreso-flecha",t);
            abrirDetalle.onclick = r ? () => verRegistro(r, verHistorial) : null;
            if (!r) return;
            const img = $(".actividad-reciente.imagen img",t); img.src = datosAlimento(r.alimento)?.imagen || "img/registro-historial.png"; img.alt = r.alimento;
            poner("h3",r.alimento,t); const ps = $$(".actividad-reciente.descripcion p",t); ps[0].textContent = descripcion(r); ps[1].textContent = fuenteHierro(r) ? "Fuente de hierro según catálogo" : "Consumo registrado";
            abrirDetalle.setAttribute("aria-label", "Ver detalle de " + r.alimento);
        });
        let vacio = $("#allsumaq-actividad-vacia"); if (!vacio) { vacio = nodo("p", "Aún no tienes registros. Registra tu primer consumo para empezar."); vacio.id="allsumaq-actividad-vacia"; $(".progreso-paneles > .actividad-reciente",progreso).append(vacio); } vacio.hidden = rs.length > 0;
        const mensajes = $$(".mensajes .resumen-tarjeta",progreso);
        poner("h2", meta !== null && dias >= meta ? "¡Meta alcanzada!" : dias ? "¡Sigue avanzando!" : "Comienza hoy", mensajes[0]);
        poner("p", `Registraste consumos durante ${dias} de los últimos 7 días.`, mensajes[0]);
        poner("p", ricos ? "Explora nuevas recetas con hierro para variar tus comidas." : "Explora alimentos ricos en hierro y registra lo que consumas.", mensajes[1]);
    }
    // Perfil: favoritos de recetas y establecimientos, edición local y zona real del mapa.
    function editarZona() {
        abrir("Zona de referencia", p => {
            const datos=perfil(); const select=nodo("select"); select.append(new Option("Seleccionar distrito","")); Object.entries(window.CONFIG_MAPA.distritos).forEach(([id,d])=>select.append(new Option(d.nombre,id))); select.value=datos.zona; campo("Distrito de referencia",select,p);
            nota(p,"Esta zona se usará al abrir Mapa o pulsar Usar zona de Perfil. Puedes cambiar temporalmente el origen con Mi ubicación o tocando el mapa.");
            accionDialogo("Guardar zona",()=>{if(!select.value){alert("Selecciona un distrito.");return;}if(guardar(clavePerfil,{...datos,zona:select.value})){window.AllsumaqMapa.zona(select.value); actualizarPerfil();dialogo.close();}});
            p.append(boton("Ir al mapa",()=>{dialogo.close(); mostrarVista("mapa");}));
        });
    }
    // Perfil V8: panel contextual a la derecha; el menú lateral permanece visible.
    const panelPerfil = $("#perfil-panel-contenido", perfilVista);
    const panelesPerfil = {
        cuenta: ["Mi perfil", "Administra la información que utilizas en Allsumaq.", "img/allsumaq_menu_mi_perfil.webp"],
        favoritos: ["Mis favoritos", "Recetas y establecimientos que guardaste.", "img/allsumaq_menu_mis_favoritos.webp"],
        preferencias: ["Preferencias alimentarias", "Personaliza las opciones que quieres encontrar.", "img/allsumaq_menu_preferencias_alimentarias.webp"],
        zona: ["Zona de referencia", "Elige un distrito para recibir opciones cercanas.", "img/allsumaq_menu_zona_referencia.webp"],
        privacidad: ["Privacidad y notificaciones", "Gestiona tus datos y preferencias locales.", "img/allsumaq_menu_privacidad_notificaciones.webp"]
    };
    let panelActivoPerfil = "cuenta";
    function accionPerfil(texto, fn, clase="") {
        const b=boton(texto,fn,"perfil-btn"+(clase?" "+clase:""));return b;
    }
    function bloqueAcciones(p) {const d=nodo("div",undefined,"perfil-acciones");p.append(d);return d;}
    function encabezadoPanel(p, clave) {
        const [tituloPanel,descripcionPanel,icono]=panelesPerfil[clave];
        const cab=nodo("div",undefined,"perfil-panel-titulo");
        const red=nodo("span",undefined,"perfil-panel-icono"), img=nodo("img");img.src=icono;img.alt="";red.append(img);
        const txt=nodo("div");txt.append(nodo("h2",tituloPanel),nodo("p",descripcionPanel));cab.append(red,txt);p.append(cab);
    }
    function campoPerfil(p,texto,input) {
        const l=nodo("label",undefined,"perfil-campo"),et=nodo("span",texto);l.append(et,input);p.append(l);return input;
    }
    function mostrarPanelPerfil(clave="cuenta") {
        if (!panelesPerfil[clave] || !panelPerfil) return;
        panelActivoPerfil=clave;
        $$(".opciones-perfil",perfilVista).forEach(b=>{
            const activo=b.dataset.panel===clave;b.classList.toggle("activo",activo);b.setAttribute("aria-pressed",String(activo));
        });
        panelPerfil.replaceChildren();encabezadoPanel(panelPerfil,clave);
        const datos=perfil();
        if (clave==="cuenta") {
            const resumen=nodo("div",undefined,"perfil-resumen");
            [["Nombre visible",datos.nombre],["Meta de registro",datos.meta?`${datos.meta} días por semana`:"Sin meta"],
             ["Distrito de referencia",window.CONFIG_MAPA?.distritos?.[datos.zona]?.nombre||"Sin seleccionar"],
             ["Consumos registrados",String(registros().length)]].forEach(([l,v])=>{
                const d=nodo("div",undefined,"perfil-resumen-item");d.append(nodo("small",l),nodo("strong",v));resumen.append(d);
            });panelPerfil.append(resumen);
            const f=nodo("form",undefined,"perfil-form");
            const nombre=nodo("input");nombre.type="text";nombre.value=datos.nombre;nombre.maxLength=50;nombre.required=true;
            campoPerfil(f,"Nombre visible",nombre);
            const meta=nodo("input");meta.type="number";meta.min="1";meta.max="7";meta.step="1";meta.placeholder="Sin meta";meta.value=datos.meta??"";
            campoPerfil(f,"Meta de días con registros por semana (1 a 7)",meta);
            f.append(nodo("p","La meta indica constancia al registrar, no un objetivo médico de consumo de hierro.","perfil-nota"));
            const a=bloqueAcciones(f),guardarBtn=nodo("button","Guardar cambios","perfil-btn");guardarBtn.type="submit";a.append(guardarBtn);
            f.addEventListener("submit",ev=>{ev.preventDefault();const nombreNuevo=nombre.value.trim(),m=meta.value===""?null:Number(meta.value);
                if(!nombreNuevo||nombreNuevo.length>50||!/\p{L}/u.test(nombreNuevo)||m!==null&&(!Number.isInteger(m)||m<1||m>7)){
                    alert("Ingresa un nombre válido y una meta entre 1 y 7 días.");return;
                }
                if(guardar(clavePerfil,{...perfil(),nombre:nombreNuevo,meta:m})){actualizarTodo();}
            });panelPerfil.append(f);
        } else if (clave==="favoritos") {
            const rr=(window.AllsumaqRecetas?.catalogo||[]).filter(r=>(window.AllsumaqRecetas?.favoritos()||[]).includes(r.id));
            const ll=(window.ESTABLECIMIENTOS||[]).filter(l=>lista("establecimientosGuardadosAllsumaq").includes(l.id));
            if(!rr.length&&!ll.length){panelPerfil.append(nodo("div","Aún no tienes favoritos. Guarda platos en Mapa o recetas para consultarlos aquí.","perfil-estado"));}
            const listaEl=nodo("div",undefined,"perfil-lista");
            function itemFavorito(nombre,detalle,imagen,ver,quitar){
                const fila=nodo("article",undefined,"perfil-item"),foto=nodo("img");foto.src=imagen||"img/registro-historial.png";foto.alt=nombre;
                const info=nodo("div",undefined,"perfil-item-info");info.append(nodo("h3",nombre),nodo("p",detalle));
                const acciones=nodo("div",undefined,"perfil-item-acciones");acciones.append(accionPerfil("Ver detalle",ver),accionPerfil("Quitar",quitar,"secundario"));
                fila.append(foto,info,acciones);listaEl.append(fila);
            }
            rr.forEach(r=>itemFavorito(r.nombre,`Receta · ${r.tiempo} min`,r.imagen,()=>window.AllsumaqRecetas.abrir(r.id),()=>{window.AllsumaqRecetas.quitar(r.id);mostrarPanelPerfil("favoritos");}));
            ll.forEach(l=>itemFavorito(l.plato||l.nombre,l.nombre,l.imagen,()=>window.AllsumaqMapa.detalle(l.id),()=>{
                const ids=lista("establecimientosGuardadosAllsumaq").filter(id=>id!==l.id);
                if(guardar("establecimientosGuardadosAllsumaq",ids)){document.dispatchEvent(new Event("allsumaq:favoritos"));mostrarPanelPerfil("favoritos");}
            }));panelPerfil.append(listaEl);
            bloqueAcciones(panelPerfil).append(accionPerfil("Explorar recetas",()=>mostrarVista("recetas"),"secundario"),accionPerfil("Ver alimentos",()=>mostrarVista("mapa"),"secundario"));
        } else if (clave==="preferencias") {
            const f=nodo("form",undefined,"perfil-form"),grupo=nodo("div",undefined,"perfil-preferencias");
            const opts=["Rico en hierro","Alto en proteína","Tradicional","Vegetariana","Económica"];
            const checks=opts.map(op=>{const l=nodo("label"),check=nodo("input");check.type="checkbox";check.value=op;check.checked=Array.isArray(datos.preferencias)&&datos.preferencias.includes(op);l.append(check,nodo("span",op));grupo.append(l);return check;});
            f.append(grupo,nodo("p","Puedes modificar estas opciones cuando quieras. Se guardan únicamente en este navegador.","perfil-nota"));
            const a=bloqueAcciones(f),b=nodo("button","Guardar preferencias","perfil-btn");b.type="submit";a.append(b);
            f.addEventListener("submit",ev=>{ev.preventDefault();if(guardar(clavePerfil,{...perfil(),preferencias:checks.filter(x=>x.checked).map(x=>x.value)}))actualizarTodo();});
            panelPerfil.append(f);
        } else if (clave==="zona") {
            const f=nodo("form",undefined,"perfil-form"),select=nodo("select");
            select.append(new Option("Selecciona un distrito",""));
            Object.entries(window.CONFIG_MAPA?.distritos||{}).forEach(([id,d])=>select.append(new Option(d.nombre,id)));
            select.value=datos.zona||"";select.required=true;campoPerfil(f,"Distrito de referencia",select);
            f.append(nodo("p","Este distrito se utilizará como referencia para buscar opciones cercanas en Mapa. También puedes cambiar temporalmente tu ubicación desde el mapa.","perfil-nota"));
            const a=bloqueAcciones(f),b=nodo("button","Guardar zona","perfil-btn");b.type="submit";a.append(b,accionPerfil("Ir al mapa",()=>mostrarVista("mapa"),"secundario"));
            f.addEventListener("submit",ev=>{ev.preventDefault();if(!select.value)return;if(guardar(clavePerfil,{...perfil(),zona:select.value})){
                window.AllsumaqMapa?.zona?.(select.value);actualizarTodo();
            }});panelPerfil.append(f);
        } else if (clave==="privacidad") {
            const f=nodo("form",undefined,"perfil-form"),l=nodo("label",undefined,"perfil-switch"),check=nodo("input");
            check.type="checkbox";check.checked=datos.alertas!==false;l.append(check,nodo("span","Mostrar consejos de alimentación al registrar"));f.append(l);
            f.append(nodo("p","Tus registros y preferencias se almacenan en este navegador. Allsumaq no dispone de cuentas remotas ni envía notificaciones en segundo plano.","perfil-nota"));
            const a=bloqueAcciones(f),b=nodo("button","Guardar configuración","perfil-btn");b.type="submit";a.append(b);
            a.append(accionPerfil("Borrar mis datos locales",()=>{
                if(!confirm("¿Eliminar todos los registros, favoritos y preferencias almacenados en este navegador?"))return;
                try{[claveRegistros,clavePerfil,"recetasFavoritasAllsumaq","establecimientosGuardadosAllsumaq"].forEach(k=>localStorage.removeItem(k));location.reload();}
                catch(_){alert("No se pudieron borrar los datos.");}
            },"peligro"));
            f.addEventListener("submit",ev=>{ev.preventDefault();if(guardar(clavePerfil,{...perfil(),alertas:check.checked}))actualizarTodo();});panelPerfil.append(f);
        }
    }
    function actualizarPerfil() {
        poner(".datos-persona h2",perfil().nombre,perfilVista);
        mostrarPanelPerfil(panelActivoPerfil);
    }
    function actualizarTodo(){actualizarRegistro();actualizarProgreso();actualizarPerfil();}
    activar($(".progreso-boton-principal",progreso),()=>mostrarVista("registrar")); activar($(".progreso-boton-secundario",progreso),verHistorial); activar($(".ver-todo",progreso),verHistorial);
    activar($(".mensajes .progreso-flecha",progreso),()=>mostrarVista("recetas"));
    // Cada opción cambia el panel derecho; ya no abre una ventana modal.
    $$(".opciones-perfil",perfilVista).forEach(opcion=>activar(opcion,()=>mostrarPanelPerfil(opcion.dataset.panel)));
    activar($('.acciones-header button[aria-label="Perfil"]'),()=>mostrarVista("perfil"));
    // Botones superiores: se insertan desde JS usando el estilo existente de volver a recetas.
    const volverDetalle=$("#detalle-volver"); $(".detalle-contenedor").prepend(volverDetalle); volverDetalle.classList.add("ficha-receta-volver");
    document.querySelector('[data-volver="recetas"]').addEventListener("click",()=>volverVista("inicio"));
    const destinos={mapa:"#mapa .hero-contenido",registrar:".registro-contenedor",progreso:".progreso-contenedor",perfil:".perfil-contenedor"};
    Object.entries(destinos).forEach(([id,sel])=>{const cont=$(sel); const b=boton("Regresar",()=>volverVista("inicio"),"ficha-receta-volver boton-volver"); b.dataset.volver=id; cont.prepend(b);});
    // Acceso al registro desde las fichas: conserva la selección del catálogo.
    function registrarDesde(nombre,id){form.reset(); limpiarErrores(); prepararFecha(); referenciaConsumo=id||null; mostrarVista("registrar"); alimento.value=nombre; alimento.focus({preventScroll:true}); feedback("Alimento seleccionado","Completa y confirma el registro.");}
    $("#ficha-receta-registrar").addEventListener("click",()=>registrarDesde($("#ficha-receta-nombre").textContent,"receta:"+$("#ficha-receta-nombre").dataset.catalogoId));
    const rLocal=boton("Registrar consumo",()=>registrarDesde($("#detalle-plato").textContent,"mapa:"+$("#detalle-plato").dataset.catalogoId),"detalle-boton-principal"); $(".detalle-registro-acciones").append(rLocal);
    const favReceta=$("#ficha-receta-guardar"); favReceta.addEventListener("click",()=>{const r=window.AllsumaqRecetas.actual();if(r)window.AllsumaqRecetas.alternar(r.id);});
    function estadoFavoritoReceta(){const r=window.AllsumaqRecetas.actual();const f=!!r&&window.AllsumaqRecetas.favoritos().includes(r.id);$("#ficha-receta-guardar-texto").textContent=f?"Quitar de favoritos":"Guardar receta";$("#ficha-receta-guardar-icono").src=f?"img/heart-rojo.png":"img/heart.png";favReceta.setAttribute("aria-pressed",String(f));}
    $("#ficha-receta-acompanamientos").addEventListener("click",()=>{const r=window.AllsumaqRecetas.actual();if(r)mostrarAcompanamientos({alimento:r.nombre,catalogoId:"receta:"+r.id},true);});
    document.addEventListener("allsumaq:favoritos",()=>{actualizarPerfil();estadoFavoritoReceta();});
    document.addEventListener("allsumaq:referencia",actualizarPerfil);
    document.addEventListener("allsumaq:editar-zona", editarZona);
    document.addEventListener("allsumaq:vista",()=>{actualizarTodo();prepararFecha();estadoFavoritoReceta();});
    window.addEventListener("storage",ev=>{if([claveRegistros,clavePerfil,"establecimientosGuardadosAllsumaq"].includes(ev.key))actualizarTodo();});
    poner(".datos-persona h3","Perfil local",perfilVista);
    const zona=perfil().zona; if(zona&&window.CONFIG_MAPA.distritos[zona])window.AllsumaqMapa.zona(zona);
    actualizarTodo();
})();

// V7: navegación inclusiva y textos alternativos de controles.
(function(){
    const nav=document.querySelector('.hotbar'); nav.setAttribute('aria-label','Navegación principal');
    const entrada=document.querySelector('#buscar-consumo'); if(entrada) entrada.setAttribute('aria-label','Alimento o bebida consumida (obligatorio)');
    document.querySelectorAll('.acciones-header button img, button img[alt^="icono"], .registro-opcion img').forEach(img=>{img.alt='';});
    const salto=document.createElement('a'); salto.className='salto-contenido'; salto.href='#contenido-principal'; salto.textContent='Saltar al contenido';
    const main=document.querySelector('main'); main.id='contenido-principal'; main.tabIndex=-1; document.body.prepend(salto);
    salto.addEventListener('click',e=>{e.preventDefault();main.focus();});
})();

// Descarga de recetas en PDF.
(function () {
    "use strict";

    const boton = document.getElementById("ficha-receta-pdf");
    if (!boton) return;

    // PDF de texto local: no requiere conexión ni servicios externos.
    function crearPdf(receta) {
        const ancho = 595.28, alto = 841.89, margen = 48;
        const anchoTexto = ancho - margen * 2;
        const contexto = document.createElement("canvas").getContext("2d");
        const paginas = [[]];
        let y = alto - margen;
        const texto = id => document.getElementById(id).textContent.trim();
        const lista = id => Array.from(document.getElementById(id).children, li => li.textContent.trim());

        // Helvetica con WinAnsi conserva las tildes, la ñ y la puntuación española.
        // Escapar como ASCII mantiene correctos los offsets y longitudes del PDF.
        function literal(valor) {
            const especiales = { "€": 128, "‘": 145, "’": 146, "“": 147, "”": 148, "•": 149, "–": 150, "—": 151, "…": 133 };
            return Array.from(String(valor).normalize("NFC"), caracter => {
                const codigo = especiales[caracter] || caracter.codePointAt(0);
                if (codigo > 255) return "?";
                if (codigo < 32 || codigo > 126 || "\\()".includes(caracter)) {
                    return "\\" + codigo.toString(8).padStart(3, "0");
                }
                return caracter;
            }).join("");
        }

        function escribir(linea, x, posicionY, tamano, negrita, color) {
            paginas[paginas.length - 1].push(
                `BT /${negrita ? "F2" : "F1"} ${tamano} Tf ${color} rg 1 0 0 1 ${x} ${posicionY.toFixed(2)} Tm (${literal(linea)}) Tj ET\n`
            );
        }

        function nuevaPagina() {
            paginas.push([]);
            y = alto - margen;
            escribir("ALLSUMAQ · " + receta.nombre, margen, y, 9, true, "0.28 0.42 0.44");
            y -= 28;
        }

        function lineas(valor, tamano, negrita) {
            contexto.font = `${negrita ? "bold " : ""}${tamano}px Arial`;
            const resultado = [];
            let linea = "";
            // Un pequeño margen compensa diferencias entre Arial y Helvetica.
            for (const palabra of String(valor).trim().split(/\s+/)) {
                const propuesta = linea ? linea + " " + palabra : palabra;
                if (linea && contexto.measureText(propuesta).width > anchoTexto - 8) {
                    resultado.push(linea);
                    linea = "";
                }
                // También permite partir enlaces u otras palabras muy largas.
                for (const caracter of (linea ? " " : "") + palabra) {
                    if (contexto.measureText(linea + caracter).width > anchoTexto - 8) {
                        resultado.push(linea);
                        linea = "";
                    }
                    linea += caracter;
                }
            }
            if (linea) resultado.push(linea);
            return resultado;
        }

        function parrafo(valor, tamano = 11, negrita = false, color = "0.18 0.22 0.23") {
            if (!valor) return;
            const renglones = lineas(valor, tamano, negrita);
            const interlineado = tamano * 1.45;
            const espacio = renglones.length * interlineado + 7;
            // Evita dividir ingredientes y pasos que caben en una página nueva.
            if (y - espacio < margen + 20 && espacio < alto - margen * 2 - 48) nuevaPagina();
            for (const renglon of renglones) {
                if (y < margen + 20) nuevaPagina();
                escribir(renglon, margen, y, tamano, negrita, color);
                y -= interlineado;
            }
            y -= 7;
        }

        function seccion(titulo) {
            if (y < margen + 95) nuevaPagina();
            y -= 7;
            parrafo(titulo, 14, true, "0.28 0.42 0.44");
        }

        parrafo("ALLSUMAQ · RECETA", 10, true, "0.28 0.42 0.44");
        parrafo(receta.nombre, 23, true);
        parrafo(receta.resumen);
        parrafo(`Tiempo: ${texto("ficha-receta-tiempo")} · Porciones: ${texto("ficha-receta-porciones")} · Dificultad: ${texto("ficha-receta-dificultad")}`, 10);
        parrafo(`Costo estimado: ${texto("ficha-receta-costo")}`, 10);

        seccion("Ingredientes");
        lista("ficha-receta-ingredientes").forEach(ingrediente => parrafo("• " + ingrediente));
        seccion("Preparación");
        lista("ficha-receta-pasos").forEach((paso, indice) => parrafo(`${indice + 1}. ${paso}`));
        seccion("Tips de cocinero");
        lista("ficha-receta-consejos").forEach(consejo => parrafo("• " + consejo));
        seccion("Información de la receta");
        parrafo("Aporte nutricional: " + texto("ficha-receta-nutricion"), 10);
        parrafo("Ideal para: " + texto("ficha-receta-ideal"), 10);
        parrafo("Momento recomendado: " + texto("ficha-receta-momento"), 10);
        parrafo(document.querySelector(".ficha-info-panel .ficha-receta-nota").textContent.trim(), 9);
        if (receta.enlace) {
            seccion("Fuente de la receta");
            parrafo(receta.enlace, 9);
        }

        // Objetos y tabla de referencias para un PDF A4 con texto seleccionable.
        const objetos = [
            "<< /Type /Catalog /Pages 2 0 R >>",
            "",
            "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
            "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"
        ];
        const referencias = [];
        paginas.forEach((contenido, indice) => {
            const numeroPagina = objetos.length + 1;
            referencias.push(`${numeroPagina} 0 R`);
            const pie = `BT /F1 9 Tf 0.4 0.4 0.4 rg 1 0 0 1 ${margen} 30 Tm (Allsumaq - ${indice + 1} / ${paginas.length}) Tj ET\n`;
            const flujo = contenido.join("") + pie;
            objetos.push(
                `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${ancho} ${alto}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${numeroPagina + 1} 0 R >>`,
                `<< /Length ${flujo.length} >>\nstream\n${flujo}endstream`
            );
        });
        objetos[1] = `<< /Type /Pages /Kids [${referencias.join(" ")}] /Count ${paginas.length} >>`;
        let documento = "%PDF-1.4\n";
        const offsets = [0];
        objetos.forEach((objeto, indice) => {
            offsets.push(documento.length);
            documento += `${indice + 1} 0 obj\n${objeto}\nendobj\n`;
        });
        const inicioTabla = documento.length;
        documento += `xref\n0 ${offsets.length}\n0000000000 65535 f \n`;
        documento += offsets.slice(1).map(offset => `${String(offset).padStart(10, "0")} 00000 n \n`).join("");
        documento += `trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${inicioTabla}\n%%EOF\n`;
        return new Blob([documento], { type: "application/pdf" });
    }

    boton.addEventListener("click", function () {
        const receta = window.AllsumaqRecetas?.actual();
        if (!receta) return;
        try {
            const archivo = crearPdf(receta);
            const url = URL.createObjectURL(archivo);
            const enlace = document.createElement("a");
            enlace.href = url;
            enlace.download = `allsumaq-${receta.id}.pdf`;
            document.body.appendChild(enlace);
            enlace.click();
            enlace.remove();
            setTimeout(() => URL.revokeObjectURL(url), 60000);
        } catch (error) {
            console.error("No se pudo generar el PDF de la receta.", error);
            alert("No se pudo descargar el PDF. Vuelve a intentarlo.");
        }
    });
})();
