const spotify='https://open.spotify.com/', amazon='https://www.amazon.com/dp/', hub='https://1pupehub.com/', youtube='https://www.youtube.com/@1PUPE1', shop='https://1pupe.myshopify.com';
const A=(title,es,en,url,embed,kind)=>({title,detail:[es,en],url,embed,kind});
const N=(title,es,en)=>A(title,es,en);
const B=(title,format,code,lang,price)=>A(title,
    (format==='paper'?'Tapa blanda':'Kindle')+' · '+(lang==='en'?'Inglés':'Español')+' · '+price,
    (format==='paper'?'Paperback':'Kindle')+' · '+(lang==='en'?'English':'Spanish')+' · '+price,amazon+code);
const alb=(title,id)=>A(title,'Álbum · Spotify','Album · Spotify',spotify+'album/'+id,spotify+'embed/album/'+id,'spotify');
const short=(title,id)=>A(title,'Episodio · 9:16','Episode · 9:16','https://www.youtube.com/shorts/'+id,'https://www.youtube-nocookie.com/embed/'+id,'short');
const soon=(title,es,en)=>({...N(title,es,en),soon:true});
export const catalog=[
['music','Música','Music','♫',[
alb('FUERA DEL GUIÓN','2hd1f8sox4f43wdFCERZle'),alb('DÓNDE ACABE EL PAVIMENTO','4R7w3WAEkVZ2gkDO2I59WH'),
alb('SABOR A BACANORA','4dSd4xgvsWumPogAqN8Dmv'),A('1PUPE','Perfil de artista','Artist profile',spotify+'artist/5NqlqYu2QfITjG4abxkiSF')]],
['video','Videos','Videos','▶',[A('Shattered Veil — La película · Teaser oficial','La película de la novela · Estreno en seis meses o antes · YouTube','The film of the novel · Premiere in six months or sooner · YouTube','https://youtu.be/JWRidWjRf9U','https://www.youtube-nocookie.com/embed/JWRidWjRf9U','video'),
A('SABOR A BACANORA','Video oficial completo · YouTube','Full official video · YouTube','https://www.youtube.com/watch?v=O2fSjMeMEFk','https://www.youtube-nocookie.com/embed/O2fSjMeMEFk','video'),
A('Beso de media noche','Videoclip oficial · YouTube','Official music video · YouTube','https://www.youtube.com/watch?v=UaVtVT-nCcA','https://www.youtube-nocookie.com/embed/UaVtVT-nCcA','video'),
A('1PUPE en YouTube','Videos del canal','Channel videos',youtube+'/videos')]],
['shorts','Shorts','Shorts','▣',[short('¿Quién chingados sabe qué estamos haciendo en este universo?','MsNzXrzG9gc'),short('1PUPE — El libre albedrío','EZmzWyOh-so'),short('Llamé al soporte técnico del universo','TAqQgda8xzs'),A('MULTIVERSO 1PUPE','Todos los Shorts del canal','All channel Shorts',youtube+'/shorts')]],
['books','Libros','Books','◫',[B('Shattered Veil','paper','B0HT8G85DY','en','US$9.99'),B('Shattered Veil','ebook','B0GLF24DTM','en','US$6.99'),
A('Shattered Veil — The Hyperlumen Codex (Audiobook)','Audiolibro · Inglés · 31 secciones · 56 min · Descarga digital (1 ZIP con MP3) · US$9.99 · Lo paga el comprador','Audiobook · English · 31 sections · 56 min · Digital download (1 ZIP with MP3) · US$9.99 · Paid by the buyer',shop+'/products/shattered-veil-the-hyperlumen-codex-audiobook'),
B('Velo Fragmentado','paper','B0HSP4PY6C','es','US$9.99'),B('Velo Fragmentado','ebook','B0GTKCJP78','es','US$7.99'),
A('Audiolibro — Velo Fragmentado','Audiolibro · Español · 31 secciones · 4 h 29 min · Descarga digital (2 ZIP con MP3) · US$9.99 · Lo paga el comprador','Audiobook · Spanish · 31 sections · 4 h 29 min · Digital download (2 ZIP with MP3) · US$9.99 · Paid by the buyer',shop+'/products/audiolibro-velo-fragmentado'),
B('Cómo engañar al diablo','paper','B0HSMV3JKS','es','US$12.99'),B('Cómo engañar al diablo','ebook','B0HSMWWXVL','es','US$3.99'),A('Cómo engañar al diablo — Audiolibro','Audiolibro · Español · US$14.99','Audiobook · Spanish · US$14.99',shop+'/products/audiolibro-como-enganar-al-diablo'),soon('How to Trick the Devil','Tapa blanda · Inglés · En revisión','Paperback · English · In review'),soon('How to Trick the Devil','Kindle · Inglés · En revisión','Kindle · English · In review'),B('Midnight Paws — Tomo 1','ebook','B0HV1XQW3L','es','US$2.99'),B('Midnight Paws — Mission Ankh-9','ebook','B0HVVV4L1R','en','US$2.99'),B('Midnight Paws — La Señal Hundida','ebook','B0HTZQJT25','es','US$2.99'),B('Midnight Paws — The Sunken Signal','ebook','B0HX5WNTS7','en','US$2.99'),B('Midnight Paws — Volume 1','paper','B0HWFWDKRN','en','US$9.99')]],
['apps','Apps','Apps','▦',[A('Freq Haven','Tecnología de bienestar · US$6.39/mes · Abrir la app','Wellness technology · US$6.39/month · Open the app','https://muse.ai/s/freq-haven-hemisync-harmony-xoxj6sxnxycxrssk/NWlgcjbQassAMPELQzPW5Qbq1bFFL6nDrVI8CYGPTKk'),
A('Nutrespejo','Orientación con tu reflejo · US$6.39/mes · Abrir la app','Guidance with your reflection · US$6.39/month · Open the app','https://muse.ai/s/nutrespejo-nxu6sxns7q3kxn/5fLYl1WbrvmoR-0b7I5yrYcVONx7g_qertJNj0Lb0qw')]],
['game','Juego','Game','✦',[A('1PUPE — El Juego','Juego en español · desde US$2','Spanish-language game · from US$2','https://1pupe.itch.io/1pupe-el-juego'),A('LABERINTO — 1PUPE','Juego 3D · US$3 en oferta hasta el 5 de enero (antes US$4)','3D game · US$3 on sale until January 5 (was US$4)','https://1pupe.itch.io/laberinto')]],
['coin','Meme Coin','Meme Coin','◇',[A('$PHATXRP','Su historia y su roadmap','Its story and roadmap','phatxrp.html'),
A('1PUPE · X','Canal de comunidad de 1PUPE','1PUPE community channel','https://x.com/1PUPE1'),
A('1PUPE · Telegram','Canal de comunidad de 1PUPE','1PUPE community channel','https://t.me/PUPE1PUPE'),A('BOOTMURR','Cripto en Solana · Ya está vivo en pump.fun','Solana crypto · Live now on pump.fun','https://1pupehub.com/bootmurr.html')]],
['nft','NFT','NFT','◈',[A('SkullPupe','La leyenda de la colección','The legend of the collection','skullpupe.html')]],
['shop','Tienda','Shop','▱',[A('Cómo engañar al diablo — Audiolibro','Audiolibro · Español · US$14.99','Audiobook · Spanish · US$14.99',shop+'/products/audiolibro-como-enganar-al-diablo'),
A('Shattered Veil — The Hyperlumen Codex (Audiobook)','Audiolibro · Inglés · 31 secciones · 56 min · Descarga digital (1 ZIP con MP3) · US$9.99 · Lo paga el comprador','Audiobook · English · 31 sections · 56 min · Digital download (1 ZIP with MP3) · US$9.99 · Paid by the buyer',shop+'/products/shattered-veil-the-hyperlumen-codex-audiobook'),
A('Audiolibro — Velo Fragmentado','Audiolibro · Español · 31 secciones · 4 h 29 min · Descarga digital (2 ZIP con MP3) · US$9.99 · Lo paga el comprador','Audiobook · Spanish · 31 sections · 4 h 29 min · Digital download (2 ZIP with MP3) · US$9.99 · Paid by the buyer',shop+'/products/audiolibro-velo-fragmentado'),
A('Reality Reset','Cuaderno práctico digital · US$13','Practical digital workbook · US$13',shop+'/products/reality-reset-protocol-001-cuaderno-practico-digital-1pupe'),
A('Camiseta YO SOY EL JUEGO V2','Camiseta · Shopify','T-shirt · Shopify',shop+'/products/camiseta-yo-soy-el-juego-v2-1pupe'),
A('FUERA DEL GUIÓN · Bundle digital','El álbum en digital · US$8','The album as a digital bundle · US$8',shop+'/products/fuera-del-guion-bundle-digital-1pupe'),
A('Rompecabezas 1PUPE — Corazón Colgando','Rompecabezas de mi pintura · Nivel sencillo · US$34.99','Puzzle from my painting · Easy level · US$34.99',shop+'/products/rompecabezas-1pupe-corazon-colgando-nivel-sencillo'),
A('Rompecabezas 1PUPE — Ventanas Negras','Rompecabezas de mi pintura · Nivel sencillo · US$34.99','Puzzle from my painting · Easy level · US$34.99',shop+'/products/rompecabezas-1pupe-ventanas-negras-nivel-sencillo'),
A('Rompecabezas 1PUPE — Árbol de Formas','Rompecabezas de mi pintura · Nivel sencillo · US$34.99','Puzzle from my painting · Easy level · US$34.99',shop+'/products/rompecabezas-1pupe-arbol-formas-nivel-sencillo'),
A('Rompecabezas 1PUPE — Dos Perfiles Pastel','Rompecabezas de mi pintura · Nivel sencillo · US$34.99','Puzzle from my painting · Easy level · US$34.99',shop+'/products/rompecabezas-1pupe-dos-perfiles-pastel-nivel-sencillo'),
A('Rompecabezas 1PUPE — Calavera en el Desierto','Rompecabezas de mi pintura · Nivel sencillo · US$34.99','Puzzle from my painting · Easy level · US$34.99',shop+'/products/rompecabezas-1pupe-calavera-desierto-nivel-sencillo'),
A('Rompecabezas 1PUPE — Composición Egipcia','Rompecabezas de mi pintura · Nivel complicado · US$34.99','Puzzle from my painting · Hard level · US$34.99',shop+'/products/rompecabezas-1pupe-composicion-egipcia-nivel-complicado'),
A('Rompecabezas 1PUPE — La Llave Dorada','Rompecabezas de mi pintura · Nivel complicado · US$34.99','Puzzle from my painting · Hard level · US$34.99',shop+'/products/rompecabezas-1pupe-llave-dorada-nivel-complicado'),
A('Rompecabezas 1PUPE — Cara Ojos de Pez','Rompecabezas de mi pintura · Nivel complicado · US$34.99','Puzzle from my painting · Hard level · US$34.99',shop+'/products/rompecabezas-1pupe-cara-ojos-de-pez-nivel-complicado'),
A('Rompecabezas 1PUPE — Cara con Flor','Rompecabezas de mi pintura · Nivel complicado · US$34.99','Puzzle from my painting · Hard level · US$34.99',shop+'/products/rompecabezas-1pupe-cara-con-flor-nivel-complicado'),
A('Rompecabezas 1PUPE — Abstracto Rosa','Rompecabezas de mi pintura · Nivel complicado · US$34.99','Puzzle from my painting · Hard level · US$34.99',shop+'/products/rompecabezas-1pupe-abstracto-rosa-nivel-complicado'),
A('Tienda 1PUPE','Catálogo completo','Full catalog',shop)]],
['art','Arte','Art','✧',[A('Galería de Arte de Pupe','57 obras · Colección privada · Solo exhibición','57 works · Private collection · Exhibition only','arte.html'),N('Colección privada','Estas obras no están a la venta. Se escuchan ofertas serias a partir de US$10,000 por obra.','These works are not for sale. Serious offers from US$10,000 per work will be considered.')]],
['innovation','Innovación','Innovation','◉',[A('MachinaScout','Conexión independiente de robótica comercial','Independent commercial robotics connection service','https://machinascout.com')]],
['world','Universo','Universe','∞',[N('Pupe · 1PUPE','Ernesto Gómez Coronado, quien firma como Pupe, es artista, escritor y músico. 1PUPE reúne su obra en música, libros, juegos y arte.','Ernesto Gómez Coronado, who signs as Pupe, is an artist, writer and musician. 1PUPE brings his music, books, games and art together.'),
A('Comunidad 1PUPE','Canal de YouTube','YouTube channel',youtube),soon('How to Trick the Devil','Edición en inglés','English edition'),A('Midnight Paws — Volume 1','Tapa blanda · Inglés · US$9.99 · Ya disponible','Paperback · English · US$9.99 · Available now',amazon+'B0HWFWDKRN'),A('BOOTMURR','Ya está vivo en pump.fun','Live now on pump.fun','https://1pupehub.com/bootmurr.html')]]
];
export const socials=[
['Instagram','IG','https://www.instagram.com/pupegomez/'],
['Facebook','FB','https://www.facebook.com/profile.php?id=383199925469635'],
['TikTok','TT','https://www.tiktok.com/@1pupegomez'],['X','X','https://x.com/1PUPE1'],
['YouTube','YT',youtube],['Spotify','SP',spotify+'artist/5NqlqYu2QfITjG4abxkiSF'],
['Telegram','TG','https://t.me/PUPE1PUPE'],['Threads','TH','https://www.threads.com/@pupegomez'],
['Reddit','RD','https://www.reddit.com/user/1PUPE/']
];
