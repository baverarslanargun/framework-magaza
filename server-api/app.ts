import express from 'express'
import type { ErrorRequestHandler, Response } from 'express'
import cors from 'cors'
import type { ApiError, ProductDetail, ProductList, Suggestion } from '../types/api.ts'
import { getProductList, parseQuery, searchText } from './query.ts'
import { banners, brands, campaigns, categories, productDetail, products } from './catalog.ts'
import { modelDetail, models } from './models.ts'
import type { ModelDetail } from '../types/model.ts'
import { configurator } from './configurator.ts'
import type { Configurator } from '../types/configurator.ts'
import { articleBySlug, blogPage } from './blog.ts'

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
api.get('/models', (_req, res) => res.json(models))

api.get('/blog', (req, res) => {
  const page = Number(req.query.page ?? 1)
  if (!Number.isSafeInteger(page) || page < 1) {
    return res.status(400).json({ code: 'invalid_page', message: 'Choose a positive page number.' })
  }
  return res.json(blogPage(String(req.query.category ?? 'all'), page))
})

api.get('/blog/:slug', (req, res) => {
  const article = articleBySlug(req.params.slug)
  return article ? res.json(article) : missing(res)
})

api.get('/selection', (req, res) => {
  const ids = String(req.query.sku || '').split(',').slice(0, 50)
  res.json(ids.map(sku => products.find(item => item.sku === sku)).filter(Boolean))
})

api.get('/models/:slug', (req, res: Response<ModelDetail | ApiError>) => {
  const model = models.find(item => item.slug === req.params.slug)
  return model ? res.json(modelDetail(model)) : missing(res)
})

api.get('/configurations/:slug', (req, res: Response<Configurator | ApiError>) => {
  const model = models.find(item => item.slug === req.params.slug && item.slug !== 'keyboard')
  return model ? res.json(configurator(model)) : missing(res)
})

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

api.get(['/products', '/search'], (req, res: Response<ProductList | ApiError>) => {
  const filters = parseQuery(req.query)
  if (!filters) {
    return res.status(400).json({ code: 'invalid_filters', message: 'Check the filter values and page number.' })
  }
  return res.json(getProductList(products, filters))
})

api.get('/suggestions', (req, res: Response<Suggestion[]>) => {
  const q = String(req.query.q ?? '').trim()
  if (q.length < 2) return res.json([])
  const matches = products.filter(product => searchText(product, q)).slice(0, 6)
  res.json(matches.map(item => ({
    slug: item.slug, sku: item.sku, title: item.title, image: item.thumbnail || item.images[0],
  })))
})

api.get('/products/:slug/related', (req, res) => {
  const product = products.find(item => item.slug === req.params.slug)
  return product ? res.json(productDetail(product).related) : missing(res)
})

api.get('/products/:slug/variants', (req, res) => {
  const product = products.find(item => item.slug === req.params.slug)
  return product ? res.json(productDetail(product).variants) : missing(res)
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
