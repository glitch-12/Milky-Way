module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        alias: {
          '@screens': './src/screens',
          '@components': './src/components',
          '@store': './src/store',
          '@services': './src/services',
          '@utils': './src/utils',
          '@assets': './src/assets',
          '@types': './src/types',
          '@hooks': './src/hooks',
          '@constants': './src/constants',
          '@navigation': './src/navigation',
        },
      },
    ],
    // react-native-reanimated plugin MUST be listed last
    'react-native-reanimated/plugin',
  ],
};
