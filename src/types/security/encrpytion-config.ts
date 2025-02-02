interface EncryptionConfig {
    algorithm: 'AES-256-GCM',
    keyDerivation: 'PBKDF2',
    iterations: 100000,
    sensitiveFields: [
        'watchlist',
        'userPreferences',
        'alertSettings'
    ]
}