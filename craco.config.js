const path = require('path');

module.exports = {
  webpack: {
    configure: (config) => {
      config.resolve.alias = {
        ...config.resolve.alias,
        '@solana/web3.js': path.resolve(__dirname, 'src/shims/empty.js'),
        '@solana/codecs': path.resolve(__dirname, 'src/shims/empty.js'),
        '@solana/codecs-numbers': path.resolve(__dirname, 'src/shims/empty.js'),
        '@dynamic-labs/multi-wallet/src/wallets/solana': path.resolve(__dirname, 'src/shims/empty.js'),
        '@dynamic-labs/multi-wallet/src/wallets/solana/phantom-ledger': path.resolve(__dirname, 'src/shims/empty.js'),
      };
      return config;
    },
  },
};