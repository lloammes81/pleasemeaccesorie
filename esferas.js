// Esferas de las categorías del catálogo (las usan index.html y admin.html).
// - getCategoryIllustration(clave): dibujo dorado de cada tipo de pieza.
// - categoriasConConfig(base, cfg): aplica la configuración del admin
//   (config/catalogo_categorias en Firestore): categorías nuevas, nombres,
//   orden y ocultas.
// - ilustracionEsfera(cat): foto subida por el admin o el dibujo elegido.

function getCategoryIllustration(key) {
  const G = `<defs>
    <linearGradient id='gld_${key}' x1='0%' y1='0%' x2='100%' y2='100%'>
      <stop offset='0%' stop-color='#7a5a10'/>
      <stop offset='38%' stop-color='#C9973A'/>
      <stop offset='62%' stop-color='#FFF0B3'/>
      <stop offset='100%' stop-color='#C9973A'/>
    </linearGradient>
    <linearGradient id='gem_${key}' x1='0%' y1='0%' x2='100%' y2='100%'>
      <stop offset='0%' stop-color='#b8d8f5'/>
      <stop offset='100%' stop-color='#d4eeff'/>
    </linearGradient>
  </defs>`;
  const S = `url(#gld_${key})`;
  const GEM = `url(#gem_${key})`;

  const svgs = {
    anillos: `<svg viewBox='0 0 180 200' fill='none' xmlns='http://www.w3.org/2000/svg'>${G}
      <ellipse cx='90' cy='148' rx='46' ry='17' stroke='${S}' stroke-width='9' stroke-linecap='round'/>
      <line x1='44' y1='148' x2='44' y2='116' stroke='${S}' stroke-width='9' stroke-linecap='round'/>
      <line x1='136' y1='148' x2='136' y2='116' stroke='${S}' stroke-width='9' stroke-linecap='round'/>
      <path d='M44,116 Q44,88 90,78 Q136,88 136,116' stroke='${S}' stroke-width='9' fill='none' stroke-linecap='round'/>
      <line x1='80' y1='79' x2='75' y2='58' stroke='${S}' stroke-width='3.5' stroke-linecap='round'/>
      <line x1='100' y1='79' x2='105' y2='58' stroke='${S}' stroke-width='3.5' stroke-linecap='round'/>
      <line x1='73' y1='58' x2='107' y2='58' stroke='${S}' stroke-width='2' stroke-linecap='round'/>
      <polygon points='90,38 109,58 90,70 71,58' fill='${GEM}' opacity='0.9'/>
      <polygon points='71,58 90,70 109,58' fill='white' opacity='0.28'/>
      <polygon points='90,38 83,55 90,70 97,55' fill='white' opacity='0.14'/>
      <polygon points='90,38 109,58 90,70 71,58' fill='none' stroke='${S}' stroke-width='1.5'/>
      <line x1='90' y1='38' x2='90' y2='70' stroke='white' stroke-width='0.7' opacity='0.3'/>
      <line x1='71' y1='58' x2='109' y2='58' stroke='white' stroke-width='0.7' opacity='0.3'/>
    </svg>`,

    aretes: `<svg viewBox='0 0 180 200' fill='none' xmlns='http://www.w3.org/2000/svg'>${G}
      <path d='M58,30 Q48,30 44,40 Q40,50 50,56 Q58,60 58,56' stroke='${S}' stroke-width='4' stroke-linecap='round' fill='none'/>
      <line x1='58' y1='30' x2='64' y2='30' stroke='${S}' stroke-width='4' stroke-linecap='round'/>
      <line x1='58' y1='56' x2='58' y2='78' stroke='${S}' stroke-width='3.5' stroke-linecap='round'/>
      <polygon points='48,78 68,78 76,105 66,118 58,125 50,118 40,105' fill='${S}' opacity='0.82'/>
      <polygon points='48,78 68,78 76,105 66,118 58,125 50,118 40,105' fill='none' stroke='#FFF0B3' stroke-width='1.2'/>
      <circle cx='58' cy='103' r='7' fill='${GEM}' opacity='0.85' stroke='${S}' stroke-width='1.5'/>
      <line x1='58' y1='125' x2='58' y2='142' stroke='${S}' stroke-width='2.5' stroke-linecap='round'/>
      <circle cx='58' cy='149' r='7' fill='${S}' opacity='0.8'/>
      <path d='M118,30 Q128,30 132,40 Q136,50 126,56 Q118,60 118,56' stroke='${S}' stroke-width='4' stroke-linecap='round' fill='none'/>
      <line x1='118' y1='30' x2='112' y2='30' stroke='${S}' stroke-width='4' stroke-linecap='round'/>
      <line x1='118' y1='56' x2='118' y2='78' stroke='${S}' stroke-width='3.5' stroke-linecap='round'/>
      <polygon points='108,78 128,78 136,105 126,118 118,125 110,118 100,105' fill='${S}' opacity='0.82'/>
      <polygon points='108,78 128,78 136,105 126,118 118,125 110,118 100,105' fill='none' stroke='#FFF0B3' stroke-width='1.2'/>
      <circle cx='118' cy='103' r='7' fill='${GEM}' opacity='0.85' stroke='${S}' stroke-width='1.5'/>
      <line x1='118' y1='125' x2='118' y2='142' stroke='${S}' stroke-width='2.5' stroke-linecap='round'/>
      <circle cx='118' cy='149' r='7' fill='${S}' opacity='0.8'/>
    </svg>`,

    dijes: `<svg viewBox='0 0 180 200' fill='none' xmlns='http://www.w3.org/2000/svg'>${G}
      <!-- Bail ring (aro superior del dije) -->
      <circle cx='90' cy='26' r='11' stroke='${S}' stroke-width='4' fill='none'/>
      <circle cx='90' cy='26' r='5' fill='${S}' opacity='0.4'/>
      <!-- Conector cadena -->
      <line x1='90' y1='37' x2='90' y2='56' stroke='${S}' stroke-width='3.5' stroke-linecap='round'/>
      <ellipse cx='90' cy='52' rx='6' ry='4' stroke='${S}' stroke-width='2.5' fill='none'/>
      <!-- Cuerpo del corazón -->
      <path d='M90,78 C90,70 78,63 68,70 C58,77 58,90 72,105 L90,128 L108,105 C122,90 122,77 112,70 C102,63 90,70 90,78 Z'
            fill='${S}' opacity='0.9'/>
      <!-- Borde brillante corazón -->
      <path d='M90,78 C90,70 78,63 68,70 C58,77 58,90 72,105 L90,128 L108,105 C122,90 122,77 112,70 C102,63 90,70 90,78 Z'
            fill='none' stroke='#FFF0B3' stroke-width='1.8' opacity='0.6'/>
      <!-- Piedra gema central -->
      <circle cx='90' cy='96' r='13' fill='${GEM}' opacity='0.85'/>
      <circle cx='90' cy='96' r='13' stroke='white' stroke-width='1.2' opacity='0.3'/>
      <!-- Destellos de la gema -->
      <circle cx='85' cy='91' r='4' fill='white' opacity='0.22'/>
      <circle cx='85' cy='91' r='2' fill='white' opacity='0.35'/>
      <!-- Brillo esquina superior corazón -->
      <path d='M72,76 Q78,70 85,73' stroke='white' stroke-width='1.8' stroke-linecap='round' opacity='0.45' fill='none'/>
      <!-- Pequeñas gemas decorativas -->
      <circle cx='68' cy='100' r='4' fill='${GEM}' opacity='0.6' stroke='${S}' stroke-width='1'/>
      <circle cx='112' cy='100' r='4' fill='${GEM}' opacity='0.6' stroke='${S}' stroke-width='1'/>
      <circle cx='90' cy='125' r='3.5' fill='${GEM}' opacity='0.5' stroke='${S}' stroke-width='1'/>
    </svg>`,

    pulseras: `<svg viewBox='0 0 180 200' fill='none' xmlns='http://www.w3.org/2000/svg'>${G}
      <ellipse cx='90' cy='105' rx='62' ry='38' stroke='${S}' stroke-width='10' stroke-linecap='round' stroke-dasharray='1 0'/>
      <ellipse cx='90' cy='105' rx='62' ry='38' fill='none' stroke='white' stroke-width='1.5' opacity='0.12'/>
      <circle cx='152' cy='105' r='8' fill='${S}'/>
      <circle cx='152' cy='105' r='4' fill='white' opacity='0.3'/>
      <circle cx='90' cy='67' r='7' fill='${GEM}' stroke='${S}' stroke-width='2' opacity='0.9'/>
      <circle cx='131' cy='74' r='5.5' fill='${S}' opacity='0.75' stroke='#FFF0B3' stroke-width='1'/>
      <circle cx='49' cy='74' r='5.5' fill='${S}' opacity='0.75' stroke='#FFF0B3' stroke-width='1'/>
      <circle cx='31' cy='97' r='4.5' fill='${S}' opacity='0.6'/>
      <circle cx='149' cy='97' r='4.5' fill='${S}' opacity='0.6'/>
    </svg>`,

    collares: `<svg viewBox='0 0 180 200' fill='none' xmlns='http://www.w3.org/2000/svg'>${G}
      <path d='M22,44 Q22,148 90,158 Q158,148 158,44' stroke='${S}' stroke-width='3.5' fill='none' stroke-linecap='round'/>
      <circle cx='22' cy='44' r='6' fill='${S}'/>
      <circle cx='158' cy='44' r='6' fill='${S}'/>
      <circle cx='90' cy='158' r='5' fill='${S}'/>
      <line x1='90' y1='158' x2='90' y2='172' stroke='${S}' stroke-width='3' stroke-linecap='round'/>
      <polygon points='90,172 102,184 90,192 78,184' fill='${GEM}' opacity='0.9'/>
      <polygon points='78,184 90,192 102,184' fill='white' opacity='0.25'/>
      <polygon points='90,172 102,184 90,192 78,184' fill='none' stroke='${S}' stroke-width='1.5'/>
      <circle cx='55' cy='130' r='4' fill='${S}' opacity='0.55'/>
      <circle cx='125' cy='130' r='4' fill='${S}' opacity='0.55'/>
      <circle cx='72' cy='150' r='3' fill='${S}' opacity='0.4'/>
      <circle cx='108' cy='150' r='3' fill='${S}' opacity='0.4'/>
    </svg>`,

    cadenas: `<svg viewBox='0 0 180 200' fill='none' xmlns='http://www.w3.org/2000/svg'>${G}
      <ellipse cx='90' cy='34' rx='20' ry='9' stroke='${S}' stroke-width='4.5' fill='none'/>
      <ellipse cx='90' cy='58' rx='9' ry='20' stroke='${S}' stroke-width='4.5' fill='none'/>
      <ellipse cx='90' cy='82' rx='20' ry='9' stroke='${S}' stroke-width='4.5' fill='none'/>
      <ellipse cx='90' cy='106' rx='9' ry='20' stroke='${S}' stroke-width='4.5' fill='none'/>
      <ellipse cx='90' cy='130' rx='20' ry='9' stroke='${S}' stroke-width='4.5' fill='none'/>
      <ellipse cx='90' cy='154' rx='9' ry='20' stroke='${S}' stroke-width='4.5' fill='none'/>
      <ellipse cx='90' cy='34' rx='20' ry='9' fill='none' stroke='white' stroke-width='0.8' opacity='0.15'/>
      <ellipse cx='90' cy='82' rx='20' ry='9' fill='none' stroke='white' stroke-width='0.8' opacity='0.15'/>
      <ellipse cx='90' cy='130' rx='20' ry='9' fill='none' stroke='white' stroke-width='0.8' opacity='0.15'/>
    </svg>`,

    conjuntos: `<svg viewBox='0 0 180 200' fill='none' xmlns='http://www.w3.org/2000/svg'>${G}
      <ellipse cx='52' cy='148' rx='30' ry='11' stroke='${S}' stroke-width='6' stroke-linecap='round'/>
      <line x1='22' y1='148' x2='22' y2='126' stroke='${S}' stroke-width='6' stroke-linecap='round'/>
      <line x1='82' y1='148' x2='82' y2='126' stroke='${S}' stroke-width='6' stroke-linecap='round'/>
      <path d='M22,126 Q22,108 52,102 Q82,108 82,126' stroke='${S}' stroke-width='6' fill='none' stroke-linecap='round'/>
      <polygon points='52,88 62,102 52,109 42,102' fill='${GEM}' opacity='0.88' stroke='${S}' stroke-width='1.5'/>
      <path d='M128,34 Q118,34 114,44 Q110,54 120,60 Q128,64 128,60' stroke='${S}' stroke-width='3.5' stroke-linecap='round' fill='none'/>
      <line x1='128' y1='34' x2='134' y2='34' stroke='${S}' stroke-width='3.5' stroke-linecap='round'/>
      <line x1='128' y1='60' x2='128' y2='80' stroke='${S}' stroke-width='3' stroke-linecap='round'/>
      <polygon points='118,80 138,80 146,104 136,115 128,121 120,115 110,104' fill='${S}' opacity='0.8'/>
      <circle cx='128' cy='100' r='6.5' fill='${GEM}' opacity='0.85' stroke='${S}' stroke-width='1.5'/>
      <line x1='128' y1='121' x2='128' y2='136' stroke='${S}' stroke-width='2.5' stroke-linecap='round'/>
      <circle cx='128' cy='142' r='6' fill='${S}' opacity='0.78'/>
    </svg>`,

    tobilleras: `<svg viewBox='0 0 180 200' fill='none' xmlns='http://www.w3.org/2000/svg'>${G}
      <ellipse cx='90' cy='100' rx='68' ry='32' stroke='${S}' stroke-width='4' stroke-linecap='round'/>
      <ellipse cx='90' cy='100' rx='68' ry='32' fill='none' stroke='white' stroke-width='1' opacity='0.1'/>
      <circle cx='158' cy='100' r='6' fill='${S}'/>
      <circle cx='158' cy='100' r='3' fill='white' opacity='0.3'/>
      <line x1='90' y1='132' x2='90' y2='148' stroke='${S}' stroke-width='2.5' stroke-linecap='round'/>
      <path d='M80,148 Q90,162 100,148 Q90,144 80,148' fill='${S}' opacity='0.85'/>
      <circle cx='90' cy='153' r='3.5' fill='white' opacity='0.25'/>
      <circle cx='44' cy='73' r='4' fill='${S}' opacity='0.7' stroke='#FFF0B3' stroke-width='1'/>
      <circle cx='90' cy='68' r='5' fill='${GEM}' opacity='0.8' stroke='${S}' stroke-width='1.5'/>
      <circle cx='136' cy='73' r='4' fill='${S}' opacity='0.7' stroke='#FFF0B3' stroke-width='1'/>
      <circle cx='28' cy='93' r='3' fill='${S}' opacity='0.5'/>
      <circle cx='152' cy='93' r='3' fill='${S}' opacity='0.5'/>
    </svg>`,

    sets: `<svg viewBox='0 0 180 200' fill='none' xmlns='http://www.w3.org/2000/svg'>${G}
      <ellipse cx='48' cy='72' rx='24' ry='9' stroke='${S}' stroke-width='5.5'/>
      <line x1='24' y1='72' x2='24' y2='58' stroke='${S}' stroke-width='5.5' stroke-linecap='round'/>
      <line x1='72' y1='72' x2='72' y2='58' stroke='${S}' stroke-width='5.5' stroke-linecap='round'/>
      <path d='M24,58 Q24,44 48,40 Q72,44 72,58' stroke='${S}' stroke-width='5.5' fill='none' stroke-linecap='round'/>
      <polygon points='48,30 58,40 48,46 38,40' fill='${GEM}' opacity='0.9' stroke='${S}' stroke-width='1.5'/>
      <path d='M138,32 Q130,32 127,40 Q124,48 132,53 Q138,56 138,53' stroke='${S}' stroke-width='3.5' stroke-linecap='round' fill='none'/>
      <line x1='138' y1='32' x2='143' y2='32' stroke='${S}' stroke-width='3.5' stroke-linecap='round'/>
      <line x1='138' y1='53' x2='138' y2='70' stroke='${S}' stroke-width='3' stroke-linecap='round'/>
      <polygon points='128,70 148,70 155,92 146,103 138,109 130,103 121,92' fill='${S}' opacity='0.82'/>
      <circle cx='138' cy='90' r='6' fill='${GEM}' opacity='0.85' stroke='${S}' stroke-width='1.5'/>
      <ellipse cx='90' cy='152' rx='60' ry='22' stroke='${S}' stroke-width='7'/>
      <circle cx='150' cy='152' r='7' fill='${S}'/>
      <circle cx='150' cy='152' r='3.5' fill='white' opacity='0.28'/>
      <circle cx='90' cy='130' r='5' fill='${GEM}' stroke='${S}' stroke-width='1.5' opacity='0.9'/>
      <circle cx='50' cy='134' r='4' fill='${S}' opacity='0.7' stroke='#FFF0B3' stroke-width='1'/>
      <circle cx='130' cy='134' r='4' fill='${S}' opacity='0.7' stroke='#FFF0B3' stroke-width='1'/>
    </svg>`,

    temporada: `<svg viewBox='0 0 180 200' fill='none' xmlns='http://www.w3.org/2000/svg'>${G}
      <ellipse cx='90' cy='65' rx='13' ry='30' fill='${S}' opacity='0.75'/>
      <ellipse cx='90' cy='135' rx='13' ry='30' fill='${S}' opacity='0.75'/>
      <ellipse cx='60' cy='100' rx='30' ry='13' fill='${S}' opacity='0.75'/>
      <ellipse cx='120' cy='100' rx='30' ry='13' fill='${S}' opacity='0.75'/>
      <ellipse cx='70' cy='70' rx='12' ry='28' transform='rotate(45 70 70)' fill='${S}' opacity='0.60'/>
      <ellipse cx='110' cy='70' rx='12' ry='28' transform='rotate(-45 110 70)' fill='${S}' opacity='0.60'/>
      <ellipse cx='70' cy='130' rx='12' ry='28' transform='rotate(-45 70 130)' fill='${S}' opacity='0.60'/>
      <ellipse cx='110' cy='130' rx='12' ry='28' transform='rotate(45 110 130)' fill='${S}' opacity='0.60'/>
      <ellipse cx='90' cy='65' rx='13' ry='30' fill='none' stroke='#FFF0B3' stroke-width='0.8' opacity='0.4'/>
      <ellipse cx='90' cy='135' rx='13' ry='30' fill='none' stroke='#FFF0B3' stroke-width='0.8' opacity='0.4'/>
      <circle cx='90' cy='100' r='26' fill='${S}' opacity='0.95'/>
      <circle cx='90' cy='100' r='19' fill='${GEM}' opacity='0.90'/>
      <circle cx='90' cy='100' r='10' fill='white' opacity='0.20'/>
      <circle cx='90' cy='100' r='26' fill='none' stroke='#FFF0B3' stroke-width='1.5'/>
    </svg>`,

    lentes: `<svg viewBox='0 0 180 200' fill='none' xmlns='http://www.w3.org/2000/svg'>${G}
      <path d='M22,92 L12,74' stroke='${S}' stroke-width='4.5' stroke-linecap='round'/>
      <path d='M158,92 L168,74' stroke='${S}' stroke-width='4.5' stroke-linecap='round'/>
      <path d='M22,92 Q22,84 30,84 L72,84 Q80,84 80,92 L78,112 Q74,132 51,132 Q28,132 24,112 Z' fill='${GEM}' opacity='0.85'/>
      <path d='M100,92 Q100,84 108,84 L150,84 Q158,84 158,92 L156,112 Q152,132 129,132 Q106,132 102,112 Z' fill='${GEM}' opacity='0.85'/>
      <path d='M22,92 Q22,84 30,84 L72,84 Q80,84 80,92 L78,112 Q74,132 51,132 Q28,132 24,112 Z' stroke='${S}' stroke-width='5' stroke-linejoin='round'/>
      <path d='M100,92 Q100,84 108,84 L150,84 Q158,84 158,92 L156,112 Q152,132 129,132 Q106,132 102,112 Z' stroke='${S}' stroke-width='5' stroke-linejoin='round'/>
      <path d='M80,94 Q90,84 100,94' stroke='${S}' stroke-width='4.5' stroke-linecap='round'/>
      <path d='M34,96 L50,96 M34,104 L44,104' stroke='white' stroke-width='3' stroke-linecap='round' opacity='0.45'/>
      <path d='M112,96 L128,96 M112,104 L122,104' stroke='white' stroke-width='3' stroke-linecap='round' opacity='0.45'/>
      <circle cx='22' cy='92' r='3.5' fill='${S}'/>
      <circle cx='158' cy='92' r='3.5' fill='${S}'/>
    </svg>`,

    correa: `<svg viewBox='0 0 180 200' fill='none' xmlns='http://www.w3.org/2000/svg'>${G}
      <path d='M14,122 Q90,84 166,122' stroke='${S}' stroke-width='16' stroke-linecap='round'/>
      <path d='M14,122 Q90,84 166,122' stroke='white' stroke-width='2' opacity='0.18'/>
      <rect x='68' y='82' width='44' height='38' rx='7' stroke='${S}' stroke-width='6' fill='rgba(0,0,0,0.25)'/>
      <line x1='90' y1='86' x2='90' y2='116' stroke='${S}' stroke-width='4.5' stroke-linecap='round'/>
      <circle cx='132' cy='106' r='3.5' fill='white' opacity='0.45'/>
      <circle cx='146' cy='112' r='3.5' fill='white' opacity='0.45'/>
      <circle cx='118' cy='101' r='3.5' fill='white' opacity='0.45'/>
    </svg>`,

    reloj: `<svg viewBox='0 0 180 200' fill='none' xmlns='http://www.w3.org/2000/svg'>${G}
      <path d='M70,40 L110,40 L104,70 L76,70 Z' fill='${S}' opacity='0.85'/>
      <path d='M76,130 L104,130 L110,162 L70,162 Z' fill='${S}' opacity='0.85'/>
      <circle cx='90' cy='100' r='36' stroke='${S}' stroke-width='8'/>
      <circle cx='90' cy='100' r='28' fill='${GEM}' opacity='0.85'/>
      <line x1='90' y1='100' x2='90' y2='80' stroke='${S}' stroke-width='4' stroke-linecap='round'/>
      <line x1='90' y1='100' x2='104' y2='108' stroke='${S}' stroke-width='3.5' stroke-linecap='round'/>
      <rect x='126' y='94' width='8' height='12' rx='2' fill='${S}'/>
    </svg>`,

    bolso: `<svg viewBox='0 0 180 200' fill='none' xmlns='http://www.w3.org/2000/svg'>${G}
      <path d='M62,86 Q62,46 90,46 Q118,46 118,86' stroke='${S}' stroke-width='7' stroke-linecap='round'/>
      <path d='M40,86 L140,86 L150,156 Q150,164 142,164 L38,164 Q30,164 30,156 Z' fill='rgba(201,151,58,0.15)' stroke='${S}' stroke-width='6' stroke-linejoin='round'/>
      <rect x='78' y='104' width='24' height='16' rx='4' fill='${S}'/>
      <path d='M44,98 L62,98' stroke='white' stroke-width='3' stroke-linecap='round' opacity='0.35'/>
    </svg>`,

    corazon: `<svg viewBox='0 0 180 200' fill='none' xmlns='http://www.w3.org/2000/svg'>${G}
      <path d='M90,160 L40,108 Q20,86 34,64 Q50,42 74,52 Q84,57 90,68 Q96,57 106,52 Q130,42 146,64 Q160,86 140,108 Z' fill='${GEM}' opacity='0.55' stroke='${S}' stroke-width='7' stroke-linejoin='round'/>
      <path d='M50,76 Q56,62 70,62' stroke='white' stroke-width='4' stroke-linecap='round' opacity='0.5'/>
    </svg>`,

    estrella: `<svg viewBox='0 0 180 200' fill='none' xmlns='http://www.w3.org/2000/svg'>${G}
      <polygon points='90,36 107,80 154,82 117,111 130,158 90,131 50,158 63,111 26,82 73,80' fill='${S}' opacity='0.85' stroke='#FFF0B3' stroke-width='1.5' stroke-linejoin='round'/>
      <polygon points='90,62 99,86 124,87 104,102 111,127 90,113 69,127 76,102 56,87 81,86' fill='white' opacity='0.18'/>
    </svg>`,
  };

  // Fallback genérico: diamante + brillo
  const fallback = `<svg viewBox='0 0 180 200' fill='none' xmlns='http://www.w3.org/2000/svg'>${G}
    <polygon points='90,50 130,90 90,150 50,90' fill='${S}' opacity='0.82'/>
    <polygon points='50,90 90,150 130,90' fill='white' opacity='0.2'/>
    <polygon points='90,50 72,90 90,150 108,90' fill='white' opacity='0.12'/>
    <polygon points='90,50 130,90 90,150 50,90' fill='none' stroke='#FFF0B3' stroke-width='1.5'/>
    <line x1='50' y1='90' x2='130' y2='90' stroke='white' stroke-width='0.7' opacity='0.3'/>
    <line x1='90' y1='50' x2='90' y2='150' stroke='white' stroke-width='0.7' opacity='0.3'/>
  </svg>`;

  return svgs[key] || fallback;
}

// Con ?cat_prueba en la dirección se usa un documento de prueba (no lo ven las clientas)
var DOC_CATEGORIAS = /[?&]cat_prueba\b/.test(location.search) ? 'catalogo_categorias_prueba' : 'catalogo_categorias';

// Dibujos que la administradora puede elegir para una categoría
var ICONOS_ESFERA = [
  { id: 'anillos', nombre: 'Anillo' }, { id: 'aretes', nombre: 'Aretes' }, { id: 'dijes', nombre: 'Dije' },
  { id: 'collares', nombre: 'Collar' }, { id: 'cadenas', nombre: 'Cadena' }, { id: 'pulseras', nombre: 'Pulsera' },
  { id: 'tobilleras', nombre: 'Tobillera' }, { id: 'sets', nombre: 'Set' }, { id: 'conjuntos', nombre: 'Conjunto' },
  { id: 'lentes', nombre: 'Lentes' }, { id: 'correa', nombre: 'Correa' }, { id: 'reloj', nombre: 'Reloj' },
  { id: 'bolso', nombre: 'Bolso' }, { id: 'corazon', nombre: 'Corazón' }, { id: 'estrella', nombre: 'Estrella' },
  { id: 'temporada', nombre: 'Temporada' }, { id: 'diamante', nombre: 'Diamante' },
];

// cfg = { orden: [claves], ocultas: [claves], nombres: { clave: { es, en } },
//         extras: { clave: { label, labelEn, icono, imagen } } }
function categoriasConConfig(base, cfg, incluirOcultas) {
  cfg = cfg || {};
  const nombres = cfg.nombres || {}, extras = cfg.extras || {};
  const ocultas = new Set(cfg.ocultas || []);
  let lista = base.map(c => {
    const n = nombres[c.key];
    return Object.assign({}, c, n && n.es ? { label: n.es, labelEn: n.en || '', renombrada: true } : {},
      cfg.iconos && cfg.iconos[c.key] ? cfg.iconos[c.key] : {});
  });
  Object.keys(extras).forEach(k => {
    const e = extras[k] || {};
    if (!e.label) return;
    lista.push({ key: k, label: e.label, labelEn: e.labelEn || '', icono: e.icono || 'diamante', imagen: e.imagen || '', extra: true });
  });
  lista.forEach(c => { c.oculta = ocultas.has(c.key); });
  if (!incluirOcultas) lista = lista.filter(c => !c.oculta);
  const orden = cfg.orden || [];
  const pos = k => { const i = orden.indexOf(k); return i < 0 ? 1e6 : i; };
  return lista.map((c, i) => [c, i]).sort((a, b) => (pos(a[0].key) - pos(b[0].key)) || (a[1] - b[1])).map(x => x[0]);
}

function ilustracionEsfera(cat) {
  if (cat.imagen) {
    const src = String(cat.imagen).replace(/"/g, '&quot;');
    return '<img class="esfera-foto" src="' + src + '" alt="" loading="lazy" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block">';
  }
  return getCategoryIllustration(cat.icono || cat.key);
}
