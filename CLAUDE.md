# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Common Commands

### Development
- `npm run start:dev` - Start the application in development mode with hot reload
- `npm run start:debug` - Start with debugging enabled
- `npm run start` - Start the application normally
- `npm run start:prod` - Start the production build (requires `npm run build` first)

### Build & Format
- `npm run build` - Build the NestJS application to dist/
- `npm run format` - Format all TypeScript files with Prettier
- `npm run lint` - Run ESLint and auto-fix issues

### Testing
- `npm run test` - Run unit tests
- `npm run test:watch` - Run unit tests in watch mode
- `npm run test:cov` - Run tests with coverage report
- `npm run test:e2e` - Run end-to-end tests
- Running a single test: `npm test -- <test-file-name>`

## Architecture Overview

This is a NestJS application with MongoDB integration using Mongoose, structured with the following key modules:

### Module Organization
- **AppModule**: Root module that imports all feature modules and configures MongoDB connection
- **AuthModule**: Handles authentication logic with User schema integration
- **UserModule**: Manages user operations with User schema integration

### Data Layer
- **MongoDB**: Connected via Mongoose at `mongodb://testadm:adm12345@192.168.10.25:27017/?authSource=test`
- **User Schema** (`src/schema/user.schema.ts`): Core data model with _id, username, and password fields

### API Documentation
- Swagger UI available at `/api` endpoint when the application is running
- Configured with Bearer authentication support

### Key Technical Details
- TypeScript target: ES2023
- Module system: NodeNext with ESM support
- Strict null checks enabled
- Decorators enabled for NestJS functionality
- Port: Defaults to 3000 (configurable via PORT environment variable)

### Project Structure Pattern
Each module follows the standard NestJS pattern:
- `*.module.ts` - Module definition with imports and providers
- `*.controller.ts` - HTTP endpoint handlers
- `*.service.ts` - Business logic implementation
- `dtos/*.ts` - Data transfer objects for request/response validation

### Testing Configuration
- Unit tests use Jest with ts-jest transformer
- Test files follow `*.spec.ts` naming convention
- E2E tests configured separately in `test/` directory
- Root directory for unit tests: `src/`