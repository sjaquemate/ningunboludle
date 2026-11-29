import './shared/global.css'
import Boludle from './boludle/Boludle'
import BuildInfo from './shared/BuildInfo'
import Conexiones from './conexiones/Conexiones'
import GamesMenu from './shared/modals/GamesMenu'

import React from 'react'

import {
  RouterProvider,
  Route,
  createRootRoute,
  createRouter,
  redirect,
} from '@tanstack/react-router'

const rootRoute = createRootRoute()

const buildInfoRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/build/info',
  component: BuildInfo,
})

export const gamesMenuRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/juegos',
  component: GamesMenu,
})

export const conexionesRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/conexiones',
  component: Conexiones,
})

export const boludleRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/boludle',
  component: Boludle,
})

const indexRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/',
  beforeLoad: () => { throw redirect({ to: '/boludle', replace: true }) },
})

const notFoundRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '*',
  component: Boludle,
})

const routeTree = rootRoute.addChildren([
  buildInfoRoute,
  gamesMenuRoute,
  conexionesRoute,
  boludleRoute,
  indexRoute,
  notFoundRoute,
])

const router = createRouter({ routeTree })

export default function App() {
  return <RouterProvider router={router} />
}
