import { clasp } from '../../art/figures.js'
import { place } from '../../art/drawing.js'

export const jade = ['#14838a', '#18405a', '#ffbd4e', '#55d5bc']
const neck = `<path fill="url(#skin)" d="M-50 47L-56 106L-24 173L75 94L52 28Z"/>
<path fill="#9d4038" stroke="none" d="M-50 70L-51 108L-31 137Q-13 110 52 67L51 48Z"/>`

const tunic = `<path fill="#14838a" d="M-151 130L-59 90L-26 157L71 80L157 119L139 280L177 724H-196L-149 304Z"/>
<path fill="#18405a" stroke="none" d="M-147 137Q-107 224-62 275L-119 246L-87 291L-145 265ZM144 137Q109 267-13 286L31 294L-123 349L-64 348L-135 390L146 364L125 252L69 283L125 212L110 214Z"/>
<path fill="#55d5bc" stroke="none" d="M-146 141L-75 111L-124 158L-125 145L-145 184ZM-116 151L-42 224L-30 211L-39 242ZM26 168L113 106L85 145L93 143L-7 214Z"/>
<path fill="#f3a332" d="M-64 87L-28 160L69 73L89 86L-34 195L-85 98Z"/>
<path fill="#752b36" d="M-155 323Q-34 351 151 294L155 343Q-12 403-162 369Z"/>
<path fill="none" stroke="#ffdb75" stroke-width="4" d="M-153 336Q-30 364 149 305M-157 359Q-34 387 152 331M-76 100L-33 181L77 83"/>`
const down = `<path fill="url(#skin)" d="M148 219L163 384L154 509L216 510L235 369L211 202Z"/>
<path fill="#a34a40" stroke="none" d="M156 259L208 235L220 281L186 301L177 371L162 467Z"/>
<path fill="#14838a" d="M120 105Q207 116 232 267L146 289L122 192"/>
<path fill="#18405a" stroke="none" d="M129 148L170 229L157 183L194 263L151 273Z"/>
<path fill="#55d5bc" stroke="none" d="M130 112Q197 135 216 218L183 166L182 182Z"/>
<path fill="none" stroke="#ffda71" stroke-width="5" d="M146 276L226 254"/>`
export function shirt(gesture) {
  const freeRight = gesture !== 'ask' && gesture !== 'gift' && gesture !== 'signal'
  const freeLeft = !gesture || gesture === 'ask'
  return neck + tunic + (freeRight ? place(down, 0, 9, 1, -1) : '') + (freeLeft ? down : '')
}

function hanging([cloth, shadow, trim, light]) {
  return `<path fill="${cloth}" d="M113 88Q203 98 218 212L266 456L161 501Q113 322 117 197"/>
 <path fill="${shadow}" stroke="none" d="M133 132L190 302L157 238Q189 367 243 421L170 466Q128 327 133 132Z"/>
 <path fill="${light}" stroke="none" d="M130 101Q199 111 210 214L181 157L188 186Z"/>
 <path stroke="${trim}" stroke-width="7" d="M158 475L257 437"/>`
}

export function robe(colors, active = false) {
  const [cloth, shadow, trim, light] = colors
  const folds = `<path fill="${cloth}" d="M-65 61L-161 112L-144 334L-233 826H235L145 317L156 97L70 57Z"/>
 <path fill="${shadow}" stroke="none" d="M-146 137Q-57 234 95 167Q-49 256-146 137ZM-141 186Q-46 266 71 221L8 262Q-91 286-141 186ZM-135 249Q-62 303 23 272L-13 314L-135 323ZM-140 349L20 339L-52 415L-47 375L-160 514Z"/>
 <path fill="${light}" stroke="none" d="M-109 161Q-25 210 66 170L29 189Q-51 208-109 161ZM-109 231Q-49 265 15 244Q-49 285-109 231Z"/>
 <path fill="${cloth}" d="M-74 60L-161 106Q-41 239 138 88L77 52Q1 126-74 60Z"/>
 <path fill="${trim}" d="M-153 104Q-51 187 121 77L127 87Q-41 207-153 104Z"/>
 <path fill="${trim}" d="M129 89Q88 272-35 325L-77 321Q74 240 103 104Z"/>
 <path fill="none" stroke="${shadow}" stroke-width="3" stroke-dasharray="4 7" d="M115 103Q67 261-44 313"/>
 <path fill="${shadow}" d="M-151 305Q-26 334 150 295L154 344Q-18 387-154 349Z"/>
 <path fill="none" stroke="${trim}" d="M-142 318Q-22 346 139 310M-142 339Q-22 365 139 333"/>`
  const sleeve = hanging(colors)
  return neck + folds + sleeve + (active ? '' : place(sleeve, 0, 12, 1, -1)) + place(clasp, 136, 113, 0.9)
}
