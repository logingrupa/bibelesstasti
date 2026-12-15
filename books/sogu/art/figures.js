import { place, repeat } from './drawing.js'
import { head } from './faces.js'
export const clasp = `<ellipse fill="#25182e" opacity=".58" cx="4" cy="7" rx="33" ry="35" stroke="none"/>
<circle r="32" fill="url(#gold)"/><circle r="24" fill="#502135"/>
<circle r="20" stroke="#fdad50" stroke-dasharray="1 5" fill="none" stroke-width="2.6"/>
<path fill="url(#gold)" d="M-14 3Q-15-6 0-17Q16-9 13 3Q10 14 0 16Q-13 12-14 3Z"/>
<path fill="#fffac4" stroke="none" d="M-10 2Q-10-6 0-13L-4 0Z"/>`

export function mantle([cloth, shadow, trim, light]) {
  return `<path fill="${shadow}" d="M-59 46C-82 85-183 88-206 159Q-219 207-241 341L-211 333Q-203 498-295 749L-380 1110H298L225 749Q159 496 194 391L238 411Q221 307 216 199C213 101 151 115 73 55Z"/>
<path fill="${cloth}" stroke="none" d="M-162 123Q-58 52 128 90L179 131 114 319-164 329C-122 270-196 213-162 123Z"/>
<path fill="${shadow}" stroke="none" d="M-164 123Q-148 232 24 198Q-42 224-100 204Q-39 235 12 224Q-106 251-146 203Q-128 259-67 270Q-116 276-142 243L-110 303-163 321ZM-117 303Q45 265 120 148Q99 225-1 264Q66 245 111 209L64 291Z"/>
<path fill="${light}" stroke="none" d="M-151 137Q-89 208 32 181Q-95 221-151 137ZM-116 228Q-58 258 7 228Q-43 269-116 228ZM-146 253Q-134 276-80 285L-121 289Z"/>
<path fill="url(#etched)" stroke="none" d="M-151 180Q-101 232-24 212Q-103 228-149 210ZM-89 289Q36 256 108 184L98 241 6 302Z"/>
<path fill="${cloth}" d="M-76 56Q-104 82-168 99Q-84 183-16 171Q61 152 142 91L91 47Q35 118-76 56Z"/>
<path fill="${shadow}" stroke="none" d="M-146 103C-51 108-64 70-32 89L56 80 82 66Q53 122-37 135Z"/>
<path fill="${trim}" d="M-157 98C-92 133 20 131 113 68L118 82C60 123-59 178-157 98Z"/>
<path fill="none" stroke="${shadow}" stroke-width="2.4" stroke-dasharray="2 6" d="M-99 124Q-14 152 99 86"/>
<path fill="${cloth}" d="M-163 103C-251 123-215 267-277 394Q-244 384-229 421L-186 402Q-179 274-117 171Q-121 131-163 103Z"/>
<path fill="${shadow}" stroke="none" d="M-159 128Q-197 151-207 281Q-194 232-177 215Q-179 255-222 335Q-231 351-254 386Q-232 367-218 386L-189 348Q-176 233-133 162Z"/>
<path fill="${light}" stroke="none" d="M-229 274Q-219 122-169 112Q-208 141-210 203L-187 157Q-218 241-229 274Z"/>
<path fill="${trim}" d="M-211 375C-177 291-172 203-129 148L-119 166Q-164 244-185 391Z"/>
<path fill="${cloth}" d="M116 73Q185 86 208 132C251 218 192 306 264 481Q233 461 189 484L143 511C102 385 114 251 90 207Z"/>
<path fill="${shadow}" stroke="none" d="M128 97C207 132 147 272 220 374Q199 302 209 235Q211 370 247 457L187 439C148 320 178 254 137 185Q154 237 135 335Q145 210 103 166Z"/>
<path fill="${light}" stroke="none" d="M127 83Q211 106 209 204Q198 157 170 135L190 172Q158 112 127 111ZM163 225Q165 370 210 419Q172 396 163 339L155 370Z"/>
<path fill="url(#etched)" stroke="none" d="M209 231Q196 355 242 439Q203 402 193 292ZM-215 222Q-203 173-170 146L-213 285Z"/>
<path fill="${trim}" d="M-65 311Q68 246 100 109L124 114Q85 266-31 317Z"/>
<path d="M-210 161Q-188 107-162 113M-157 98Q-100 149-57 146M-141 218Q-112 267-52 269M141 93Q193 109 205 156M-55 289Q39 243 78 151M132 183Q169 246 143 363" fill="none" stroke="#ffe5ab" stroke-width="2.8"/>
<path stroke="${shadow}" fill="none" stroke-width="3" stroke-dasharray="5 6" d="M-23 298Q64 242 103 148M-193 362Q-164 222-128 162"/>
<path fill="${cloth}" d="M-162 337Q-55 350 109 317Q98 521 176 726L234 1100H-316L-245 748Q-163 537-162 337Z"/>
<path fill="${shadow}" stroke="none" d="M-145 355Q-111 371-160 540Q-110 480-85 377L-93 459Q-51 387-65 355ZM65 338C55 403-31 454-23 601Q-8 502 64 411L63 473Q95 420 87 346Z"/>
<path fill="${light}" stroke="none" d="M-64 506Q-29 456-32 358L-10 358Q-9 420-64 506ZM-154 454L-157 365-141 361Z"/>
<path fill="#372334" d="M-176 300Q-27 323 117 281L117 337Q-31 383-176 351Z"/>
<path fill="none" stroke="url(#gold)" stroke-width="5" d="M-167 310Q-30 332 108 293M-166 343Q-26 369 108 329"/>
<path stroke="#b86948" stroke-dasharray="3 7" stroke-width="2.3" fill="none" d="M-168 316Q-30 340 112 300M-165 335Q-30 361 110 321"/>
<path fill="url(#gold)" d="M-77 331-37 295 1 330-34 365Z"/>
<path fill="${shadow}" d="M-60 331-37 310-15 330-35 351Z"/>
${place(clasp, 97, 127)}`
}

export function crowd(count, left, top, scale = 1) {
  return repeat(count, (index) =>
    place(
      `<path fill="#301a2e" d="M-28 44L-22 21Q-31 41-36 32L-30-10Q-29-19-12-24L-16-43Q-3-69 14-50L11-26Q27-21 27-9L31 28Q31 39 22 28L19 19 28 43 15 41 22 80 7 80 0 42-13 80-24 78-14 40Z"/>
<path fill="${index % 2 ? '#b54633' : '#755169'}" stroke="none" d="M-30-4Q-27-23-12-21Q0-8 16-17Q-1-2-22-9L-32 19ZM-16 17L16 12Q18 29 24 37Q8 33 4 22Q1 37-19 38Z"/>
<path fill="#ed9551" stroke-width="2" d="M-20-43Q-13-69 7-59L17-50Q16-33 38-25Q9-26 5-44Q-9-53-20-43Z"/>
<path fill="#a75236" stroke="none" d="M-16-42L-5-46-10-41-8-35-20-35ZM-30 4L-25 1-32 28ZM20 2Q29 2 28 25Z"/>
<path fill="none" stroke="#ffca77" stroke-width="2" d="M-18-51Q-10-63 2-60M-24-11Q-17-20-8-16M-17 10Q-4 13 14 6M-18 45L-22 64M-17-39L-14-40M-7-31L1-36"/>`,
      left + index * scale * 53,
      top + Math.sin(index * 7) * 17,
      scale * (1 + (index % 3) * 0.15),
    ),
  )
}

export function walker(cloth, arm) {
  return `<g stroke-width="3">
<path fill="#ba633e" d="M-19 83L11 84Q6 106-11 124L-9 152-33 150-29 142-24 139Q-38 119-19 83ZM6 92L23 84Q25 108 39 127L60 136 59 150 34 146Z"/>
<path d="M-11 137L-9 151Q-33 156-47 153Q-45 145-24 141ZM38 132Q45 125 59 136L66 149Q63 159 36 144Z"/>
<path fill="${cloth}" d="M-30 43C-42 12-27 4-6-10Q37-8 33 23L25 44Q30 76 48 98Q31 111 2 99Q-29 115-51 108Q-40 92-30 43Z"/>
<path fill="#381e39" opacity=".66" stroke="none" d="M-31 13Q-18 25 14 26L-8 30Q17 36 30 18L15 41-24 45Q-17 33-31 13ZM-25 51Q-23 71-44 105Q-16 94-8 60L-10 95Q8 79 5 54Q19 89 39 98L21 48Z"/>
<path fill="#e2a247" d="M-29 43Q0 45 25 37L26 46Q-12 55-29 52Z"/>
<path fill="none" stroke="#ffd28a" stroke-width="1.6" d="M-31 16Q-13 28 13 14M-45 104Q-22 107 1 94Q29 104 42 95M-20 56Q-21 73-36 90M-26 111L-26 123M19 110L35 132M-31 144L-25 151M43 136L51 146"/>
<path fill="#e68d53" d="M-14-19 7-17 11-2-9 11-23 4Z"/>
${place(head('servant', ['#dc9853', '#70323a', '#ffe8a6', '#f6bd6d']), -6, -28, 0.24)}
<path fill="url(#skin)" d="${arm}"/><path fill="${cloth}" d="M-2 4Q19-8 24 11L27 24Q16 32-1 29Q-9 15-2 4Z"/><path fill="none" stroke="#f8ac63" stroke-width="2" d="M2 24Q18 24 24 19M-3 12Q3 3 12 4M-21 121-10 119M-21 127-9 127M35 134 45 131"/>
</g>`
}
