import path from 'path';
import { fileURLToPath } from 'url';
import HtmlWebpackPlugin from 'html-webpack-plugin';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default {
    mode: 'development',
    entry: './index.js',
    output: {
        filename: 'bundle.js',
        path: path.resolve(__dirname, 'dist'),
        clean: true,
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: './index.html', // тепер HTML в корені
        }),
    ],
    devServer: {
        static: [
            {
                directory: path.join(__dirname, 'dist'),  // твій bundle + index.html
            },
            {
                directory: path.join(__dirname, 'learn'), // додаткові HTML файли
                publicPath: '/learn',
            },
        ],
        compress: true,
        port: 8080,
        historyApiFallback: true, // для History API
    }
};
