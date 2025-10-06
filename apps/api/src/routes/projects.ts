import { Router } from 'express'
import { prisma } from '@financial-saas/database'
import { CreateProjectSchema, UpdateProjectSchema } from '@financial-saas/shared'
import { AuthRequest } from '../middleware/auth'
import { createError } from '../middleware/errorHandler'

const router = Router()

// GET /api/v1/projects - Listar projetos do usuário
router.get('/', async (req: AuthRequest, res, next) => {
  try {
    const projects = await prisma.project.findMany({
      where: { userId: req.userId },
      include: {
        dreData: {
          orderBy: { year: 'desc' },
          take: 5
        },
        cashFlowData: {
          orderBy: { year: 'desc' },
          take: 5
        },
        calculations: {
          orderBy: { createdAt: 'desc' },
          take: 1
        },
        _count: {
          select: {
            dreData: true,
            cashFlowData: true,
            calculations: true
          }
        }
      },
      orderBy: { updatedAt: 'desc' }
    })

    res.json({
      success: true,
      data: projects
    })
  } catch (error) {
    next(error)
  }
})

// GET /api/v1/projects/:id - Obter projeto específico
router.get('/:id', async (req: AuthRequest, res, next) => {
  try {
    const { id } = req.params

    const project = await prisma.project.findFirst({
      where: { 
        id,
        userId: req.userId 
      },
      include: {
        dreData: {
          orderBy: [{ year: 'asc' }, { month: 'asc' }]
        },
        cashFlowData: {
          orderBy: [{ year: 'asc' }, { month: 'asc' }]
        },
        calculations: {
          orderBy: { createdAt: 'desc' }
        }
      }
    })

    if (!project) {
      throw createError('Projeto não encontrado', 404)
    }

    res.json({
      success: true,
      data: project
    })
  } catch (error) {
    next(error)
  }
})

// POST /api/v1/projects - Criar novo projeto
router.post('/', async (req: AuthRequest, res, next) => {
  try {
    const validatedData = CreateProjectSchema.parse(req.body)

    const project = await prisma.project.create({
      data: {
        ...validatedData,
        userId: req.userId!
      },
      include: {
        _count: {
          select: {
            dreData: true,
            cashFlowData: true,
            calculations: true
          }
        }
      }
    })

    res.status(201).json({
      success: true,
      data: project,
      message: 'Projeto criado com sucesso'
    })
  } catch (error) {
    next(error)
  }
})

// PUT /api/v1/projects/:id - Atualizar projeto
router.put('/:id', async (req: AuthRequest, res, next) => {
  try {
    const { id } = req.params
    const validatedData = UpdateProjectSchema.parse(req.body)

    // Verificar se o projeto pertence ao usuário
    const existingProject = await prisma.project.findFirst({
      where: { id, userId: req.userId }
    })

    if (!existingProject) {
      throw createError('Projeto não encontrado', 404)
    }

    const project = await prisma.project.update({
      where: { id },
      data: validatedData,
      include: {
        _count: {
          select: {
            dreData: true,
            cashFlowData: true,
            calculations: true
          }
        }
      }
    })

    res.json({
      success: true,
      data: project,
      message: 'Projeto atualizado com sucesso'
    })
  } catch (error) {
    next(error)
  }
})

// DELETE /api/v1/projects/:id - Deletar projeto
router.delete('/:id', async (req: AuthRequest, res, next) => {
  try {
    const { id } = req.params

    // Verificar se o projeto pertence ao usuário
    const existingProject = await prisma.project.findFirst({
      where: { id, userId: req.userId }
    })

    if (!existingProject) {
      throw createError('Projeto não encontrado', 404)
    }

    await prisma.project.delete({
      where: { id }
    })

    res.json({
      success: true,
      message: 'Projeto deletado com sucesso'
    })
  } catch (error) {
    next(error)
  }
})

export default router
