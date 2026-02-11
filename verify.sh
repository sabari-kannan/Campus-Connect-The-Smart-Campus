#!/bin/bash

echo "🔍 CampusConnect Application Verification"
echo "=========================================="
echo ""

echo "✅ Checking Core Files..."
files=(
  "src/App.tsx"
  "src/routes.tsx"
  "src/index.css"
  "src/main.tsx"
)

for file in "${files[@]}"; do
  if [ -f "$file" ]; then
    echo "  ✓ $file"
  else
    echo "  ✗ $file (MISSING)"
  fi
done

echo ""
echo "✅ Checking Pages..."
pages=(
  "src/pages/Login.tsx"
  "src/pages/Register.tsx"
  "src/pages/CollegeSetup.tsx"
  "src/pages/Dashboard.tsx"
  "src/pages/AITools.tsx"
  "src/pages/ComingSoon.tsx"
)

for page in "${pages[@]}"; do
  if [ -f "$page" ]; then
    echo "  ✓ $page"
  else
    echo "  ✗ $page (MISSING)"
  fi
done

echo ""
echo "✅ Checking Services..."
services=(
  "src/services/storage.ts"
  "src/services/ai.ts"
)

for service in "${services[@]}"; do
  if [ -f "$service" ]; then
    echo "  ✓ $service"
  else
    echo "  ✗ $service (MISSING)"
  fi
done

echo ""
echo "✅ Checking Contexts..."
contexts=(
  "src/contexts/AuthContext.tsx"
)

for context in "${contexts[@]}"; do
  if [ -f "$context" ]; then
    echo "  ✓ $context"
  else
    echo "  ✗ $context (MISSING)"
  fi
done

echo ""
echo "✅ Checking Components..."
components=(
  "src/components/ProtectedRoute.tsx"
  "src/components/common/Header.tsx"
)

for component in "${components[@]}"; do
  if [ -f "$component" ]; then
    echo "  ✓ $component"
  else
    echo "  ✗ $component (MISSING)"
  fi
done

echo ""
echo "✅ Checking Types..."
if [ -f "src/types/index.ts" ]; then
  echo "  ✓ src/types/index.ts"
else
  echo "  ✗ src/types/index.ts (MISSING)"
fi

echo ""
echo "✅ Checking Documentation..."
docs=(
  "QUICK_START.md"
  "CAMPUSCONNECT_GUIDE.md"
  "IMPLEMENTATION_SUMMARY.md"
  "TODO.md"
)

for doc in "${docs[@]}"; do
  if [ -f "$doc" ]; then
    echo "  ✓ $doc"
  else
    echo "  ✗ $doc (MISSING)"
  fi
done

echo ""
echo "=========================================="
echo "✨ Verification Complete!"
echo ""
