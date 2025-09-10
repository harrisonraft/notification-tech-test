import typescript from '@rollup/plugin-typescript';
import resolve from '@rollup/plugin-node-resolve';
import commonjs from "@rollup/plugin-commonjs";
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default {
    input: 'src/index.tsx',
    output: {
        file: 'dist/index.js',
        format: 'iife',
        name: 'test',
        sourcemap: true,
        globals: {
            'react': 'React',
            'react-dom': 'ReactDOM'
        }
    },
    external: ['react', 'react-dom'],
    plugins: [
        resolve(),
        commonjs(),
        typescript(),
    ]
};
