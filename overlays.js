/**
 * PoseFrame Pro — Built-In Vector Overlay Library
 * All strokes use 1.25px vector-effect="non-scaling-stroke" for razor-sharp
 * Leica/Halide viewfinder clarity at any scale.
 */

export const CATEGORIES = [
  { id: 'SOLO', label: 'SOLO' },
  { id: 'SEATED', label: 'SEATED' },
  { id: 'DUO', label: 'DUO' },
  { id: 'SCENERY', label: 'SCENERY' },
  { id: 'GHOST', label: 'GHOST' }
];

export const OVERLAYS = {
  SOLO: [
    {
      id: 'solo-45-stance',
      code: '01',
      name: '45° STANCE',
      fitMode: 'subject',
      cue: 'ANGLE TORSO 35° · WEIGHT ON BACK HIP · SOFTEN FRONT KNEE',
      viewBox: '0 0 360 480',
      svg: `
        <!-- Head & Gaze -->
        <ellipse cx="182" cy="86" rx="22" ry="28"/>
        <path d="M174 113 L172 128 M190 113 L192 126"/>
        <line x1="172" y1="84" x2="156" y2="86" stroke-dasharray="2 3" opacity="0.65"/>
        <!-- Angled Torso (3/4 turn) -->
        <path d="M150 138 Q182 124 216 142 L206 232 Q180 238 156 228 Z"/>
        <!-- Weight Axis -->
        <line x1="196" y1="142" x2="198" y2="416" stroke-dasharray="3 4" opacity="0.45"/>
        <!-- Back Arm (relaxed) -->
        <path d="M216 142 L226 202 L222 254"/>
        <!-- Front Arm (hand near hip) -->
        <path d="M150 138 L138 192 L156 236"/>
        <!-- Back Leg (weight-bearing) -->
        <path d="M196 232 L204 326 L202 418 L216 422"/>
        <!-- Front Leg (slightly bent forward) -->
        <path d="M164 230 L146 320 L158 410 L142 414"/>
      `
    },
    {
      id: 'solo-pocket-casual',
      code: '02',
      name: 'POCKET CASUAL',
      fitMode: 'subject',
      cue: 'HOOK THUMB IN POCKET · KEEP ELBOW GAP FROM WAIST',
      viewBox: '0 0 360 480',
      svg: `
        <!-- Head -->
        <ellipse cx="180" cy="84" rx="22" ry="28"/>
        <path d="M170 111 L168 126 M190 111 L192 126"/>
        <!-- Shoulders & Torso -->
        <path d="M138 138 Q180 124 222 138 L212 238 Q180 244 148 238 Z"/>
        <!-- Left Arm: Elbow gap + thumb in pocket -->
        <path d="M138 138 L116 196 L152 246"/>
        <circle cx="154" cy="248" r="4"/>
        <!-- Right Arm: Relaxed hang -->
        <path d="M222 138 L234 202 L228 264"/>
        <!-- Pocket Cue Line -->
        <line x1="148" y1="242" x2="168" y2="254" stroke-dasharray="2 3" opacity="0.6"/>
        <!-- Legs -->
        <path d="M158 240 L154 332 L150 420 L136 424"/>
        <path d="M200 240 L206 332 L212 420 L226 424"/>
      `
    },
    {
      id: 'solo-wall-lean',
      code: '03',
      name: 'WALL LEAN',
      fitMode: 'subject',
      cue: 'REST SHOULDER TO SURFACE · CROSS FRONT ANKLE OVER',
      viewBox: '0 0 360 480',
      svg: `
        <!-- Vertical Wall Support Line -->
        <line x1="248" y1="54" x2="248" y2="432" stroke-dasharray="4 4" opacity="0.55"/>
        <!-- Head tilted slightly -->
        <ellipse cx="198" cy="92" rx="22" ry="27" transform="rotate(-6 198 92)"/>
        <path d="M192 119 L194 134 M210 117 L214 132"/>
        <!-- Torso leaning back into wall -->
        <path d="M172 142 Q206 126 238 140 L224 238 Q194 242 168 232 Z"/>
        <!-- Wall-side shoulder contact tick -->
        <circle cx="242" cy="146" r="3" opacity="0.7"/>
        <!-- Arms loosely folded / hand on thigh -->
        <path d="M172 142 L156 196 L186 226"/>
        <path d="M238 140 L228 198 L200 222"/>
        <!-- Supporting Leg -->
        <path d="M210 238 L212 332 L216 424 L202 426"/>
        <!-- Crossed Front Leg -->
        <path d="M180 234 L166 322 L226 408 L238 412"/>
      `
    },
    {
      id: 'solo-lookback',
      code: '04',
      name: 'LOOKBACK',
      fitMode: 'subject',
      cue: 'TURN TORSO AWAY · DROP SHOULDER · CHIN BACK TO LENS',
      viewBox: '0 0 360 480',
      svg: `
        <!-- Head turned back over shoulder -->
        <ellipse cx="170" cy="88" rx="22" ry="27"/>
        <line x1="164" y1="88" x2="144" y2="92" stroke-dasharray="2 3" opacity="0.7"/>
        <path d="M168 115 L170 130 M184 114 L188 128"/>
        <!-- Back-turned Torso with dropped front shoulder -->
        <path d="M142 146 Q182 126 220 138 L212 238 Q180 244 152 236 Z"/>
        <!-- Spine Line Cue -->
        <path d="M184 134 Q188 184 184 238" stroke-dasharray="3 4" opacity="0.5"/>
        <!-- Arms -->
        <path d="M142 146 L132 204 L140 258"/>
        <path d="M220 138 L230 198 L222 252"/>
        <!-- Staggered Stride Legs -->
        <path d="M166 238 L158 328 L150 416 L138 420"/>
        <path d="M198 238 L212 326 L224 410 L236 414"/>
      `
    },
    {
      id: 'solo-mid-stride',
      code: '05',
      name: 'MID-STRIDE',
      fitMode: 'subject',
      cue: 'STEP DIAGONALLY FORWARD · CROSS LEAD FOOT SLIGHTLY IN',
      viewBox: '0 0 360 480',
      svg: `
        <!-- Motion Axis -->
        <line x1="112" y1="426" x2="254" y2="394" stroke-dasharray="3 4" opacity="0.45"/>
        <!-- Head -->
        <ellipse cx="184" cy="84" rx="21" ry="27"/>
        <path d="M174 110 L172 124 M192 110 L194 124"/>
        <!-- Dynamic Leaning Torso -->
        <path d="M146 134 Q184 120 220 138 L208 234 Q178 238 154 230 Z"/>
        <!-- Swinging Arms -->
        <path d="M146 134 L122 186 L114 232"/>
        <path d="M220 138 L240 190 L248 236"/>
        <!-- Lead Leg (crossing slightly inward) -->
        <path d="M164 232 L174 322 L192 414 L178 420"/>
        <!-- Trail Leg -->
        <path d="M198 234 L162 320 L132 396 L118 398"/>
      `
    },
    {
      id: 'solo-s-curve',
      code: '06',
      name: 'S-CURVE',
      fitMode: 'subject',
      cue: 'PUSH HIP OUTWARD · ANGLE OPPOSITE SHOULDER FORWARD',
      viewBox: '0 0 360 480',
      svg: `
        <!-- S-Curve Spine Guide -->
        <path d="M186 72 C158 140 218 206 176 284 C162 320 174 374 186 418" stroke-dasharray="3 4" opacity="0.55"/>
        <!-- Head -->
        <ellipse cx="186" cy="84" rx="21" ry="27"/>
        <path d="M176 110 L172 124 M194 110 L198 126"/>
        <!-- Contraposto Shoulders & Shifted Hip -->
        <path d="M142 140 Q180 124 218 134 L224 232 Q188 242 158 230 Z"/>
        <!-- Hand on Shifted Hip -->
        <path d="M218 134 L242 182 L222 226"/>
        <!-- Free Arm -->
        <path d="M142 140 L128 198 L136 254"/>
        <!-- Weight Leg -->
        <path d="M204 234 L200 326 L194 420 L208 424"/>
        <!-- Relaxed Bent Knee -->
        <path d="M170 232 L152 318 L166 410 L152 414"/>
      `
    },
    {
      id: 'solo-arms-crossed',
      code: '07',
      name: 'ARMS CROSSED',
      fitMode: 'subject',
      cue: 'STAND SHOULDER-WIDTH · FOLD ARMS LOOSELY BELOW CHEST',
      viewBox: '0 0 360 480',
      svg: `
        <!-- Head -->
        <ellipse cx="180" cy="84" rx="22" ry="28"/>
        <path d="M170 111 L168 126 M190 111 L192 126"/>
        <!-- Upright Torso -->
        <path d="M134 138 Q180 124 226 138 L212 242 Q180 246 148 242 Z"/>
        <!-- Folded Arms -->
        <path d="M134 138 L120 192 L202 198"/>
        <path d="M226 138 L240 192 L158 206"/>
        <!-- Shoulder-width Stance -->
        <path d="M156 242 L148 332 L144 420 L130 424"/>
        <path d="M204 242 L212 332 L216 420 L230 424"/>
      `
    },
    {
      id: 'solo-prop-jacket',
      code: '08',
      name: 'PROP / JACKET',
      fitMode: 'subject',
      cue: 'SLING JACKET OVER SHOULDER OR PINCH COLLAR CUFF',
      viewBox: '0 0 360 480',
      svg: `
        <!-- Head -->
        <ellipse cx="180" cy="84" rx="22" ry="28"/>
        <path d="M170 111 L168 126 M190 111 L192 126"/>
        <!-- Torso -->
        <path d="M138 138 Q180 124 222 138 L210 240 Q180 244 150 240 Z"/>
        <!-- Raised Hand Holding Jacket/Collar -->
        <path d="M222 138 L242 174 L214 136"/>
        <circle cx="212" cy="134" r="4"/>
        <!-- Jacket Drape Silhouette Over Shoulder -->
        <path d="M214 132 L248 164 L244 268 L216 262 Z" stroke-dasharray="3 3" opacity="0.8"/>
        <!-- Opposite Arm Relaxed -->
        <path d="M138 138 L126 200 L134 258"/>
        <!-- Legs -->
        <path d="M160 240 L156 330 L152 420 L138 424"/>
        <path d="M200 240 L206 330 L212 420 L226 424"/>
      `
    },
    {
      id: 'solo-low-angle-hero',
      code: '09',
      name: 'LOW-ANGLE HERO',
      fitMode: 'subject',
      cue: 'SHOOT FROM WAIST LEVEL · CHIN UP · FILL LOWER FRAME',
      viewBox: '0 0 360 480',
      svg: `
        <!-- Perspective Convergence Lines -->
        <line x1="72" y1="454" x2="180" y2="56" stroke-dasharray="3 4" opacity="0.4"/>
        <line x1="288" y1="454" x2="180" y2="56" stroke-dasharray="3 4" opacity="0.4"/>
        <!-- Smaller Head (foreshortened upward) -->
        <ellipse cx="180" cy="82" rx="18" ry="23"/>
        <path d="M172 104 L170 118 M188 104 L190 118"/>
        <!-- Broad Upper Torso Tapering to Wide Stance -->
        <path d="M136 128 Q180 116 224 128 L214 226 Q180 232 146 226 Z"/>
        <!-- Power Arms -->
        <path d="M136 128 L116 186 L124 242"/>
        <path d="M224 128 L244 186 L236 242"/>
        <!-- Dominant Foreground Legs -->
        <path d="M154 226 L128 334 L106 446 L86 452"/>
        <path d="M206 226 L232 334 L254 446 L274 452"/>
      `
    }
  ],

  SEATED: [
    {
      id: 'seated-stair-sit',
      code: '10',
      name: 'STAIR SIT',
      fitMode: 'subject',
      cue: 'PERCH ON STEP EDGE · ONE KNEE UP · EXTEND LOWER LEG',
      viewBox: '0 0 360 480',
      svg: `
        <!-- Step Reference Lines -->
        <path d="M64 294 L296 294 M52 356 L308 356 M40 418 L320 418" stroke-dasharray="4 4" opacity="0.5"/>
        <!-- Head & Neck -->
        <ellipse cx="176" cy="116" rx="22" ry="27"/>
        <path d="M168 143 L166 156 M186 143 L188 156"/>
        <!-- Slightly Forward-Leaning Torso -->
        <path d="M142 164 Q178 152 214 166 L206 266 Q178 274 150 266 Z"/>
        <!-- Forearm Resting on Raised Knee -->
        <path d="M142 164 L126 216 L154 232"/>
        <path d="M214 166 L228 224 L208 266"/>
        <!-- Raised Knee (foot on upper step) -->
        <path d="M158 266 L142 222 L138 294 L124 296"/>
        <!-- Extended Leg (foot on lower step) -->
        <path d="M196 266 L224 334 L242 416 L256 420"/>
      `
    },
    {
      id: 'seated-chair-twist',
      code: '11',
      name: 'CHAIR TWIST',
      fitMode: 'subject',
      cue: 'STRADDLE OR SIDE-SIT · ROTATE TORSO · REST CHIN LIGHTLY',
      viewBox: '0 0 360 480',
      svg: `
        <!-- Minimal Chair Silhouette -->
        <path d="M118 206 L118 398 M118 296 L236 296 L236 398" stroke-dasharray="3 4" opacity="0.5"/>
        <!-- Head Resting Near Hand -->
        <ellipse cx="164" cy="128" rx="22" ry="27"/>
        <path d="M158 154 L160 168 M174 153 L178 168"/>
        <!-- Twisted Torso -->
        <path d="M144 176 Q178 164 214 178 L208 274 Q176 280 148 272 Z"/>
        <!-- Arm Propped on Chair Back / Chin Rest -->
        <path d="M144 176 L124 210 L146 150"/>
        <circle cx="148" cy="146" r="4"/>
        <!-- Rear Arm -->
        <path d="M214 178 L228 232 L212 270"/>
        <!-- Seated Legs -->
        <path d="M158 274 L176 336 L170 412 L156 416"/>
        <path d="M198 274 L224 336 L222 412 L236 416"/>
      `
    },
    {
      id: 'seated-figure-four',
      code: '12',
      name: 'FIGURE-FOUR',
      fitMode: 'subject',
      cue: 'SIT TALL · CROSS ANKLE OVER OPPOSITE KNEE · HANDS RELAXED',
      viewBox: '0 0 360 480',
      svg: `
        <!-- Bench/Seat Baseline -->
        <line x1="78" y1="296" x2="282" y2="296" stroke-dasharray="4 4" opacity="0.5"/>
        <!-- Head -->
        <ellipse cx="180" cy="108" rx="22" ry="27"/>
        <path d="M170 135 L168 148 M190 135 L192 148"/>
        <!-- Upright Torso -->
        <path d="M140 156 Q180 144 220 156 L210 266 Q180 272 150 266 Z"/>
        <!-- Relaxed Arms -->
        <path d="M140 156 L124 214 L142 264"/>
        <path d="M220 156 L236 214 L218 264"/>
        <!-- Base Vertical Leg -->
        <path d="M198 266 L204 334 L202 416 L216 420"/>
        <!-- Figure-Four Crossed Leg (ankle resting on opposite knee) -->
        <path d="M162 266 L126 306 L202 326"/>
        <circle cx="202" cy="326" r="3" opacity="0.7"/>
      `
    },
    {
      id: 'seated-floor-editorial',
      code: '13',
      name: 'FLOOR EDITORIAL',
      fitMode: 'subject',
      cue: 'SIDE-TUCK LEGS · PLANT SUPPORT PALM · LENGTHEN NECK',
      viewBox: '0 0 360 480',
      svg: `
        <!-- Ground Baseline -->
        <line x1="48" y1="364" x2="312" y2="364" stroke-dasharray="4 4" opacity="0.5"/>
        <!-- Head -->
        <ellipse cx="164" cy="148" rx="22" ry="27" transform="rotate(-8 164 148)"/>
        <path d="M160 174 L162 188 M176 172 L180 186"/>
        <!-- Angled Torso -->
        <path d="M138 196 Q172 182 206 198 L218 296 Q184 306 154 298 Z"/>
        <!-- Supporting Arm Planted on Floor -->
        <path d="M138 196 L108 278 L96 360 L82 362"/>
        <!-- Relaxed Arm Across Knee -->
        <path d="M206 198 L224 256 L206 304"/>
        <!-- Folded/Side-Tucked Legs -->
        <path d="M162 298 L236 324 L172 356"/>
        <path d="M214 296 L268 334 L232 362"/>
      `
    },
    {
      id: 'seated-overhead-lay',
      code: '14',
      name: 'OVERHEAD LAY',
      fitMode: 'subject',
      cue: 'LIE FLAT · SPLAY HAIR/ARMS · LOOK STRAIGHT UP TO LENS',
      viewBox: '0 0 360 480',
      svg: `
        <!-- Top-Down Ground Plane Frame -->
        <rect x="44" y="44" width="272" height="392" stroke-dasharray="3 4" opacity="0.35"/>
        <!-- Head Centered Looking Up -->
        <ellipse cx="180" cy="140" rx="26" ry="30"/>
        <circle cx="171" cy="136" r="2"/>
        <circle cx="189" cy="136" r="2"/>
        <!-- Hair / Framing Halo -->
        <path d="M148 136 Q142 100 180 96 Q218 100 212 136" stroke-dasharray="2 3" opacity="0.6"/>
        <!-- Shoulders & Torso Seen From Above -->
        <path d="M126 190 Q180 172 234 190 L218 294 Q180 302 142 294 Z"/>
        <!-- Splayed Editorial Arms -->
        <path d="M126 190 L88 150 L98 110"/>
        <path d="M234 190 L268 232 L252 282"/>
        <!-- Bent/Crossed Legs Top-Down -->
        <path d="M150 294 L132 362 L152 420"/>
        <path d="M210 294 L238 354 L196 408"/>
      `
    }
  ],

  DUO: [
    {
      id: 'duo-forehead-touch',
      code: '15',
      name: 'FOREHEAD TOUCH',
      fitMode: 'subject',
      cue: 'CHEST-TO-CHEST · CLOSE EYES · TOUCH FOREHEADS GENTLY',
      viewBox: '0 0 360 480',
      svg: `
        <!-- Left Subject (facing right) -->
        <ellipse cx="152" cy="112" rx="21" ry="26" transform="rotate(10 152 112)"/>
        <path d="M140 138 L142 152"/>
        <path d="M104 168 Q138 152 162 166 L156 286 L108 286 Z"/>
        <path d="M162 166 L184 206 L170 232"/>
        <path d="M118 286 L116 420 M146 286 L148 420"/>
        <!-- Right Subject (facing left, foreheads touching at x~180) -->
        <ellipse cx="208" cy="112" rx="21" ry="26" transform="rotate(-10 208 112)"/>
        <path d="M220 138 L218 152"/>
        <path d="M198 166 Q222 152 256 168 L252 286 L204 286 Z"/>
        <path d="M198 166 L176 206 L190 232"/>
        <path d="M214 286 L212 420 M242 286 L244 420"/>
        <!-- Contact Alignment Tick -->
        <line x1="180" y1="86" x2="180" y2="112" stroke-dasharray="2 2" opacity="0.8"/>
      `
    },
    {
      id: 'duo-back-hug',
      code: '16',
      name: 'BACK HUG',
      fitMode: 'subject',
      cue: 'WRAP ARMS FROM BEHIND · MATCH HEAD TILT OR LOOK OUT',
      viewBox: '0 0 360 480',
      svg: `
        <!-- Rear Partner -->
        <ellipse cx="196" cy="88" rx="21" ry="26"/>
        <path d="M158 134 Q196 120 234 136 L226 246"/>
        <!-- Wrapping Arms Across Front Partner -->
        <path d="M158 134 L132 186 L182 208"/>
        <path d="M234 136 L236 194 L168 216"/>
        <path d="M214 246 L220 334 L224 422 M186 246 L190 334 L192 422"/>
        <!-- Front Partner -->
        <ellipse cx="164" cy="114" rx="20" ry="25"/>
        <path d="M134 154 Q164 142 192 156 L186 254 Q164 260 140 254 Z"/>
        <path d="M148 254 L144 338 L142 422 M176 254 L174 338 L172 422"/>
      `
    },
    {
      id: 'duo-walk-hand-hold',
      code: '17',
      name: 'WALK HAND-HOLD',
      fitMode: 'subject',
      cue: 'MATCH STRIDE PACE · LACE FINGERS · GLANCE SIDEWAYS',
      viewBox: '0 0 360 480',
      svg: `
        <!-- Left Subject -->
        <ellipse cx="128" cy="96" rx="20" ry="25"/>
        <path d="M98 144 Q128 132 158 144 L152 242 Q128 246 104 242 Z"/>
        <path d="M98 144 L86 202 L92 252"/>
        <path d="M158 144 L172 204 L180 246"/>
        <path d="M114 242 L104 330 L96 416"/>
        <path d="M142 242 L152 328 L162 412"/>
        <!-- Right Subject -->
        <ellipse cx="232" cy="90" rx="20" ry="25"/>
        <path d="M200 138 Q232 126 264 138 L256 238 Q232 242 208 238 Z"/>
        <path d="M264 138 L276 198 L270 250"/>
        <path d="M200 138 L188 202 L180 246"/>
        <path d="M218 238 L208 328 L198 414"/>
        <path d="M246 238 L256 330 L264 418"/>
        <!-- Hand-Hold Anchor -->
        <circle cx="180" cy="246" r="5"/>
      `
    },
    {
      id: 'duo-follow-me-pov',
      code: '18',
      name: 'FOLLOW-ME POV',
      fitMode: 'subject',
      cue: 'LEAD SUBJECT WALKS AHEAD · REACH HAND BACK TOWARD LENS',
      viewBox: '0 0 360 480',
      svg: `
        <!-- Lead Subject (further ahead, looking back) -->
        <ellipse cx="164" cy="108" rx="18" ry="23"/>
        <path d="M134 150 Q164 138 194 150 L188 238 Q164 242 140 238 Z"/>
        <path d="M134 150 L124 198 L128 240"/>
        <path d="M148 238 L142 320 L138 394"/>
        <path d="M180 238 L188 318 L196 388"/>
        <!-- Reaching Back Arm & Foreground Hand Toward Lens -->
        <path d="M194 150 L214 218 L232 292"/>
        <circle cx="236" cy="306" r="11"/>
        <!-- POV Photographer Arm Entering Bottom Right -->
        <path d="M276 446 L242 318" stroke-dasharray="3 3" opacity="0.7"/>
      `
    },
    {
      id: 'duo-shoulder-lean',
      code: '19',
      name: 'SHOULDER LEAN',
      fitMode: 'subject',
      cue: 'SIT CLOSE · NESTLE HEAD ON PARTNER SHOULDER · SOFT HANDS',
      viewBox: '0 0 360 480',
      svg: `
        <!-- Seated Baseline -->
        <line x1="62" y1="312" x2="298" y2="312" stroke-dasharray="4 4" opacity="0.5"/>
        <!-- Anchor Partner (upright) -->
        <ellipse cx="144" cy="116" rx="21" ry="26"/>
        <path d="M106 164 Q144 150 180 164 L174 282 L112 282 Z"/>
        <path d="M106 164 L92 224 L118 274"/>
        <path d="M122 282 L118 352 L116 418 M160 282 L158 352 L156 418"/>
        <!-- Leaning Partner (head on shoulder at x~180, y~164) -->
        <ellipse cx="204" cy="144" rx="20" ry="25" transform="rotate(-22 204 144)"/>
        <path d="M184 182 Q216 168 250 184 L244 284 L184 284 Z"/>
        <path d="M250 184 L264 238 L242 280"/>
        <path d="M184 182 L166 232 L182 272"/>
        <path d="M196 284 L194 352 L192 418 M232 284 L236 352 L240 418"/>
      `
    },
    {
      id: 'duo-v-formation',
      code: '20',
      name: 'V-FORMATION',
      fitMode: 'subject',
      cue: 'ANCHOR BACKS TOGETHER OR STAGGER OUTWARD AT 45°',
      viewBox: '0 0 360 480',
      svg: `
        <!-- V-Angle Guide -->
        <path d="M104 82 L180 264 L256 82" stroke-dasharray="3 4" opacity="0.45"/>
        <!-- Left Subject (tilted outward left) -->
        <ellipse cx="136" cy="98" rx="20" ry="25" transform="rotate(-8 136 98)"/>
        <path d="M110 144 Q142 132 172 148 L174 246 L124 244 Z"/>
        <path d="M110 144 L94 202 L114 238"/>
        <path d="M134 244 L124 332 L114 420 M162 246 L160 332 L158 420"/>
        <!-- Right Subject (tilted outward right) -->
        <ellipse cx="224" cy="98" rx="20" ry="25" transform="rotate(8 224 98)"/>
        <path d="M188 148 Q218 132 250 144 L236 244 L186 246 Z"/>
        <path d="M250 144 L266 202 L246 238"/>
        <path d="M198 246 L200 332 L202 420 M226 244 L236 332 L246 420"/>
      `
    },
    {
      id: 'duo-dip-spin',
      code: '21',
      name: 'DIP / SPIN',
      fitMode: 'subject',
      cue: 'LOCK WAIST SUPPORT · ARCH BACK LINE · EXTEND FREE ARM',
      viewBox: '0 0 360 480',
      svg: `
        <!-- Anchor Partner (braced wide stance) -->
        <ellipse cx="132" cy="110" rx="20" ry="25"/>
        <path d="M104 156 Q138 144 168 160 L160 256 L112 256 Z"/>
        <!-- Support Arm Around Waist -->
        <path d="M168 160 L204 208 L224 222"/>
        <path d="M122 256 L104 340 L92 424 M150 256 L166 340 L176 424"/>
        <!-- Dipped Partner (arched diagonal) -->
        <ellipse cx="268" cy="194" rx="19" ry="24" transform="rotate(42 268 194)"/>
        <path d="M242 214 Q212 198 184 228 L166 284 L216 292 Z"/>
        <!-- Extended Free Arm -->
        <path d="M242 214 L296 174 L318 144"/>
        <!-- Dipped Partner Legs -->
        <path d="M192 288 L224 352 L252 418"/>
        <path d="M174 286 L184 354 L196 422"/>
      `
    }
  ],

  SCENERY: [
    {
      id: 'scenery-thirds-grid',
      code: '22',
      name: 'THIRDS GRID',
      fitMode: 'frame',
      cue: 'ALIGN SUBJECT ON INTERSECTION NODES · BALANCE WEIGHT',
      viewBox: '0 0 300 400',
      svg: `
        <line x1="100" y1="0" x2="100" y2="400"/>
        <line x1="200" y1="0" x2="200" y2="400"/>
        <line x1="0" y1="133.33" x2="300" y2="133.33"/>
        <line x1="0" y1="266.67" x2="300" y2="266.67"/>
        <!-- 4 Intersection Crosshairs -->
        <path d="M92 133.33 H108 M100 125.33 V141.33"/>
        <path d="M192 133.33 H208 M200 125.33 V141.33"/>
        <path d="M92 266.67 H108 M100 258.67 V274.67"/>
        <path d="M192 266.67 H208 M200 258.67 V274.67"/>
      `
    },
    {
      id: 'scenery-low-horizon',
      code: '23',
      name: 'LOW HORIZON',
      fitMode: 'frame',
      cue: 'DROP HORIZON TO LOWER 1/3 · EMPHASIZE SKY & NEGATIVE SPACE',
      viewBox: '0 0 300 400',
      svg: `
        <line x1="0" y1="266.67" x2="300" y2="266.67"/>
        <line x1="150" y1="256" x2="150" y2="277"/>
        <path d="M12 266.67 L22 260 M288 266.67 L278 260" opacity="0.7"/>
        <line x1="0" y1="133.33" x2="300" y2="133.33" stroke-dasharray="3 5" opacity="0.35"/>
      `
    },
    {
      id: 'scenery-high-horizon',
      code: '24',
      name: 'HIGH HORIZON',
      fitMode: 'frame',
      cue: 'RAISE HORIZON TO UPPER 1/3 · FEATURE FOREGROUND TEXTURE',
      viewBox: '0 0 300 400',
      svg: `
        <line x1="0" y1="133.33" x2="300" y2="133.33"/>
        <line x1="150" y1="123" x2="150" y2="144"/>
        <path d="M12 133.33 L22 140 M288 133.33 L278 140" opacity="0.7"/>
        <line x1="0" y1="266.67" x2="300" y2="266.67" stroke-dasharray="3 5" opacity="0.35"/>
      `
    },
    {
      id: 'scenery-symmetry',
      code: '25',
      name: 'SYMMETRY 50/50',
      fitMode: 'frame',
      cue: 'CENTER AXIS DEAD-ON · VERIFY 0.0° HORIZON LEVEL',
      viewBox: '0 0 300 400',
      svg: `
        <line x1="150" y1="0" x2="150" y2="400"/>
        <line x1="0" y1="200" x2="300" y2="200"/>
        <!-- Precision Center Reticle -->
        <circle cx="150" cy="200" r="18" stroke-dasharray="3 3" opacity="0.75"/>
        <path d="M138 200 H162 M150 188 V212"/>
        <!-- Edge Quarter Ticks -->
        <path d="M75 0 V10 M225 0 V10 M75 390 V400 M225 390 V400" opacity="0.6"/>
        <path d="M0 100 H10 M0 300 H10 M290 100 H300 M290 300 H300" opacity="0.6"/>
      `
    },
    {
      id: 'scenery-leading-lines',
      code: '26',
      name: 'LEADING LINES',
      fitMode: 'frame',
      cue: 'ANCHOR DIAGONALS IN LOWER CORNERS TOWARD VANISHING POINT',
      viewBox: '0 0 300 400',
      svg: `
        <line x1="0" y1="400" x2="150" y2="160"/>
        <line x1="300" y1="400" x2="150" y2="160"/>
        <line x1="0" y1="300" x2="150" y2="160" stroke-dasharray="3 4" opacity="0.55"/>
        <line x1="300" y1="300" x2="150" y2="160" stroke-dasharray="3 4" opacity="0.55"/>
        <line x1="0" y1="160" x2="300" y2="160" stroke-dasharray="3 4" opacity="0.45"/>
        <!-- Vanishing Point Target -->
        <circle cx="150" cy="160" r="8"/>
        <path d="M136 160 H164 M150 146 V174"/>
      `
    },
    {
      id: 'scenery-s-curve-path',
      code: '27',
      name: 'S-CURVE PATH',
      fitMode: 'frame',
      cue: 'SWEEP ROAD OR SHORELINE THROUGH S-AXIS ACROSS DEPTH',
      viewBox: '0 0 300 400',
      svg: `
        <path d="M90 400 C30 315 245 265 180 190 C125 125 225 70 165 12"/>
        <path d="M132 400 C74 322 272 268 202 190 C148 128 240 72 174 12" stroke-dasharray="3 4" opacity="0.5"/>
        <circle cx="165" cy="12" r="4" opacity="0.7"/>
      `
    },
    {
      id: 'scenery-golden-spiral',
      code: '28',
      name: 'GOLDEN SPIRAL',
      fitMode: 'frame',
      cue: 'PLACE FOCAL ANCHOR AT SPIRAL EYE · ROT/FLIP AS NEEDED',
      viewBox: '0 0 300 485',
      svg: `
        <!-- Golden Ratio Subdivision Grid (300 x 485.4) -->
        <rect x="0.5" y="0.5" width="299" height="484" opacity="0.45"/>
        <line x1="0" y1="300" x2="300" y2="300" opacity="0.4"/>
        <line x1="185.4" y1="300" x2="185.4" y2="485" opacity="0.4"/>
        <line x1="0" y1="370.8" x2="185.4" y2="370.8" opacity="0.4"/>
        <line x1="70.8" y1="300" x2="70.8" y2="370.8" opacity="0.4"/>
        <!-- True Quarter-Circle Fibonacci Spiral -->
        <path d="M 0 0 A 300 300 0 0 1 300 300 A 185.4 185.4 0 0 1 114.6 485.4 A 114.6 114.6 0 0 1 0 370.8 A 70.8 70.8 0 0 1 70.8 300 A 43.8 43.8 0 0 1 114.6 343.8 A 27 27 0 0 1 87.6 370.8 A 16.8 16.8 0 0 1 70.8 354"/>
        <circle cx="84" cy="346" r="4" opacity="0.85"/>
      `
    },
    {
      id: 'scenery-depth-zones',
      code: '29',
      name: 'DEPTH ZONES',
      fitMode: 'frame',
      cue: 'LAYER FOREGROUND · MIDGROUND SUBJECT · DISTANT HORIZON',
      viewBox: '0 0 300 400',
      svg: `
        <!-- Strata Dividers -->
        <line x1="0" y1="120" x2="300" y2="120" stroke-dasharray="4 4"/>
        <line x1="0" y1="270" x2="300" y2="270" stroke-dasharray="4 4"/>
        <!-- Minimal Zone Ticks & Depth Markers -->
        <path d="M12 60 H26 M12 195 H26 M12 335 H26"/>
        <path d="M274 60 H288 M274 195 H288 M274 335 H288"/>
        <text x="34" y="64" fill="currentColor" stroke="none" font-family="monospace" font-size="10" letter-spacing="2">BG</text>
        <text x="34" y="199" fill="currentColor" stroke="none" font-family="monospace" font-size="10" letter-spacing="2">MG</text>
        <text x="34" y="339" fill="currentColor" stroke="none" font-family="monospace" font-size="10" letter-spacing="2">FG</text>
      `
    },
    {
      id: 'scenery-inner-frame',
      code: '30',
      name: 'INNER FRAME',
      fitMode: 'frame',
      cue: 'USE ARCH · DOORWAY · FOLIAGE TO BRACKET MAIN SUBJECT',
      viewBox: '0 0 300 400',
      svg: `
        <!-- Architectural Archway + Inner Border -->
        <rect x="28" y="28" width="244" height="344" stroke-dasharray="3 4" opacity="0.5"/>
        <path d="M56 372 V148 A94 94 0 0 1 244 148 V372"/>
        <!-- Center Anchor -->
        <path d="M142 200 H158 M150 192 V208" opacity="0.7"/>
      `
    },
    {
      id: 'scenery-cine-239',
      code: '31',
      name: '2.39:1 CINE',
      fitMode: 'frame',
      cue: 'COMPOSE ACTION STRICTLY INSIDE ANAMORPHIC CROP BARS',
      viewBox: '0 0 300 400',
      svg: `
        <!-- 2.39:1 Safe Zone Centered Inside 3:4 Frame (300 x 125.5) -->
        <line x1="0" y1="137.25" x2="300" y2="137.25"/>
        <line x1="0" y1="262.75" x2="300" y2="262.75"/>
        <!-- Corner Cine Ticks -->
        <path d="M14 152 V137.25 H28 M272 137.25 H286 V152"/>
        <path d="M14 248 V262.75 H28 M272 262.75 H286 V248"/>
        <line x1="150" y1="192" x2="150" y2="208" opacity="0.65"/>
        <line x1="142" y1="200" x2="158" y2="200" opacity="0.65"/>
      `
    }
  ],

  GHOST: [
    {
      id: 'ghost-reference',
      code: 'GH',
      name: 'GHOST REF',
      fitMode: 'subject',
      cue: 'IMPORT REFERENCE IMAGE · TOGGLE EDGE OUTLINE TO TRACE CONTOURS',
      viewBox: '0 0 300 400',
      svg: ''
    }
  ]
};
