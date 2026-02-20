module.exports = {
  'vdom-api': {
    input: {
      // Порт из launchSettings.json профиля "https" для WebApi
      target: 'https://localhost:5000/openapi/v1.json',
      // Если сертификат самоподписанный, Orval может выдать ошибку SSL.
      // Включаем валидацию только если сертификат доверенный.
      validation: false,
    },
    output: {
      // 1. Меняем mode на 'single' или 'tags' без split
      mode: 'tags',
      // 2. Все сервисы будут в одной папке services
      target: './src/app/api/generated/services/vdom.ts',
      // 3. Все DTO будут в одной папке model
      schemas: './src/app/api/generated/model',
      client: 'angular',
      httpClient: 'angular',
      prettier: true,
      clean: true,
    },
  },
};
