import express from 'express'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'


import { User, Room, Request } from './db.js'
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



console.log('=== UserModel ===')
console.log('findById(1):', User.findById(1))
console.log("findByLogin('ivan'):", User.findByLogin('ivan'))
console.log('findAll().length:', User.findAll().length)
console.log('count():', User.count())
console.log("exists('ivan'):", User.exists('ivan'))
console.log("exists('ghost'):", User.exists('ghost'))

console.log('=== RoomModel ===')
console.log('findAll().length:', Room.findAll().length)
console.log('findById(1):', Room.findById(1))
console.log("findByType('Аудитория'):", Room.findByType('Аудитория'))
console.log('count():', Room.count())

console.log('=== RequestModel ===')
console.log('findById(1):', Request.findById(1))
console.log('findByUser(1):', Request.findByUser(1))
console.log('findAllDetailed():', Request.findAllDetailed())
console.log('count():', Request.count())



app.listen(PORT, () => {
  console.log(`Сервер: http://localhost:${PORT}`)
})