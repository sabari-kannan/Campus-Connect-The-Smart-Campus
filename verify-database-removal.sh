#!/bin/bash

# Database Removal Verification Script
# This script verifies that the database has been completely removed

echo "🔍 Verifying Database Removal..."
echo ""

# Check for database folders
echo "1. Checking for database folders..."
if [ -d "src/db" ]; then
  echo "   ❌ FAIL: src/db folder still exists"
  exit 1
else
  echo "   ✅ PASS: src/db folder removed"
fi

if [ -d "supabase" ]; then
  echo "   ❌ FAIL: supabase folder still exists"
  exit 1
else
  echo "   ✅ PASS: supabase folder removed"
fi

# Check for Supabase in package.json
echo ""
echo "2. Checking package.json..."
if grep -q "@supabase/supabase-js" package.json; then
  echo "   ❌ FAIL: @supabase/supabase-js still in package.json"
  exit 1
else
  echo "   ✅ PASS: @supabase/supabase-js removed from package.json"
fi

# Check for Supabase environment variables
echo ""
echo "3. Checking .env file..."
if grep -q "VITE_SUPABASE_URL" .env; then
  echo "   ❌ FAIL: VITE_SUPABASE_URL still in .env"
  exit 1
else
  echo "   ✅ PASS: VITE_SUPABASE_URL removed from .env"
fi

if grep -q "VITE_SUPABASE_ANON_KEY" .env; then
  echo "   ❌ FAIL: VITE_SUPABASE_ANON_KEY still in .env"
  exit 1
else
  echo "   ✅ PASS: VITE_SUPABASE_ANON_KEY removed from .env"
fi

# Check for database imports in authentication files
echo ""
echo "4. Checking authentication files..."
if grep -q "from '@/db" src/pages/CollegeSetup.tsx; then
  echo "   ❌ FAIL: CollegeSetup.tsx still imports from @/db"
  exit 1
else
  echo "   ✅ PASS: CollegeSetup.tsx uses storageService"
fi

if grep -q "from '@/db" src/pages/Register.tsx; then
  echo "   ❌ FAIL: Register.tsx still imports from @/db"
  exit 1
else
  echo "   ✅ PASS: Register.tsx uses storageService"
fi

if grep -q "from '@/db" src/contexts/AuthContext.tsx; then
  echo "   ❌ FAIL: AuthContext.tsx still imports from @/db"
  exit 1
else
  echo "   ✅ PASS: AuthContext.tsx uses storageService"
fi

# Check for storageService imports
echo ""
echo "5. Checking storageService usage..."
if grep -q "storageService" src/pages/CollegeSetup.tsx; then
  echo "   ✅ PASS: CollegeSetup.tsx imports storageService"
else
  echo "   ❌ FAIL: CollegeSetup.tsx doesn't import storageService"
  exit 1
fi

if grep -q "storageService" src/pages/Register.tsx; then
  echo "   ✅ PASS: Register.tsx imports storageService"
else
  echo "   ❌ FAIL: Register.tsx doesn't import storageService"
  exit 1
fi

if grep -q "storageService" src/contexts/AuthContext.tsx; then
  echo "   ✅ PASS: AuthContext.tsx imports storageService"
else
  echo "   ❌ FAIL: AuthContext.tsx doesn't import storageService"
  exit 1
fi

# Check that storage.ts exists
echo ""
echo "6. Checking storage service..."
if [ -f "src/services/storage.ts" ]; then
  echo "   ✅ PASS: src/services/storage.ts exists"
else
  echo "   ❌ FAIL: src/services/storage.ts not found"
  exit 1
fi

# Check for database documentation files
echo ""
echo "7. Checking for old documentation..."
OLD_DOCS=(
  "DATABASE_MIGRATION_STATUS.md"
  "SETUP_GUIDE.md"
  "DEBUGGING_GUIDE.md"
  "COLLEGE_SETUP_EXPLANATION.md"
  "DATABASE_CONNECTION_TEST.md"
)

for doc in "${OLD_DOCS[@]}"; do
  if [ -f "$doc" ]; then
    echo "   ❌ FAIL: $doc still exists"
    exit 1
  fi
done
echo "   ✅ PASS: All old documentation removed"

# Check for new documentation
echo ""
echo "8. Checking for new documentation..."
if [ -f "LOCALSTORAGE_README.md" ]; then
  echo "   ✅ PASS: LOCALSTORAGE_README.md created"
else
  echo "   ⚠️  WARN: LOCALSTORAGE_README.md not found"
fi

if [ -f "DATABASE_REMOVAL_SUMMARY.md" ]; then
  echo "   ✅ PASS: DATABASE_REMOVAL_SUMMARY.md created"
else
  echo "   ⚠️  WARN: DATABASE_REMOVAL_SUMMARY.md not found"
fi

echo ""
echo "✅ All checks passed! Database has been successfully removed."
echo ""
echo "📝 Summary:"
echo "   - Database folders removed"
echo "   - Supabase package removed"
echo "   - Environment variables cleaned"
echo "   - Authentication files updated to use localStorage"
echo "   - Storage service is in place"
echo "   - Old documentation removed"
echo ""
echo "🚀 The application now uses localStorage for all data storage."
