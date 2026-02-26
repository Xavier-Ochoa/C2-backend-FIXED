import express from 'express'
import cors from 'cors'
import authRoutes    from './routes/auth_routes.js'
import clienteRoutes from './routes/cliente_routes.js'
import vehiculoRoutes from './routes/vehiculo_routes.js'
import reservaRoutes  from './routes/reserva_routes.js'

const app = express()

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}))
app.options('*', cors())

app.use(express.json())

app.get('/', (req, res) => res.send('🚗 API - Sistema de Gestión de Renta de Carros'))

app.use('/api/auth',      authRoutes)
app.use('/api/clientes',  clienteRoutes)
app.use('/api/vehiculos', vehiculoRoutes)
app.use('/api/reservas',  reservaRoutes)

app.use((req, res) => res.status(404).json({ success: false, message: 'Endpoint no encontrado - 404' }))
app.use((err, req, res, next) => res.status(500).json({ success: false, message: 'Error interno del servidor' }))

export default app
