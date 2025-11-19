# Clone Digipare - Zona Azul Digital

Este projeto é um clone da tela de login do aplicativo Digipare, feito com **React Native + TypeScript** como parte dos exercícios da aula.

## ✅ Critérios atendidos

- [x] Usar TypeScript
- [x] Usar tags aprendidas nas aulas (`View`, `Text`, `TextInput`, `TouchableOpacity`, etc)
- [x] Usar `StyleSheet` separado do `.tsx`
- [x] Colocar a imagem usada para o clone na pasta `assets`
- [x] Subir o projeto no GitHub

## 📱 Tela de Login

A tela foi construída com base no app original, incluindo:

- Campo de CPF, CNPJ ou email
- Campo de senha com botão “MOSTRAR”
- Checkbox “Salvar Senha”
- Link “Esqueci a senha”
- Botão “Autenticar”
- Link “Cadastre-se”
- Botões de login com Google e Facebook
- Fundo com imagem de mapa estilizado

## 🖼️ Imagens de referência

### 🔹 Tela original do app Digipare

![Tela original 1](./assets/wdcf2affUGwRWoBEYkH2t.jpeg)

### 🔹 Tela de estacionamento em Teresópolis

![Tela original 2](./assets/USBF3rUcc5eYqSzMcS1Pd.jpeg)

src/
├── components/
│ └── Card.tsx
├── navigation/
│ └── types.ts
├── pages/
│ ├── login/
│ │ ├── index.tsx
│ │ └── style.ts
│ └── home/
│ ├── index.tsx
│ └── style.ts
assets/
├── images.jpeg
├── Google.png
├── Facebook.png
├── wdcf2affUGwRWoBEYkH2t.jpeg
├── USBF3rUcc5eYqSzMcS1Pd.jpeg
