import express from 'express'
import type { ErrorRequestHandler, Response } from 'express'
import cors from 'cors'
import type { ApiError, ProductDetail } from '../types/api.ts'
import { banners, brands, campaigns, categories, productDetail, products } from './catalog.ts'

export const app = express()
app.disable('x-powered-by')
app.use(cors({ origin: /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/, methods: ['GET'] }))

const api = express.Router()
app.use('/api', api)

function missing(res: Response<ApiError>) {
  res.status(404).json({ code: 'not_found', message: 'We couldn’t find this item.' })
}

api.get('/health', (_req, res) => res.json({ ok: true, products: products.length }))
api.get('/banners', (_req, res) => res.json(banners))
api.get('/categories', (_req, res) => res.json(categories))
api.get('/brands', (_req, res) => res.json(brands))
api.get('/campaigns', (_req, res) => res.json(campaigns))

api.get('/categories/:slug', (req, res) => {
  const category = categories.find(item => item.slug === req.params.slug)
  return category ? res.json(category) : missing(res)
})

api.get('/brands/:slug', (req, res) => {
  const brand = brands.find(item => item.slug === req.params.slug)
  return brand ? res.json(brand) : missing(res)
})

api.get('/campaigns/:slug', (req, res) => {
  const campaign = campaigns.find(item => item.slug === req.params.slug)
  return campaign ? res.json(campaign) : missing(res)
})

api.get('/products/:slug', (req, res: Response<ProductDetail | ApiError>) => {
  const product = products.find(item => item.slug === req.params.slug)
  return product ? res.json(productDetail(product)) : missing(res)
})

app.use((_req, res) => missing(res))

const handleError: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof URIError) {
    res.status(400).json({ code: 'invalid_url', message: 'Check the address and try again.' })
    return
  }
  res.status(500).json({ code: 'server_error', message: 'The catalog is unavailable. Try again later.' })
}
app.use(handleError)
