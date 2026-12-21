const file = 'AmberClient-Setup.exe'
const owner = 'mlodyTosiek7'
const repo = 'amber-client-site'
const url = owner.startsWith('__') ? '' : `https://github.com/${owner}/${repo}/releases/latest/download/${file}`
if (url) for (const a of document.querySelectorAll('[data-download]')) a.href = url

const sky = document.getElementById('sky')
const draw = () => {
  const box = sky.parentElement.getBoundingClientRect()
  art.scene(sky, 320 * box.height / Math.max(1, box.width))
}
draw()
addEventListener('resize', () => requestAnimationFrame(draw))
