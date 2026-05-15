# Architecture Overview

This document describes the high-level architecture of the Demo Premium Calculator.

## System Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        Monorepo Root                            │
│                    (pnpm + Turborepo)                           │
└──────────────┬────────────────────────────────┬─────────────────┘
               │                                │
      ┌────────▼────────┐          ┌───────────▼──────────┐
      │   Frontend      │          │      Backend         │
      │   Layer         │          │      Layer           │
      └────┬─────┬──────┘          └──────────┬───────────┘
           │     │                              │
  ┌────────▼─┐ ┌─▼──────────┐        ┌──────────▼──────────┐
  │   Web    │ │   Mobile   │        │       Server        │
  │(Next.js) │ │ (Expo/RN)  │        │       (API)         │
  └────┬─────┘ └─────┬──────┘        └──────────┬──────────┘
       │             │                              │
       │             │                    ┌────────▼────────┐
       │             │                    │  Database /     │
       └──────┬──────┘                    │  External APIs  │
              │                           └─────────────────┘
       ┌──────▼──────┐
       │  Shared     │
       │  Packages   │
       └──────┬──────┘
              │
    ┌─────────┼─────────┐
    │         │         │
┌───▼───┐ ┌───▼───┐ ┌──▼────┐
│fe-    │ │fe-    │ │formate│
│shared │ │shared-│ │       │
│       │ │ui     │ │       │
└───────┘ └───────┘ └───────┘
```

## Monorepo Dependency Graph

```
                    ┌─────────────┐
                    │    web      │
                    │  (Next.js)  │
                    └──────┬──────┘
                           │
                    ┌──────┴──────┐
                    │   mobile    │
                    │  (Expo/RN)  │
                    └──────┬──────┘
                           │
              ┌────────────┼────────────┐
              │            │            │
       ┌──────▼─────┐ ┌────▼─────┐ ┌────▼────┐
       │fe-shared-ui│ │fe-shared │ │ formate │
       └────────────┘ └──────────┘ └─────────┘
              │            │            │
              └────────────┼────────────┘
                           │
                    ┌──────▼──────┐
                    │    server   │
                    │    (API)    │
                    └─────────────┘
```

## Frontend Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                      Frontend Layer                           │
├────────────────────────────┬─────────────────────────────────┤
│           Web              │            Mobile               │
│  ┌──────────────────────┐  │  ┌──────────────────────────┐   │
│  │   Next.js Pages/App  │  │  │   React Native Screens   │   │
│  │   Router             │  │  │   + Navigation           │   │
│  └──────────┬───────────┘  │  └────────────┬─────────────┘   │
│             │              │               │                 │
│  ┌──────────▼───────────┐  │  ┌────────────▼─────────────┐   │
│  │   Web-specific       │  │  │   Mobile-specific        │   │
│  │   layouts & pages    │  │  │   layouts & screens      │   │
│  └──────────┬───────────┘  │  └────────────┬─────────────┘   │
│             │              │               │                 │
└─────────────┼──────────────┴───────────────┼─────────────────┘
              │                              │
              └──────────────┬───────────────┘
                             │
                    ┌────────▼────────┐
                    │  fe-shared-ui   │
                    │  (components)   │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │   fe-shared     │
                    │ (hooks, utils)  │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │    formate      │
                    │  (validation)   │
                    └─────────────────┘
```

## Backend Architecture

```
┌─────────────────────────────────────────────┐
│              Server (API)                    │
├─────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────────────┐   │
│  │  Routes /   │  │  Middleware         │   │
│  │  Controllers│  │  (auth, logging...) │   │
│  └──────┬──────┘  └─────────────────────┘   │
│         │                                   │
│  ┌──────▼──────┐                            │
│  │   Services  │  ← Business Logic          │
│  └──────┬──────┘                            │
│         │                                   │
│  ┌──────▼──────┐  ┌─────────────────────┐   │
│  │ Repositories│  │ External Clients    │   │
│  │ (DB access) │  │ (3rd party APIs)    │   │
│  └─────────────┘  └─────────────────────┘   │
└─────────────────────────────────────────────┘
```

## Data Flow

```
┌──────┐    ┌─────────────┐    ┌──────────┐    ┌────────┐    ┌────────┐
│ User │───▶│  Web/Mobile │───▶│  Shared  │───▶│ Server │───▶│  DB /  │
│      │    │     UI      │    │ Packages │    │  (API) │    │External│
└──────┘    └─────────────┘    └──────────┘    └───┬────┘    └────────┘
     ▲                                              │
     │           ┌──────────────────────────────────┘
     │           │
     │    ┌──────▼──────┐
     └───│   Response   │
          │  (JSON/Data) │
          └──────────────┘
```

1. User interacts with Web or Mobile UI
2. Frontend shared packages handle form input, validation (via `formate`), and API calls
3. Server processes requests and returns data
4. UI updates based on response

## Technology Stack

| Layer | Technology |
|-------|------------|
| Web | Next.js, React, TypeScript |
| Mobile | React Native, Expo, TypeScript |
| UI | React, CSS/Tailwind |
| Server | TBD (see `packages/server/`) |
| Monorepo | pnpm, Turborepo |
