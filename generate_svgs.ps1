# PowerShell script to generate high-end SVG assets for Bolivia Fitness Oficial (Clean Transparent Backgrounds & No duplicate text)

$svgDir = "c:\Users\usuario\Desktop\Sitio web version 2\assets\images"

# 1. WHEY PROTEIN 5 LBS
$whey = @'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <radialGradient id="bgGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#E61919" stop-opacity="0.25"/>
      <stop offset="100%" stop-color="#0E0E10" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="tubGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#18181A" />
      <stop offset="30%" stop-color="#2D2D34" />
      <stop offset="50%" stop-color="#404048" />
      <stop offset="70%" stop-color="#222226" />
      <stop offset="100%" stop-color="#0F0F12" />
    </linearGradient>
    <linearGradient id="lidGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#880A0A" />
      <stop offset="40%" stop-color="#FF2424" />
      <stop offset="60%" stop-color="#C00C0C" />
      <stop offset="100%" stop-color="#550000" />
    </linearGradient>
    <linearGradient id="labelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#141416" />
      <stop offset="100%" stop-color="#050506" />
    </linearGradient>
  </defs>

  <circle cx="250" cy="270" r="190" fill="url(#bgGlow)" />
  <ellipse cx="250" cy="445" rx="140" ry="22" fill="#000000" opacity="0.6" filter="blur(8px)" />

  <!-- Tub Body -->
  <path d="M 140 160 Q 130 250 145 420 Q 250 440 355 420 Q 370 250 360 160 Z" fill="url(#tubGrad)" stroke="#383842" stroke-width="2" />
  
  <!-- Lid -->
  <rect x="160" y="105" width="180" height="30" rx="6" fill="url(#lidGrad)" stroke="#FF6B6B" stroke-width="1.5" />
  <rect x="175" y="85" width="150" height="25" rx="5" fill="#B30E0E" />
  <line x1="170" y1="120" x2="330" y2="120" stroke="#FF4D4D" stroke-width="2" opacity="0.6"/>
  <path d="M 160 135 L 140 160 L 360 160 L 340 135 Z" fill="#202025" />

  <!-- Label Area -->
  <path d="M 148 190 Q 250 200 352 190 L 350 380 Q 250 395 150 380 Z" fill="url(#labelGrad)" stroke="#E61919" stroke-width="2" />
  <rect x="155" y="198" width="190" height="6" fill="#E61919" />
  
  <text x="250" y="235" font-family="'Montserrat', sans-serif" font-weight="900" font-size="22" fill="#FFFFFF" text-anchor="middle" letter-spacing="2">BOLIVIA FITNESS</text>
  <text x="250" y="275" font-family="'Montserrat', sans-serif" font-weight="900" font-size="34" fill="#E61919" text-anchor="middle" letter-spacing="1">100% PURE WHEY</text>
  <text x="250" y="300" font-family="'Inter', sans-serif" font-weight="700" font-size="12" fill="#FFFFFF" text-anchor="middle" letter-spacing="3">ADVANCED CFM PROTEIN</text>

  <!-- Spec Pills -->
  <rect x="170" y="320" width="48" height="28" rx="6" fill="#222" stroke="#E61919" stroke-width="1"/>
  <text x="194" y="335" font-family="'Montserrat', sans-serif" font-weight="800" font-size="10" fill="#FFF" text-anchor="middle">25g</text>
  <text x="194" y="344" font-family="'Inter', sans-serif" font-size="7" fill="#AAA" text-anchor="middle">PROTEIN</text>

  <rect x="226" y="320" width="48" height="28" rx="6" fill="#222" stroke="#444" stroke-width="1"/>
  <text x="250" y="335" font-family="'Montserrat', sans-serif" font-weight="800" font-size="10" fill="#FFF" text-anchor="middle">5.5g</text>
  <text x="250" y="344" font-family="'Inter', sans-serif" font-size="7" fill="#AAA" text-anchor="middle">BCAA</text>

  <rect x="282" y="320" width="48" height="28" rx="6" fill="#222" stroke="#444" stroke-width="1"/>
  <text x="306" y="335" font-family="'Montserrat', sans-serif" font-weight="800" font-size="10" fill="#FFF" text-anchor="middle">5 LBS</text>
  <text x="306" y="344" font-family="'Inter', sans-serif" font-size="7" fill="#AAA" text-anchor="middle">72 SERV</text>

  <!-- Gold Stamp -->
  <circle cx="330" cy="225" r="20" fill="#D4AF37" stroke="#FFF" stroke-width="1.5"/>
  <text x="330" y="222" font-family="'Montserrat', sans-serif" font-weight="900" font-size="7" fill="#000" text-anchor="middle">GOLD</text>
  <text x="330" y="232" font-family="'Montserrat', sans-serif" font-weight="900" font-size="7" fill="#000" text-anchor="middle">EDITION</text>
</svg>
'@
$whey | Out-File -FilePath "$svgDir\prod_whey.svg" -Encoding UTF8

# 2. ISO WHEY HYDRO ZERO
$iso = @'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <radialGradient id="isoGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#E61919" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#0E0E10" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="isoTub" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#0A0A0C" />
      <stop offset="35%" stop-color="#1F1F24" />
      <stop offset="50%" stop-color="#35353D" />
      <stop offset="65%" stop-color="#1A1A1E" />
      <stop offset="100%" stop-color="#0A0A0C" />
    </linearGradient>
    <linearGradient id="isoSilver" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#CCCCCC" />
      <stop offset="50%" stop-color="#FFFFFF" />
      <stop offset="100%" stop-color="#999999" />
    </linearGradient>
  </defs>

  <circle cx="250" cy="270" r="190" fill="url(#isoGlow)" />
  <ellipse cx="250" cy="445" rx="140" ry="22" fill="#000000" opacity="0.6" filter="blur(8px)" />

  <path d="M 140 160 Q 130 250 145 420 Q 250 440 355 420 Q 370 250 360 160 Z" fill="url(#isoTub)" stroke="#E61919" stroke-width="2" />
  
  <rect x="160" y="105" width="180" height="30" rx="6" fill="#1A1A1E" stroke="#E61919" stroke-width="2" />
  <rect x="175" y="85" width="150" height="25" rx="5" fill="#E61919" />
  <path d="M 160 135 L 140 160 L 360 160 L 340 135 Z" fill="#141416" />

  <!-- Label Area -->
  <path d="M 148 190 Q 250 200 352 190 L 350 380 Q 250 395 150 380 Z" fill="#0C0C0E" stroke="#FFFFFF" stroke-width="1.5" />
  
  <!-- Silver banner strip -->
  <path d="M 149 205 Q 250 215 351 205 L 351 245 Q 250 255 149 245 Z" fill="url(#isoSilver)" />
  <text x="250" y="235" font-family="'Montserrat', sans-serif" font-weight="900" font-size="24" fill="#0A0A0A" text-anchor="middle" letter-spacing="3">ISO HYDRO ZERO</text>
  
  <text x="250" y="280" font-family="'Montserrat', sans-serif" font-weight="900" font-size="28" fill="#FFFFFF" text-anchor="middle" letter-spacing="1">BOLIVIA FITNESS</text>
  <text x="250" y="302" font-family="'Inter', sans-serif" font-weight="800" font-size="11" fill="#E61919" text-anchor="middle" letter-spacing="4">0% CARBS • 0% FAT • 100% ISOLATE</text>

  <!-- Specs -->
  <rect x="165" y="325" width="50" height="30" rx="6" fill="#1A1A20" stroke="#E61919" stroke-width="1.5"/>
  <text x="190" y="342" font-family="'Montserrat', sans-serif" font-weight="900" font-size="12" fill="#FFF" text-anchor="middle">27g</text>
  <text x="190" y="352" font-family="'Inter', sans-serif" font-size="7" fill="#E61919" text-anchor="middle">PROTEIN</text>

  <rect x="225" y="325" width="50" height="30" rx="6" fill="#1A1A20" stroke="#FFF" stroke-width="1"/>
  <text x="250" y="342" font-family="'Montserrat', sans-serif" font-weight="900" font-size="12" fill="#FFF" text-anchor="middle">0.4g</text>
  <text x="250" y="352" font-family="'Inter', sans-serif" font-size="7" fill="#AAA" text-anchor="middle">CARBS</text>

  <rect x="285" y="325" width="50" height="30" rx="6" fill="#1A1A20" stroke="#FFF" stroke-width="1"/>
  <text x="310" y="342" font-family="'Montserrat', sans-serif" font-weight="900" font-size="12" fill="#FFF" text-anchor="middle">4.5 LB</text>
  <text x="310" y="352" font-family="'Inter', sans-serif" font-size="7" fill="#AAA" text-anchor="middle">68 SERV</text>
</svg>
'@
$iso | Out-File -FilePath "$svgDir\prod_iso.svg" -Encoding UTF8

# 3. CREATINA MONOHIDRATADA CREAPURE
$creatina = @'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <radialGradient id="creaGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#E61919" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#0E0E10" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="creaTub" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#141416" />
      <stop offset="40%" stop-color="#2D2D35" />
      <stop offset="70%" stop-color="#1A1A1E" />
      <stop offset="100%" stop-color="#0E0E10" />
    </linearGradient>
  </defs>

  <circle cx="250" cy="270" r="190" fill="url(#creaGlow)" />
  <ellipse cx="250" cy="430" rx="130" ry="20" fill="#000000" opacity="0.6" filter="blur(8px)" />

  <path d="M 150 200 Q 140 280 155 400 Q 250 420 345 400 Q 360 280 350 200 Z" fill="url(#creaTub)" stroke="#383842" stroke-width="2" />
  
  <rect x="165" y="150" width="170" height="35" rx="6" fill="#1C1C22" stroke="#E61919" stroke-width="2" />
  <rect x="180" y="135" width="140" height="20" rx="4" fill="#E61919" />
  <path d="M 165 180 L 150 200 L 350 200 L 335 180 Z" fill="#24242C" />

  <rect x="160" y="225" width="180" height="155" rx="8" fill="#0B0B0D" stroke="#E61919" stroke-width="1.5" />
  
  <rect x="175" y="235" width="150" height="20" rx="4" fill="#E61919" />
  <text x="250" y="249" font-family="'Montserrat', sans-serif" font-weight="900" font-size="11" fill="#FFFFFF" text-anchor="middle" letter-spacing="2">CREAPURE® CERTIFIED</text>

  <text x="250" y="285" font-family="'Montserrat', sans-serif" font-weight="900" font-size="28" fill="#FFFFFF" text-anchor="middle" letter-spacing="1">CREATINE</text>
  <text x="250" y="306" font-family="'Montserrat', sans-serif" font-weight="900" font-size="16" fill="#E61919" text-anchor="middle" letter-spacing="2">MONOHYDRATE</text>
  
  <text x="250" y="325" font-family="'Inter', sans-serif" font-size="10" font-weight="600" fill="#B3B3B3" text-anchor="middle">100% MICRONIZADA • 200 MESH</text>

  <rect x="175" y="338" width="65" height="26" rx="5" fill="#1A1A22" stroke="#E61919" stroke-width="1"/>
  <text x="207" y="352" font-family="'Montserrat', sans-serif" font-weight="800" font-size="10" fill="#FFF" text-anchor="middle">5,000 mg</text>
  <text x="207" y="360" font-family="'Inter', sans-serif" font-size="6" fill="#AAA" text-anchor="middle">CREATINA PURA</text>

  <rect x="260" y="338" width="65" height="26" rx="5" fill="#1A1A22" stroke="#444" stroke-width="1"/>
  <text x="292" y="352" font-family="'Montserrat', sans-serif" font-weight="800" font-size="10" fill="#FFF" text-anchor="middle">300 g</text>
  <text x="292" y="360" font-family="'Inter', sans-serif" font-size="6" fill="#AAA" text-anchor="middle">60 SERVICIOS</text>
</svg>
'@
$creatina | Out-File -FilePath "$svgDir\prod_creatina.svg" -Encoding UTF8

# 4. CREATINE HCL MATRIX
$creatinaHcl = @'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <radialGradient id="hclGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FF4D4D" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#0E0E10" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="hclTub" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#0D0D10" />
      <stop offset="50%" stop-color="#25252E" />
      <stop offset="100%" stop-color="#0D0D10" />
    </linearGradient>
  </defs>

  <circle cx="250" cy="270" r="190" fill="url(#hclGlow)" />
  <ellipse cx="250" cy="425" rx="120" ry="18" fill="#000000" opacity="0.6" filter="blur(8px)" />

  <path d="M 160 210 Q 150 280 165 395 Q 250 415 335 395 Q 350 280 340 210 Z" fill="url(#hclTub)" stroke="#FF2E2E" stroke-width="1.5" />
  
  <rect x="175" y="165" width="150" height="30" rx="5" fill="#E61919" />
  <path d="M 175 195 L 160 210 L 340 210 L 325 195 Z" fill="#1C1C22" />

  <rect x="170" y="230" width="160" height="150" rx="8" fill="#08080A" stroke="#FFFFFF" stroke-width="1" />
  <text x="250" y="260" font-family="'Montserrat', sans-serif" font-weight="900" font-size="14" fill="#E61919" text-anchor="middle" letter-spacing="3">BOLIVIA FITNESS</text>
  <text x="250" y="295" font-family="'Montserrat', sans-serif" font-weight="900" font-size="30" fill="#FFFFFF" text-anchor="middle" letter-spacing="1">HCL MATRIX</text>
  <text x="250" y="320" font-family="'Inter', sans-serif" font-weight="700" font-size="11" fill="#FF4D4D" text-anchor="middle" letter-spacing="2">MICRO-DOSED CREATINE</text>
  
  <text x="250" y="348" font-family="'Inter', sans-serif" font-size="9" fill="#AAA" text-anchor="middle">SIN RETENCIÓN • 150g • 75 SERV</text>
</svg>
'@
$creatinaHcl | Out-File -FilePath "$svgDir\prod_creatina_hcl.svg" -Encoding UTF8

# 5. PRE-WORKOUT NITROX EXTREME
$nitrox = @'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <radialGradient id="nitroGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#E61919" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="#0E0E10" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="nitroLid" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#900000" />
      <stop offset="50%" stop-color="#FF3333" />
      <stop offset="100%" stop-color="#900000" />
    </linearGradient>
  </defs>

  <circle cx="250" cy="270" r="190" fill="url(#nitroGlow)" />
  <ellipse cx="250" cy="430" rx="125" ry="18" fill="#000000" opacity="0.6" filter="blur(8px)" />

  <path d="M 155 190 Q 145 280 160 405 Q 250 425 340 405 Q 355 280 345 190 Z" fill="#18181F" stroke="#E61919" stroke-width="2.5" />
  
  <rect x="170" y="140" width="160" height="35" rx="6" fill="url(#nitroLid)" stroke="#FFF" stroke-width="1" />
  <line x1="180" y1="150" x2="320" y2="150" stroke="#FFF" stroke-width="2" opacity="0.5"/>
  <path d="M 170 170 L 155 190 L 345 190 L 330 170 Z" fill="#111114" />

  <polygon points="175,210 185,240 180,240 190,270 172,245 178,245" fill="#E61919" opacity="0.8"/>
  <polygon points="325,210 315,240 320,240 310,270 328,245 322,245" fill="#E61919" opacity="0.8"/>

  <rect x="165" y="210" width="170" height="175" rx="8" fill="#0A0A0C" stroke="#333" stroke-width="1.5" />
  
  <text x="250" y="240" font-family="'Montserrat', sans-serif" font-weight="900" font-size="14" fill="#FFFFFF" text-anchor="middle" letter-spacing="3">BOLIVIA FITNESS</text>
  <text x="250" y="280" font-family="'Montserrat', sans-serif" font-weight="900" font-size="36" fill="#E61919" text-anchor="middle" letter-spacing="1">NITRO<tspan fill="#FFF">X</tspan></text>
  <text x="250" y="302" font-family="'Montserrat', sans-serif" font-weight="800" font-size="13" fill="#FFF" text-anchor="middle" letter-spacing="3">EXPLOSIVE PRE-WORKOUT</text>

  <rect x="175" y="325" width="45" height="32" rx="4" fill="#1C1C24" stroke="#E61919" stroke-width="1"/>
  <text x="197" y="342" font-family="'Montserrat', sans-serif" font-weight="800" font-size="10" fill="#FFF" text-anchor="middle">350mg</text>
  <text x="197" y="352" font-family="'Inter', sans-serif" font-size="7" fill="#AAA" text-anchor="middle">CAFEÍNA</text>

  <rect x="227" y="325" width="45" height="32" rx="4" fill="#1C1C24" stroke="#FFF" stroke-width="1"/>
  <text x="250" y="342" font-family="'Montserrat', sans-serif" font-weight="800" font-size="10" fill="#FFF" text-anchor="middle">6,000mg</text>
  <text x="250" y="352" font-family="'Inter', sans-serif" font-size="7" fill="#AAA" text-anchor="middle">CITRULINA</text>

  <rect x="279" y="325" width="45" height="32" rx="4" fill="#1C1C24" stroke="#E61919" stroke-width="1"/>
  <text x="301" y="342" font-family="'Montserrat', sans-serif" font-weight="800" font-size="10" fill="#FFF" text-anchor="middle">3,200mg</text>
  <text x="301" y="352" font-family="'Inter', sans-serif" font-size="7" fill="#AAA" text-anchor="middle">B-ALANINA</text>
</svg>
'@
$nitrox | Out-File -FilePath "$svgDir\prod_preentreno.svg" -Encoding UTF8

# 6. NITRO PUMP ZERO CAFFEINE
$pump = @'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <radialGradient id="pumpGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#00C0FF" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#0E0E10" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <circle cx="250" cy="270" r="190" fill="url(#pumpGlow)" />
  <ellipse cx="250" cy="430" rx="125" ry="18" fill="#000000" opacity="0.6" filter="blur(8px)" />

  <path d="M 155 190 Q 145 280 160 405 Q 250 425 340 405 Q 355 280 345 190 Z" fill="#12161E" stroke="#00C0FF" stroke-width="2" />
  
  <rect x="170" y="140" width="160" height="35" rx="6" fill="#003554" stroke="#00C0FF" stroke-width="1.5" />
  <path d="M 170 170 L 155 190 L 345 190 L 330 170 Z" fill="#0C1017" />

  <rect x="165" y="210" width="170" height="175" rx="8" fill="#07090D" stroke="#00C0FF" stroke-width="1.5" />
  
  <text x="250" y="240" font-family="'Montserrat', sans-serif" font-weight="900" font-size="14" fill="#FFFFFF" text-anchor="middle" letter-spacing="3">BOLIVIA FITNESS</text>
  <text x="250" y="278" font-family="'Montserrat', sans-serif" font-weight="900" font-size="32" fill="#00C0FF" text-anchor="middle" letter-spacing="1">NITROPUMP</text>
  <text x="250" y="300" font-family="'Montserrat', sans-serif" font-weight="800" font-size="11" fill="#E61919" text-anchor="middle" letter-spacing="2">ZERO CAFFEINE • MAX VASO</text>

  <text x="250" y="335" font-family="'Montserrat', sans-serif" font-weight="800" font-size="18" fill="#FFF" text-anchor="middle">8,000 mg CITRULINA</text>
  <text x="250" y="358" font-family="'Inter', sans-serif" font-size="10" fill="#00C0FF" text-anchor="middle">NITROSIGINE® + ELECTROLITOS</text>
</svg>
'@
$pump | Out-File -FilePath "$svgDir\prod_pump.svg" -Encoding UTF8

# 7. QUEMADOR RIPPER PRO
$ripper = @'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <radialGradient id="ripGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FF1A1A" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#0E0E10" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <circle cx="250" cy="270" r="190" fill="url(#ripGlow)" />
  <ellipse cx="250" cy="435" rx="110" ry="16" fill="#000000" opacity="0.6" filter="blur(8px)" />

  <path d="M 170 180 L 165 405 Q 250 425 335 405 L 330 180 Q 250 170 170 180 Z" fill="#141416" stroke="#E61919" stroke-width="2" />
  
  <rect x="195" y="125" width="110" height="40" rx="5" fill="#E61919" stroke="#FFF" stroke-width="1.5" />
  <path d="M 195 160 L 170 180 L 330 180 L 305 160 Z" fill="#222" />

  <rect x="172" y="210" width="156" height="170" rx="6" fill="#0C0C0E" stroke="#FF4D4D" stroke-width="1.5" />
  
  <path d="M 250 220 Q 260 235 255 245 Q 265 240 260 260 Q 250 270 240 260 Q 235 245 245 235 Z" fill="#FF3333" />

  <text x="250" y="285" font-family="'Montserrat', sans-serif" font-weight="900" font-size="28" fill="#FFFFFF" text-anchor="middle" letter-spacing="2">RIPPER PRO</text>
  <text x="250" y="306" font-family="'Montserrat', sans-serif" font-weight="900" font-size="12" fill="#E61919" text-anchor="middle" letter-spacing="3">THERMO STRIKER</text>
  <text x="250" y="328" font-family="'Inter', sans-serif" font-size="10" font-weight="700" fill="#B3B3B3" text-anchor="middle">OXIDACIÓN DE GRASAS</text>

  <rect x="185" y="342" width="130" height="24" rx="4" fill="#221111" stroke="#E61919" stroke-width="1"/>
  <text x="250" y="358" font-family="'Inter', sans-serif" font-weight="700" font-size="9" fill="#FFF" text-anchor="middle">90 CÁPSULAS VEGETALES</text>
</svg>
'@
$ripper | Out-File -FilePath "$svgDir\prod_quemador.svg" -Encoding UTF8

# 8. L-CARNITINE 3000 LIQUID
$carnitina = @'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <radialGradient id="carGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FF3333" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#0E0E10" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <circle cx="250" cy="270" r="190" fill="url(#carGlow)" />
  <ellipse cx="250" cy="440" rx="115" ry="16" fill="#000000" opacity="0.6" filter="blur(8px)" />

  <path d="M 175 190 L 165 410 Q 250 430 335 410 L 325 190 Q 250 180 175 190 Z" fill="#16161C" stroke="#333" stroke-width="2" />
  
  <rect x="205" y="95" width="90" height="35" rx="4" fill="#FFFFFF" opacity="0.3" stroke="#FFF" stroke-width="1" />
  <rect x="210" y="130" width="80" height="35" rx="4" fill="#E61919" />
  <path d="M 210 165 L 175 190 L 325 190 L 290 165 Z" fill="#222" />

  <rect x="172" y="215" width="156" height="170" rx="6" fill="#0A0A0C" stroke="#E61919" stroke-width="1.5" />
  <text x="250" y="248" font-family="'Montserrat', sans-serif" font-weight="900" font-size="14" fill="#FFFFFF" text-anchor="middle" letter-spacing="3">BOLIVIA FITNESS</text>
  <text x="250" y="285" font-family="'Montserrat', sans-serif" font-weight="900" font-size="28" fill="#E61919" text-anchor="middle" letter-spacing="1">L-CARNITINE</text>
  <text x="250" y="315" font-family="'Montserrat', sans-serif" font-weight="900" font-size="22" fill="#FFFFFF" text-anchor="middle">3000 mg</text>
  <text x="250" y="340" font-family="'Inter', sans-serif" font-size="11" font-weight="700" fill="#B3B3B3" text-anchor="middle">LIQUID SHOT • 500 ML</text>
</svg>
'@
$carnitina | Out-File -FilePath "$svgDir\prod_carnitina.svg" -Encoding UTF8

# 9. POLERA OFICIAL DRY-FIT PRO
$polera = @'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <radialGradient id="polGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#E61919" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#0E0E10" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="shirtGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1E1E22" />
      <stop offset="50%" stop-color="#141416" />
      <stop offset="100%" stop-color="#0A0A0C" />
    </linearGradient>
  </defs>

  <circle cx="250" cy="260" r="190" fill="url(#polGlow)" />
  <ellipse cx="250" cy="445" rx="140" ry="18" fill="#000000" opacity="0.6" filter="blur(8px)" />

  <path d="M 180 100 Q 250 125 320 100 L 410 155 L 365 220 L 335 200 L 345 420 Q 250 435 155 420 L 165 200 L 135 220 L 90 155 Z" fill="url(#shirtGrad)" stroke="#33333E" stroke-width="2" />
  
  <path d="M 410 155 L 365 220 L 355 205 L 395 145 Z" fill="#E61919" />
  <path d="M 90 155 L 135 220 L 145 205 L 105 145 Z" fill="#E61919" />

  <path d="M 180 100 Q 250 145 320 100 Q 250 115 180 100 Z" fill="#E61919" />

  <g transform="translate(210, 190) scale(0.6)">
    <polygon points="35,0 65,15 65,55 35,70 5,55 5,15" fill="#141414" stroke="#E61919" stroke-width="4" />
    <path d="M 22 28 L 26 28 L 26 42 L 22 42 Z" fill="#FFFFFF" />
    <path d="M 44 28 L 48 28 L 48 42 L 44 42 Z" fill="#FFFFFF" />
    <rect x="25" y="33" width="20" height="4" fill="#FFFFFF" />
    <path d="M 37 16 L 29 35 L 36 35 L 32 54 L 43 32 L 36 32 Z" fill="#E61919" />
  </g>

  <text x="250" y="270" font-family="'Montserrat', sans-serif" font-weight="900" font-size="20" fill="#FFFFFF" text-anchor="middle" letter-spacing="4">BOLIVIA<tspan fill="#E61919">FITNESS</tspan></text>
  <text x="250" y="288" font-family="'Montserrat', sans-serif" font-weight="700" font-size="9" fill="#B3B3B3" text-anchor="middle" letter-spacing="3">OFFICIAL ATHLETE</text>

  <rect x="180" y="390" width="140" height="18" rx="4" fill="#1A1A22" stroke="#E61919" stroke-width="1" />
  <text x="250" y="402" font-family="'Montserrat', sans-serif" font-weight="800" font-size="8" fill="#FFF" text-anchor="middle" letter-spacing="1">TEJIDO TRANSPIRABLE DRY-FIT</text>
</svg>
'@
$polera | Out-File -FilePath "$svgDir\merch_polera.svg" -Encoding UTF8

# 10. SHORT TÉCNICO 2-EN-1
$short = @'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <radialGradient id="shoGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#E61919" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#0E0E10" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <circle cx="250" cy="260" r="190" fill="url(#shoGlow)" />
  <ellipse cx="250" cy="445" rx="140" ry="18" fill="#000000" opacity="0.6" filter="blur(8px)" />

  <path d="M 155 350 L 150 410 L 220 405 L 225 350 Z" fill="#181822" stroke="#E61919" stroke-width="1.5" />
  <path d="M 275 350 L 280 405 L 350 410 L 345 350 Z" fill="#181822" stroke="#E61919" stroke-width="1.5" />
  
  <rect x="290" y="360" width="45" height="35" rx="3" fill="#252535" stroke="#E61919" stroke-width="1" />
  <line x1="295" y1="375" x2="330" y2="375" stroke="#FFF" opacity="0.4" />

  <path d="M 140 140 Q 250 148 360 140 L 380 340 L 265 345 L 250 250 L 235 345 L 120 340 Z" fill="#141418" stroke="#333" stroke-width="2" />
  
  <rect x="135" y="130" width="230" height="28" rx="4" fill="#1C1C22" stroke="#E61919" stroke-width="1.5" />
  <path d="M 245 158 Q 240 185 235 200" stroke="#FFF" stroke-width="3" stroke-linecap="round" fill="none" />
  <path d="M 255 158 Q 260 185 265 200" stroke="#FFF" stroke-width="3" stroke-linecap="round" fill="none" />

  <path d="M 125 315 L 140 340 L 120 340 Z" fill="#E61919" />
  <path d="M 375 315 L 360 340 L 380 340 Z" fill="#E61919" />

  <text x="165" y="310" font-family="'Montserrat', sans-serif" font-weight="900" font-size="14" fill="#FFFFFF">BOLIVIA<tspan fill="#E61919">FITNESS</tspan></text>
</svg>
'@
$short | Out-File -FilePath "$svgDir\merch_short.svg" -Encoding UTF8

# 11. BUZO JOGGER TAPERED
$buzo = @'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <radialGradient id="buzGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#E61919" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#0E0E10" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <circle cx="250" cy="260" r="190" fill="url(#buzGlow)" />
  <ellipse cx="250" cy="460" rx="140" ry="16" fill="#000000" opacity="0.6" filter="blur(8px)" />

  <rect x="170" y="80" width="160" height="26" rx="4" fill="#1C1C22" stroke="#E61919" stroke-width="1.5" />
  
  <path d="M 170 106 L 140 220 L 180 435 L 215 435 L 245 220 L 255 220 L 285 435 L 320 435 L 360 220 L 330 106 Z" fill="#141418" stroke="#333" stroke-width="2" />
  
  <rect x="180" y="435" width="35" height="20" rx="3" fill="#1E1E26" stroke="#E61919" stroke-width="1" />
  <rect x="285" y="435" width="35" height="20" rx="3" fill="#1E1E26" stroke="#E61919" stroke-width="1" />

  <path d="M 160 140 L 140 220 L 180 435" stroke="#E61919" stroke-width="4" fill="none" />
  <path d="M 340 140 L 360 220 L 320 435" stroke="#E61919" stroke-width="4" fill="none" />

  <line x1="185" y1="130" x2="205" y2="175" stroke="#FFF" stroke-width="2" opacity="0.6"/>
  <line x1="315" y1="130" x2="295" y2="175" stroke="#FFF" stroke-width="2" opacity="0.6"/>

  <text x="175" y="210" font-family="'Montserrat', sans-serif" font-weight="900" font-size="12" fill="#FFFFFF">BF<tspan fill="#E61919">PRO</tspan></text>
</svg>
'@
$buzo | Out-File -FilePath "$svgDir\merch_buzo.svg" -Encoding UTF8

# 12. SHAKER PRO 700ML
$shaker = @'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <radialGradient id="shkGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#E61919" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#0E0E10" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="shkCup" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#141416" />
      <stop offset="35%" stop-color="#282830" />
      <stop offset="65%" stop-color="#383842" />
      <stop offset="100%" stop-color="#101014" />
    </linearGradient>
  </defs>

  <circle cx="250" cy="260" r="190" fill="url(#shkGlow)" />
  <ellipse cx="250" cy="445" rx="100" ry="16" fill="#000000" opacity="0.6" filter="blur(8px)" />

  <path d="M 170 170 L 190 415 Q 250 430 310 415 L 330 170 Z" fill="url(#shkCup)" stroke="#444" stroke-width="2" />
  
  <rect x="155" y="145" width="190" height="28" rx="6" fill="#E61919" stroke="#FFF" stroke-width="1.5" />
  
  <path d="M 175 145 Q 250 115 325 145 Z" fill="#202028" stroke="#444" stroke-width="1.5" />
  <rect x="230" y="110" width="40" height="25" rx="4" fill="#E61919" />
  <circle cx="205" cy="125" r="14" fill="#333" stroke="#FFF" stroke-width="2" />

  <line x1="305" y1="210" x2="315" y2="210" stroke="#FFF" stroke-width="2" opacity="0.6"/>
  <text x="295" y="213" font-family="'Inter', sans-serif" font-size="8" fill="#AAA" text-anchor="end">600ml</text>

  <line x1="300" y1="260" x2="310" y2="260" stroke="#FFF" stroke-width="2" opacity="0.6"/>
  <text x="290" y="263" font-family="'Inter', sans-serif" font-size="8" fill="#AAA" text-anchor="end">400ml</text>

  <line x1="295" y1="310" x2="305" y2="310" stroke="#FFF" stroke-width="2" opacity="0.6"/>
  <text x="285" y="313" font-family="'Inter', sans-serif" font-size="8" fill="#AAA" text-anchor="end">200ml</text>

  <text x="235" y="270" font-family="'Montserrat', sans-serif" font-weight="900" font-size="20" fill="#FFFFFF" text-anchor="middle" letter-spacing="3">BOLIVIA</text>
  <text x="235" y="295" font-family="'Montserrat', sans-serif" font-weight="900" font-size="22" fill="#E61919" text-anchor="middle" letter-spacing="2">FITNESS</text>
  <text x="235" y="320" font-family="'Inter', sans-serif" font-size="10" font-weight="700" fill="#B3B3B3" text-anchor="middle">700 ML • BPA FREE</text>

  <g transform="translate(350, 340)">
    <circle cx="0" cy="0" r="32" fill="none" stroke="#C8C8D0" stroke-width="2.5" />
    <circle cx="0" cy="0" r="22" fill="none" stroke="#E0E0E8" stroke-width="2" />
    <circle cx="0" cy="0" r="12" fill="none" stroke="#FFF" stroke-width="1.5" />
    <line x1="-32" y1="0" x2="32" y2="0" stroke="#FFF" stroke-width="1.5" />
    <line x1="0" y1="-32" x2="0" y2="32" stroke="#FFF" stroke-width="1.5" />
  </g>
</svg>
'@
$shaker | Out-File -FilePath "$svgDir\merch_shaker.svg" -Encoding UTF8

# 13. COMBO VOLUMEN Y FUERZA EXTREMA (Sin badges internos hardcodeados)
$comboVol = @'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <radialGradient id="cbvGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#E61919" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#0E0E10" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <circle cx="250" cy="270" r="200" fill="url(#cbvGlow)" />
  <ellipse cx="250" cy="445" rx="190" ry="24" fill="#000000" opacity="0.7" filter="blur(10px)" />
  <ellipse cx="250" cy="430" rx="160" ry="20" fill="#E61919" opacity="0.3" />

  <!-- Item 1: Whey Protein 5 lbs (Center Left) -->
  <g transform="translate(40, 50) scale(0.68)">
    <path d="M 140 160 Q 130 250 145 420 Q 250 440 355 420 Q 370 250 360 160 Z" fill="#222228" stroke="#E61919" stroke-width="2" />
    <rect x="160" y="105" width="180" height="30" rx="6" fill="#B30E0E" />
    <rect x="150" y="190" width="200" height="190" fill="#0E0E10" stroke="#FFF" stroke-width="1.5"/>
    <text x="250" y="245" font-family="'Montserrat', sans-serif" font-weight="900" font-size="26" fill="#FFF" text-anchor="middle">WHEY 5 LBS</text>
    <text x="250" y="280" font-family="'Montserrat', sans-serif" font-weight="900" font-size="34" fill="#E61919" text-anchor="middle">100% PURE</text>
  </g>

  <!-- Item 2: Creatina Creapure 300g (Center Right) -->
  <g transform="translate(190, 130) scale(0.60)">
    <path d="M 150 200 Q 140 280 155 400 Q 250 420 345 400 Q 360 280 350 200 Z" fill="#18181E" stroke="#383842" stroke-width="2" />
    <rect x="165" y="150" width="170" height="35" rx="6" fill="#1C1C22" stroke="#E61919" stroke-width="2" />
    <rect x="160" y="225" width="180" height="155" rx="8" fill="#0B0B0D" stroke="#E61919" stroke-width="1.5" />
    <text x="250" y="290" font-family="'Montserrat', sans-serif" font-weight="900" font-size="30" fill="#FFF" text-anchor="middle">CREATINA</text>
    <text x="250" y="325" font-family="'Montserrat', sans-serif" font-weight="900" font-size="18" fill="#E61919" text-anchor="middle">CREAPURE 300g</text>
  </g>

  <!-- Item 3: Shaker Pro BF (Right Front - GRATIS) -->
  <g transform="translate(250, 150) scale(0.55)">
    <path d="M 170 170 L 190 415 Q 250 430 310 415 L 330 170 Z" fill="#141416" stroke="#E61919" stroke-width="3" />
    <rect x="155" y="145" width="190" height="28" rx="6" fill="#E61919" />
    <text x="245" y="300" font-family="'Montserrat', sans-serif" font-weight="900" font-size="28" fill="#FFF" text-anchor="middle">BF SHAKER</text>
  </g>
</svg>
'@
$comboVol | Out-File -FilePath "$svgDir\combo_volumen.svg" -Encoding UTF8

# 14. COMBO DEFINICIÓN Y CORTE TOTAL
$comboDef = @'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <radialGradient id="cbdGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#E61919" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#0E0E10" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <circle cx="250" cy="270" r="200" fill="url(#cbdGlow)" />
  <ellipse cx="250" cy="445" rx="190" ry="24" fill="#000000" opacity="0.7" filter="blur(10px)" />

  <!-- Iso Whey -->
  <g transform="translate(30, 60) scale(0.65)">
    <path d="M 140 160 Q 130 250 145 420 Q 250 440 355 420 Q 370 250 360 160 Z" fill="#121216" stroke="#FFF" stroke-width="2" />
    <rect x="160" y="105" width="180" height="30" rx="6" fill="#E61919" />
    <text x="250" y="270" font-family="'Montserrat', sans-serif" font-weight="900" font-size="34" fill="#FFF" text-anchor="middle">ISO HYDRO</text>
    <text x="250" y="305" font-family="'Montserrat', sans-serif" font-weight="900" font-size="18" fill="#E61919" text-anchor="middle">ZERO CARBS</text>
  </g>

  <!-- Quemador Ripper Pro -->
  <g transform="translate(190, 110) scale(0.60)">
    <path d="M 170 180 L 165 405 Q 250 425 335 405 L 330 180 Q 250 170 170 180 Z" fill="#141416" stroke="#E61919" stroke-width="2" />
    <rect x="195" y="125" width="110" height="40" rx="5" fill="#E61919" />
    <text x="250" y="290" font-family="'Montserrat', sans-serif" font-weight="900" font-size="30" fill="#FFF" text-anchor="middle">RIPPER</text>
    <text x="250" y="325" font-family="'Montserrat', sans-serif" font-weight="900" font-size="20" fill="#E61919" text-anchor="middle">PRO</text>
  </g>

  <!-- Polera Oficial BF -->
  <g transform="translate(230, 120) scale(0.55)">
    <path d="M 180 100 Q 250 125 320 100 L 410 155 L 365 220 L 335 200 L 345 420 Q 250 435 155 420 L 165 200 L 135 220 L 90 155 Z" fill="#1E1E24" stroke="#E61919" stroke-width="3" />
    <text x="250" y="270" font-family="'Montserrat', sans-serif" font-weight="900" font-size="28" fill="#FFF" text-anchor="middle">POLERA BF</text>
    <text x="250" y="300" font-family="'Montserrat', sans-serif" font-weight="900" font-size="16" fill="#E61919" text-anchor="middle">DRY-FIT</text>
  </g>
</svg>
'@
$comboDef | Out-File -FilePath "$svgDir\combo_definicion.svg" -Encoding UTF8

# 15. COMBO RENDIMIENTO Y ENERGÍA MÁXIMA
$comboRen = @'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <radialGradient id="cbrGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#E61919" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#0E0E10" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <circle cx="250" cy="270" r="200" fill="url(#cbrGlow)" />
  <ellipse cx="250" cy="445" rx="190" ry="24" fill="#000000" opacity="0.7" filter="blur(10px)" />

  <!-- NitroX Preworkout -->
  <g transform="translate(40, 80) scale(0.65)">
    <path d="M 155 190 Q 145 280 160 405 Q 250 425 340 405 Q 355 280 345 190 Z" fill="#18181F" stroke="#E61919" stroke-width="2.5" />
    <rect x="170" y="140" width="160" height="35" rx="6" fill="#E61919" />
    <text x="250" y="290" font-family="'Montserrat', sans-serif" font-weight="900" font-size="34" fill="#FFF" text-anchor="middle">NITRO<tspan fill="#E61919">X</tspan></text>
  </g>

  <!-- Creatina Micronizada -->
  <g transform="translate(180, 110) scale(0.60)">
    <path d="M 150 200 Q 140 280 155 400 Q 250 420 345 400 Q 360 280 350 200 Z" fill="#14141A" stroke="#383842" stroke-width="2" />
    <rect x="165" y="150" width="170" height="35" rx="6" fill="#333" stroke="#E61919" stroke-width="2" />
    <text x="250" y="295" font-family="'Montserrat', sans-serif" font-weight="900" font-size="28" fill="#FFF" text-anchor="middle">CREATINA</text>
  </g>

  <!-- Shaker BF -->
  <g transform="translate(250, 130) scale(0.55)">
    <path d="M 170 170 L 190 415 Q 250 430 310 415 L 330 170 Z" fill="#111" stroke="#E61919" stroke-width="2.5" />
    <rect x="155" y="145" width="190" height="28" rx="6" fill="#E61919" />
    <text x="245" y="290" font-family="'Montserrat', sans-serif" font-weight="900" font-size="24" fill="#FFF" text-anchor="middle">SHAKER</text>
  </g>
</svg>
'@
$comboRen | Out-File -FilePath "$svgDir\combo_rendimiento.svg" -Encoding UTF8

# 16. COMBO EMBAJADOR BOLIVIA FITNESS
$comboEmb = @'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
  <defs>
    <radialGradient id="cbeGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#E61919" stop-opacity="0.5"/>
      <stop offset="100%" stop-color="#0E0E10" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <circle cx="250" cy="270" r="210" fill="url(#cbeGlow)" />
  <ellipse cx="250" cy="445" rx="200" ry="24" fill="#000000" opacity="0.8" filter="blur(10px)" />

  <g transform="translate(20, 80) scale(0.55)">
    <path d="M 140 160 Q 130 250 145 420 Q 250 440 355 420 Q 370 250 360 160 Z" fill="#222228" stroke="#E61919" stroke-width="2" />
    <rect x="160" y="105" width="180" height="30" rx="6" fill="#E61919" />
    <text x="250" y="280" font-family="'Montserrat', sans-serif" font-weight="900" font-size="34" fill="#FFF" text-anchor="middle">WHEY 5 LB</text>
  </g>

  <g transform="translate(130, 110) scale(0.52)">
    <path d="M 155 190 Q 145 280 160 405 Q 250 425 340 405 Q 355 280 345 190 Z" fill="#18181F" stroke="#FFF" stroke-width="2" />
    <rect x="170" y="140" width="160" height="35" rx="6" fill="#E61919" />
    <text x="250" y="290" font-family="'Montserrat', sans-serif" font-weight="900" font-size="34" fill="#FFF" text-anchor="middle">NITROX</text>
  </g>

  <g transform="translate(210, 100) scale(0.52)">
    <path d="M 180 100 Q 250 125 320 100 L 410 155 L 365 220 L 335 200 L 345 420 Q 250 435 155 420 L 165 200 L 135 220 L 90 155 Z" fill="#141416" stroke="#E61919" stroke-width="2.5" />
    <text x="250" y="270" font-family="'Montserrat', sans-serif" font-weight="900" font-size="30" fill="#FFF" text-anchor="middle">POLERA BF</text>
  </g>

  <g transform="translate(290, 150) scale(0.50)">
    <path d="M 170 170 L 190 415 Q 250 430 310 415 L 330 170 Z" fill="#111" stroke="#FFF" stroke-width="2" />
    <rect x="155" y="145" width="190" height="28" rx="6" fill="#E61919" />
    <text x="245" y="290" font-family="'Montserrat', sans-serif" font-weight="900" font-size="28" fill="#FFF" text-anchor="middle">SHAKER</text>
  </g>
</svg>
'@
$comboEmb | Out-File -FilePath "$svgDir\combo_embajador.svg" -Encoding UTF8

Write-Output "Clean transparent SVGs generated!"
