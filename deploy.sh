#!/bin/bash

# Configuration
PROJECT_NAME="quantriso-website"

echo "🚀 Starting deployment for $PROJECT_NAME..."

# npm_default is the Docker network used by Nginx Proxy Manager
if ! docker network inspect npm_default >/dev/null 2>&1; then
    echo "🔗 Creating npm_default network (required by Nginx Proxy Manager)..."
    docker network create npm_default
fi

echo "📦 Building and starting containers..."
if docker compose up -d --build; then
    echo "✅ Containers started successfully."
    
    # Clean up source files to save storage
    echo "🗑️ Deleting source files to save storage..."
    rm -rf src public node_modules .next package.json bun.lockb tsconfig.json next.config.ts Dockerfile .gitignore .github .dockerignore pnpm-lock.yaml pnpm-workspace.yaml eslint.config.mjs postcss.config.mjs next-env.d.ts
    
    # Clean up old images
    echo "🧹 Cleaning up unused Docker images..."
    docker image prune -f
    
    echo "✅ $PROJECT_NAME deployed and source cleaned!"
else
    echo "❌ Deployment failed. Keeping source for debugging."
    exit 1
fi

