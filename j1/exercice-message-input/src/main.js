import './message-input-natif.js'
import './message-input-lit.js'

// The parent listens to message-send and decides what to do with the message:
// here, add it to the list. The component does not know about this list.
const list = document.querySelector('#messages')

document.addEventListener('message-send', (e) => {
  const li = document.createElement('li')
  li.textContent = `${e.target.localName} : ${e.detail.text}`
  list.append(li)
})
