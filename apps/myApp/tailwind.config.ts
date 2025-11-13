import type { Config } from 'tailwindcss'

const tailwindConfig: Config = {
  content: ['./App.tsx', './src/**/*.{ts,tsx}', '../../packages/ui/components/src/**/*.{ts,tsx}'],
  darkMode: 'class',
  presets: [require('nativewind/preset')],
  plugins: [],
}

export default tailwindConfig
