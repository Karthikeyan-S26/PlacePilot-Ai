#!/bin/bash
echo "Running production migrations..."
npx prisma migrate deploy
npx prisma db seed
echo "Migration complete ✅"
