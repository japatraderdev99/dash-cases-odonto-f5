import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import compression from 'compression'
import dotenv from 'dotenv'

import { errorHandler } from './middleware/errorHandler'
import { authMiddleware } from './middleware/auth'
import projectRoutes from './routes/projects'
import financialRoutes from './routes/financial'
import calculationRoutes from './routes/calculations'
import reportRoutes from './routes/reports'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(helmet())
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}))
app.use(compression())
app.use(morgan('combined'))
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() })
})

// API Routes
app.use('/api/v1/projects', authMiddleware, projectRoutes)
app.use('/api/v1/financial', authMiddleware, financialRoutes)
app.use('/api/v1/calculations', authMiddleware, calculationRoutes)
app.use('/api/v1/reports', authMiddleware, reportRoutes)

// Error handling
app.use(errorHandler)

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    success: false, 
    error: 'Route not found' 
  })
})

app.listen(PORT, () => {
  console.log(`🚀 API server running on port ${PORT}`)
  console.log(`📊 Financial Analysis SaaS API`)
})

