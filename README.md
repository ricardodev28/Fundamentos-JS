# Calculadora de IMC - JavaScript

Este projeto calcula o Índice de Massa Corporal (IMC) utilizando JavaScript.

## 📋 Fórmula do IMC

```
IMC = peso / (altura × altura)
```

## 🚀 Como Usar

### Opção 1: Executar com Node.js

#### Passo 1: Verificar se o Node.js está instalado

Abra o terminal (Prompt de Comando no Windows) e digite:

```bash
node --version
```

Se o Node.js estiver instalado, você verá a versão (ex: `v18.17.0`).  
Se não estiver instalado, baixe em: [https://nodejs.org/](https://nodejs.org/)

#### Passo 2: Localizar a pasta CalcIMC no terminal

**No Windows (Prompt de Comando ou PowerShell):**

1. Abra o Prompt de Comando (cmd) ou PowerShell
2. Navegue até a pasta do projeto usando os seguintes comandos:

```bash
# Primeiro, vá para a pasta de documentos
cd C:\Users\Ricardo\Documents\Cursor_Projetos

# Depois, entre na pasta CalcIMC
cd CalcIMC
```

**Ou em um único comando:**

```bash
cd C:\Users\Ricardo\Documents\Cursor_Projetos\CalcIMC
```

**Dica:** Você também pode:
- Abrir o Explorador de Arquivos
- Navegar até a pasta `CalcIMC`
- Clicar com o botão direito na pasta
- Selecionar "Abrir no Terminal" ou "Abrir janela do PowerShell aqui"

#### Passo 3: Executar o código

Com o terminal aberto na pasta `CalcIMC`, execute:

```bash
node imc.js
```

Você verá a saída no terminal:
```
IMC: 22.86
```

### Opção 2: Executar no Navegador

1. Abra o arquivo `imc.html` (se existir) diretamente no navegador
2. Ou crie um arquivo HTML que inclua o script

## 📁 Estrutura do Projeto

```
CalcIMC/
├── imc.js          # Código JavaScript do cálculo de IMC
└── README.md       # Este arquivo
```

## 💡 Comandos Úteis do Terminal

### Navegação de Pastas

```bash
# Ver em qual pasta você está
cd

# Listar arquivos e pastas na pasta atual
dir          # Windows (cmd)
ls           # Windows (PowerShell) ou Linux/Mac

# Voltar uma pasta
cd ..

# Ir para uma pasta específica
cd nome_da_pasta

# Ir para a raiz do disco
cd \
```

### Executar Arquivos JavaScript

```bash
# Executar um arquivo .js
node nome_do_arquivo.js

# Executar e ver erros detalhados
node --trace-warnings nome_do_arquivo.js
```

## 🔧 Modificando os Valores

Para calcular o IMC com seus próprios valores, edite o arquivo `imc.js`:

```javascript
const peso = 70;      // Altere para seu peso em kg
const altura = 1.75;  // Altere para sua altura em metros
```

Depois, execute novamente:
```bash
node imc.js
```

## 📊 Classificação do IMC

- **Abaixo do peso**: IMC < 18,5
- **Peso normal**: IMC entre 18,5 e 24,9
- **Sobrepeso**: IMC entre 25 e 29,9
- **Obesidade Grau I**: IMC entre 30 e 34,9
- **Obesidade Grau II**: IMC entre 35 e 39,9
- **Obesidade Grau III**: IMC ≥ 40

## 🎓 Conceitos de Programação Aplicados

- **Variáveis**: `const peso` e `const altura` armazenam valores
- **Funções**: `calcularIMC()` é uma função que recebe parâmetros
- **Operadores**: `/` (divisão) e `*` (multiplicação)
- **Template Strings**: `` `IMC: ${imc.toFixed(2)}` `` para formatação
- **Métodos**: `.toFixed(2)` arredonda para 2 casas decimais

## ❓ Solução de Problemas

### Erro: "node não é reconhecido como comando"
- **Solução**: Instale o Node.js ou adicione-o ao PATH do sistema

### Erro: "Cannot find module"
- **Solução**: Certifique-se de estar na pasta correta (`CalcIMC`)

### Erro: "No such file or directory"
- **Solução**: Verifique se o arquivo `imc.js` existe na pasta atual usando `dir` (Windows) ou `ls` (PowerShell)

## 📚 Próximos Passos

- Adicionar entrada de dados pelo usuário (usando `readline` no Node.js)
- Criar uma interface HTML para o cálculo
- Adicionar validação de dados
- Mostrar a classificação do IMC automaticamente

