
import resolve from '@rollup/plugin-node-resolve';
import typescript from "rollup-plugin-typescript2";

export default {
  input: 'src/bundle.ts',
  output: {
    file: 'dist/bollinger.js',
    format: 'iife', 
    name: 'BollingerModule',
    globals: {
      d3: 'd3' // Ensure D3 is recognized as a global variable
    }
  },
  plugins: [
    resolve(), // Resolves node_modules imports
    typescript() // Compiles TypeScript
  ]
};