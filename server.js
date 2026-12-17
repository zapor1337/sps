import express from 'express'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'


import { Request } from './db.js'
const __dirname = dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = 3000

app.use(express.urlencoded({ extended: true }))

app.use(express.static(join(__dirname, 'public')))

app.set('view engine', 'ejs')
app.set('views', join(__dirname, 'views'))
app.use(express.static('public'))

app.get('/', (req, res) => {
  res.send('Конференции.РФ')
})


app.get('/about', (req, res) => {
  res.send('<h1>О портале</h1><p>Конференции.РФ</p>')
})

app.get('/contact', (req, res) => {
  res.send('Контакты: admin@conf.ru')
})

app.get('/help', (req, res) => {
  res.send('think about man admin@conf.ru')
})

app.get('/rooms', (req, res) => {
  res.send('Список помещений')
})

app.get('/register', (req, res) => {
  res.render('auth', { mode: 'register', form: {}, errors: [] })
})



app.post('/register', (req, res) => {
  res.send(`Пользователь ${req.body.login} зарегистрирован`)
})

app.get('/login', (req, res) => {
  res.render('login', { title: 'Вход в систему' })
})

app.post('/login', (req,res) => {
  res.send(`Пользователь ${req.body.login} вошел в систему`)
})



app.get('/dashboard', (req, res) => {
  res.render('dashboard', {
    title: 'Мои заявки',
    user: { fio: 'Иванов Иван' },
    requests: [
      { room_name: 'Аудитория №1', status: 'Новая' },
      { room_name: 'Коворкинг', status: 'Завершено' }
    ]
  })
})



// Создать заявку
const newRequest = Request.create({
  userId: 1,
  roomId: 2,
  dateStart: '2027-04-10',
  payment: 'При очном посещении'
})
console.log('Создана заявка:', newRequest)

// Обновить статус
const result = Request.updateStatus(newRequest.id, 'Мероприятие назначено')
console.log('Обновлено строк:', result.changes)

// Проверить
console.log('После обновления:', Request.findById(newRequest.id))

app.listen(PORT, () => {
  console.log(`Сервер: http://localhost:${PORT}`)
})