export function journeyLegs({ geography, panels }) {
  const names = new Map(geography.locations.map((place) => [place.key, place.name]))
  return (geography.routes ?? []).map((route) => ({
    ...route,
    label: names.get(route.from) + ' → ' + names.get(route.to),
    reference: panels[route.verseNumber - 1].reference,
  }))
}

export function dismissRoute(dialog) {
  const note = dialog.querySelector('.route-note:not([hidden])')
  if (!note) return false
  note.hidden = true
  dialog.querySelector('.route-arrow[aria-expanded=true]')?.setAttribute('aria-expanded', 'false')
  return true
}

function showRoute(land, arrow, leg) {
  const note = land.querySelector('.route-note')
  if (arrow.ariaExpanded === 'true') return
  dismissRoute(land)
  note.querySelector('strong').textContent = leg.label
  note.querySelector('b').textContent = leg.reference
  note.querySelector('p').textContent = leg.note
  const area = land.getBoundingClientRect()
  const anchor = arrow.getBoundingClientRect()
  note.classList.toggle('above', anchor.top + anchor.height / 2 > area.top + area.height / 2)
  const margin = Math.min(180, area.width / 2)
  note.style.left =
    Math.max(margin, Math.min(area.width - margin, anchor.left + anchor.width / 2 - area.left)) + 'px'
  arrow.setAttribute('aria-expanded', 'true')
  note.hidden = false
}

export function addRouteNote(land) {
  const note = document.createElement('aside')
  note.hidden = true
  note.className = 'route-note'
  note.setAttribute('role', 'status')
  note.innerHTML =
    '<strong></strong><p></p><small><b></b> · Ceļš zīmēts aptuveni</small><button aria-label="Aizvērt skaidrojumu">×</button>'
  land.append(note)
  const dialog = land.closest('dialog')
  dialog.addEventListener(
    'click',
    ({ target }) => {
      if (!target.closest('.route-arrow,.route-hit,.route-note') || target.closest('.route-note button'))
        dismissRoute(dialog)
    },
    true,
  )
}

export function addDirection(land, layer, line, leg, index) {
  const hit = line.cloneNode(false)
  hit.removeAttribute('data-leg')
  hit.setAttribute('class', 'route-hit')
  line.parentNode.append(hit)
  const arrow = document.createElement('button')
  arrow.className = 'route-arrow'
  arrow.dataset.leg = index
  arrow.setAttribute('aria-label', leg.label + ' · ' + leg.reference)
  arrow.setAttribute('aria-expanded', 'false')
  arrow.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 3L29 16 4 29 10 16Z"/></svg>'
  layer.append(arrow)
  const show = () => showRoute(land, arrow, leg)
  for (const target of [hit, arrow]) {
    target.onpointerenter = (event) => {
      if (event.pointerType === 'mouse' && !event.buttons) show()
    }
    target.onclick = (event) => {
      event.stopPropagation()
      show()
    }
  }
  return () => {
    hit.setAttribute('d', line.getAttribute('d'))
    const middle = line.getTotalLength() / 2
    const before = line.getPointAtLength(middle - 1)
    const after = line.getPointAtLength(middle + 1)
    const position = line.getPointAtLength(middle)
    const box = line.ownerSVGElement.viewBox.baseVal
    arrow.style.left = box.width ? (position.x / box.width) * 100 + '%' : position.x + 'px'
    arrow.style.top = box.height ? (position.y / box.height) * 100 + '%' : position.y + 'px'
    arrow.style.setProperty('--bearing', Math.atan2(after.y - before.y, after.x - before.x) + 'rad')
  }
}
