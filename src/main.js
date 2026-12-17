import 'bootstrap/dist/css/bootstrap.min.css'
import { Collapse } from 'bootstrap'
import './style.css'

// 手機版：點選導覽連結後自動收合選單
const menu = document.getElementById('nav')
document.querySelectorAll('#nav a').forEach((link) =>
  link.addEventListener('click', () => {
    if (menu.classList.contains('show')) Collapse.getOrCreateInstance(menu).hide()
  })
)

// 連絡表單：檢查欄位後顯示成功訊息（示範用，不會真的寄出）
// 若要收信，可把表單改接 Formspree 等表單服務
const form = document.getElementById('contactForm')
const ok = document.getElementById('formOk')
form.addEventListener('submit', (e) => {
  e.preventDefault()
  form.classList.add('was-validated')
  if (!form.checkValidity()) return
  form.reset()
  form.classList.remove('was-validated')
  ok.classList.remove('d-none')
})
