import './style.css'

const counterValue = document.querySelector('.counter-value')
const counterButton = document.querySelector('.counter')
let count = 0

counterButton.addEventListener('click', () => {
  count += 1
  counterValue.textContent = count
})
