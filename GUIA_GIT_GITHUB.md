# Guia Completo: Como Subir Projeto para o GitHub

Este guia explica passo a passo como enviar sua pasta CalcIMC para o GitHub usando Git.

## 📋 Pré-requisitos

### 1. Instalar o Git

**Verificar se o Git está instalado:**
```bash
git --version
```

**Se não estiver instalado:**
1. Baixe em: [https://git-scm.com/download/win](https://git-scm.com/download/win)
2. Instale seguindo o assistente (use as opções padrão)
3. Reinicie o terminal após a instalação

### 2. Criar Conta no GitHub

1. Acesse: [https://github.com](https://github.com)
2. Clique em "Sign up"
3. Preencha os dados e crie sua conta
4. Verifique seu e-mail

---

## 🚀 Passo a Passo

### PASSO 1: Configurar o Git (Primeira vez apenas)

Abra o terminal (Prompt de Comando ou PowerShell) e execute:

```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu.email@exemplo.com"
```

**Exemplo:**
```bash
git config --global user.name "Ricardo"
git config --global user.email "ricardo@exemplo.com"
```

**Verificar configuração:**
```bash
git config --list
```

---

### PASSO 2: Navegar até a Pasta do Projeto

```bash
cd C:\Users\Ricardo\Documents\Cursor_Projetos\CalcIMC
```

**Verificar se está na pasta correta:**
```bash
dir    # Windows (cmd)
ls     # Windows (PowerShell) ou Linux/Mac
```

Você deve ver os arquivos: `imc.js`, `README.md`, etc.

---

### PASSO 3: Inicializar o Repositório Git

```bash
git init
```

Isso cria uma pasta oculta `.git` que armazena o histórico do projeto.

**Verificar se foi criado:**
```bash
dir /a    # Windows (cmd) - mostra arquivos ocultos
ls -a     # Windows (PowerShell) ou Linux/Mac
```

---

### PASSO 4: Adicionar Arquivos ao Git

**Ver status dos arquivos:**
```bash
git status
```

Você verá os arquivos não rastreados (em vermelho).

**Adicionar todos os arquivos:**
```bash
git add .
```

O ponto (`.`) significa "todos os arquivos da pasta atual".

**Adicionar arquivos específicos (alternativa):**
```bash
git add imc.js
git add README.md
git add ESTRUTURAS_CONDICIONAIS.md
```

**Verificar novamente:**
```bash
git status
```

Agora os arquivos devem aparecer em verde (staged/área de staging).

---

### PASSO 5: Fazer o Primeiro Commit

```bash
git commit -m "Primeiro commit: Calculadora de IMC com estruturas condicionais"
```

**Explicação:**
- `commit`: Salva uma "foto" do estado atual dos arquivos
- `-m`: Adiciona uma mensagem descritiva
- A mensagem deve descrever o que foi feito

**Mensagens de commit boas:**
```bash
git commit -m "Adiciona cálculo de IMC"
git commit -m "Implementa classificação de IMC com if/else"
git commit -m "Adiciona documentação sobre estruturas condicionais"
```

---

### PASSO 6: Criar Repositório no GitHub

1. Acesse [https://github.com](https://github.com)
2. Clique no botão **"+"** no canto superior direito
3. Selecione **"New repository"**
4. Preencha:
   - **Repository name**: `CalcIMC` (ou outro nome)
   - **Description**: "Calculadora de IMC em JavaScript com exemplos de estruturas condicionais"
   - **Visibility**: Escolha **Public** (público) ou **Private** (privado)
   - **NÃO marque** "Initialize this repository with a README" (já temos um)
5. Clique em **"Create repository"**

---

### PASSO 7: Conectar Repositório Local ao GitHub

Após criar o repositório, o GitHub mostrará comandos. Use estes:

**Se você ainda não fez commit:**
```bash
git remote add origin https://github.com/SEU_USUARIO/CalcIMC.git
git branch -M main
git push -u origin main
```

**Se você já fez commit (nosso caso):**
```bash
git remote add origin https://github.com/SEU_USUARIO/CalcIMC.git
git branch -M main
git push -u origin main
```

**⚠️ IMPORTANTE:** Substitua `SEU_USUARIO` pelo seu nome de usuário do GitHub!

**Exemplo:**
```bash
git remote add origin https://github.com/ricardo123/CalcIMC.git
git branch -M main
git push -u origin main
```

**Explicação dos comandos:**
- `git remote add origin`: Conecta seu repositório local ao GitHub
- `git branch -M main`: Renomeia a branch para "main" (padrão atual)
- `git push -u origin main`: Envia os arquivos para o GitHub

---

### PASSO 8: Autenticação no GitHub

Quando executar `git push`, você será solicitado a fazer login:

**Opção 1: Personal Access Token (Recomendado)**
1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token (classic)
3. Dê um nome e selecione escopos: `repo` (marcar tudo em repo)
4. Generate token
5. **COPIE O TOKEN** (você só verá uma vez!)
6. Use o token como senha quando solicitado

**Opção 2: GitHub CLI**
```bash
# Instalar GitHub CLI
winget install GitHub.cli

# Fazer login
gh auth login
```

---

## 📝 Comandos Git Essenciais

### Ver Status
```bash
git status
```

### Adicionar Arquivos
```bash
git add .                    # Todos os arquivos
git add nome_arquivo.js      # Arquivo específico
```

### Fazer Commit
```bash
git commit -m "Mensagem descritiva"
```

### Ver Histórico
```bash
git log
git log --oneline           # Versão compacta
```

### Enviar para GitHub
```bash
git push
git push origin main        # Especificar branch
```

### Baixar do GitHub
```bash
git pull
```

### Ver Repositórios Remotos
```bash
git remote -v
```

---

## 🔄 Fluxo de Trabalho Diário

Depois do primeiro upload, para fazer alterações:

```bash
# 1. Ver o que mudou
git status

# 2. Adicionar arquivos modificados
git add .

# 3. Fazer commit
git commit -m "Descrição das mudanças"

# 4. Enviar para GitHub
git push
```

---

## 🛠️ Solução de Problemas

### Erro: "fatal: not a git repository"
**Solução:** Execute `git init` na pasta do projeto

### Erro: "remote origin already exists"
**Solução:** 
```bash
git remote remove origin
git remote add origin https://github.com/SEU_USUARIO/CalcIMC.git
```

### Erro: "failed to push some refs"
**Solução:** 
```bash
git pull origin main --allow-unrelated-histories
git push origin main
```

### Erro: "authentication failed"
**Solução:** Use Personal Access Token em vez de senha

### Esqueceu de adicionar arquivo ao commit
**Solução:**
```bash
git add arquivo_esquecido.js
git commit --amend --no-edit
git push --force
```

### Desfazer último commit (mas manter arquivos)
```bash
git reset --soft HEAD~1
```

### Desfazer mudanças em um arquivo
```bash
git checkout -- nome_arquivo.js
```

---

## 📁 Estrutura Recomendada do Projeto

```
CalcIMC/
├── .gitignore          # Arquivos que o Git deve ignorar
├── README.md           # Documentação principal
├── imc.js              # Código principal
├── ESTRUTURAS_CONDICIONAIS.md
└── GUIA_GIT_GITHUB.md  # Este arquivo
```

---

## ✅ Checklist Final

- [ ] Git instalado e configurado
- [ ] Conta no GitHub criada
- [ ] Repositório inicializado (`git init`)
- [ ] Arquivos adicionados (`git add .`)
- [ ] Primeiro commit feito (`git commit`)
- [ ] Repositório criado no GitHub
- [ ] Repositório local conectado ao GitHub (`git remote add`)
- [ ] Arquivos enviados (`git push`)

---

## 🎓 Próximos Passos

Depois de subir seu projeto:

1. **Adicionar descrição no GitHub**: Edite o README no GitHub
2. **Adicionar tags/tópicos**: Ajuda outros a encontrar seu projeto
3. **Criar releases**: Versões do seu projeto
4. **Colaborar**: Adicionar colaboradores
5. **Issues**: Criar lista de tarefas e melhorias

---

## 📚 Recursos Adicionais

- [Documentação oficial do Git](https://git-scm.com/doc)
- [GitHub Guides](https://guides.github.com/)
- [Git Cheat Sheet](https://education.github.com/git-cheat-sheet-education.pdf)
- [GitHub Desktop](https://desktop.github.com/) - Interface gráfica (alternativa)

---

## 💡 Dicas

1. **Commits frequentes**: Faça commits pequenos e frequentes
2. **Mensagens claras**: Escreva mensagens de commit descritivas
3. **README sempre atualizado**: Mantenha a documentação atualizada
4. **.gitignore**: Use para ignorar arquivos desnecessários (node_modules, etc.)
5. **Branches**: Use branches para trabalhar em features separadas

Boa sorte com seu projeto! 🚀

