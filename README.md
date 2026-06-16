## README do frontend
Cria `README.md` dentro de `frontend-tarefas` com este conteúdo:

```md
# Frontend - CRUD de Tarefas

Este projeto é um aplicativo mobile desenvolvido com React Native e Expo, consumindo uma API backend para realizar operações de CRUD de tarefas.

## Tecnologias utilizadas
- React Native
- Expo
- Axios

## Funcionalidades
- Cadastrar tarefa
- Listar tarefas
- Editar tarefa
- Excluir tarefa

## Como executar o projeto

### 1. Instalar dependências
```bash
npm install

### Rodar o projeto
npx expo start

### 3. Abrir no celular

Instalar o aplicativo Expo Go
Escanear o QR Code gerado no terminal

Configuração da API
No arquivo App.js, a constante API_URL deve apontar para o endereço do backend.
Ex: const API_URL = 'http://192.168.137.1:3000/tasks';

Observação
Para funcionar corretamente no celular, o dispositivo deve estar conectado à mesma rede/hotspot da máquina onde o backend está sendo executado.
