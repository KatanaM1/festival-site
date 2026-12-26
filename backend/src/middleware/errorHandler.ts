import { Request, Response, NextFunction } from 'express'
import { ZodError } from 'zod'
import { Prisma } from '@prisma/client'
import { AppError } from '../utils/AppError'

export function errorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (res.headersSent) return next(err)

  if (err instanceof AppError) {
    return res.status(err.status).json({ error: err.message, code: err.code })
  }

  if (err instanceof ZodError) {
    const message = err.issues
      .map((issue) => `${issue.path.join('.') || 'body'}: ${issue.message}`)
      .join('; ')
    return res.status(400).json({ error: message, code: 'VALIDATION_ERROR' })
  }

  if (err instanceof SyntaxError && 'body' in err) {
    return res
      .status(400)
      .json({ error: 'Некорректный JSON в теле запроса', code: 'INVALID_JSON' })
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2011') {
      return res
        .status(400)
        .json({ error: 'Не заполнено обязательное поле', code: 'MISSING_FIELD' })
    }
    if (err.code === 'P2025') {
      return res.status(404).json({ error: 'Запись не найдена', code: 'NOT_FOUND' })
    }
    if (err.code === 'P2002') {
      return res
        .status(409)
        .json({ error: 'Запись уже существует', code: 'CONFLICT' })
    }
    return res.status(400).json({ error: 'Ошибка базы данных', code: err.code })
  }

  console.error('Unhandled error:', {
    method: req.method,
    path: req.path,
    err,
  })

  return res
    .status(500)
    .json({ error: 'Внутренняя ошибка сервера', code: 'INTERNAL_ERROR' })
}