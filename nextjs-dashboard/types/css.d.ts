// Next.js declares `*.module.css` but not plain global CSS files.
// This keeps side-effect imports such as `import '@/app/ui/global.css'`
// type-checkable when `noUncheckedSideEffectImports` is enabled (TS 6+).
declare module '*.css';
