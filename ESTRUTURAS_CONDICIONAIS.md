# Estruturas Condicionais em JavaScript

Este documento explica as diferentes formas de usar estruturas condicionais para classificar o IMC.

## 📊 Faixas de IMC

| IMC | Classificação |
|-----|---------------|
| Abaixo de 18,5 | Abaixo do peso |
| 18,5 a 24,9 | Peso normal |
| 25,0 a 29,9 | Sobrepeso |
| 30,0 a 34,9 | Obesidade Grau I |
| 35,0 a 39,9 | Obesidade Grau II |
| 40,0 ou mais | Obesidade Grau III |

## 🔍 Tipos de Estruturas Condicionais

### 1. IF / ELSE IF / ELSE (Mais Comum)

**Sintaxe:**
```javascript
if (condicao1) {
    // código se condicao1 for verdadeira
} else if (condicao2) {
    // código se condicao2 for verdadeira
} else {
    // código se nenhuma condição for verdadeira
}
```

**Exemplo:**
```javascript
function classificarIMC(imc) {
    if (imc < 18.5) {
        return "Abaixo do peso";
    } else if (imc < 25) {
        return "Peso normal";
    } else if (imc < 30) {
        return "Sobrepeso";
    } else if (imc < 35) {
        return "Obesidade Grau I";
    } else if (imc < 40) {
        return "Obesidade Grau II";
    } else {
        return "Obesidade Grau III";
    }
}
```

**Vantagens:**
- ✅ Fácil de entender
- ✅ Permite múltiplas condições
- ✅ Mais legível para iniciantes

**Quando usar:**
- Quando você tem várias condições para verificar
- Quando as condições são sequenciais (uma após a outra)

---

### 2. SWITCH CASE

**Sintaxe:**
```javascript
switch (valor) {
    case valor1:
        // código
        break;
    case valor2:
        // código
        break;
    default:
        // código padrão
}
```

**Exemplo com IMC:**
```javascript
function classificarIMC(imc) {
    switch (true) {
        case imc < 18.5:
            return "Abaixo do peso";
        case imc < 25:
            return "Peso normal";
        case imc < 30:
            return "Sobrepeso";
        case imc < 35:
            return "Obesidade Grau I";
        case imc < 40:
            return "Obesidade Grau II";
        default:
            return "Obesidade Grau III";
    }
}
```

**Vantagens:**
- ✅ Organizado quando há muitos casos
- ✅ Mais fácil de adicionar novos casos
- ✅ Performance similar ao if/else

**Quando usar:**
- Quando você tem muitos valores específicos para comparar
- Quando a lógica é baseada em um único valor

**⚠️ Importante:** Sempre use `break` após cada `case`, senão o código continuará executando os casos seguintes!

---

### 3. OPERADOR TERNÁRIO

**Sintaxe:**
```javascript
condicao ? valorSeVerdadeiro : valorSeFalso
```

**Exemplo simples:**
```javascript
const status = idade >= 18 ? "Maior de idade" : "Menor de idade";
```

**Exemplo com múltiplas condições (encadeado):**
```javascript
function classificarIMC(imc) {
    return imc < 18.5 ? "Abaixo do peso"
         : imc < 25 ? "Peso normal"
         : imc < 30 ? "Sobrepeso"
         : imc < 35 ? "Obesidade Grau I"
         : imc < 40 ? "Obesidade Grau II"
         : "Obesidade Grau III";
}
```

**Vantagens:**
- ✅ Código mais compacto
- ✅ Útil para atribuições simples

**Desvantagens:**
- ❌ Pode ficar difícil de ler com muitas condições
- ❌ Não recomendado para lógica complexa

**Quando usar:**
- Para condições simples (1 ou 2 níveis)
- Para atribuições condicionais rápidas

---

### 4. OPERADORES LÓGICOS

**Operadores de Comparação:**
```javascript
<   // Menor que
>   // Maior que
<=  // Menor ou igual
>=  // Maior ou igual
==  // Igual (não recomendado, usa conversão de tipo)
=== // Igual estrito (recomendado)
!=  // Diferente
!== // Diferente estrito (recomendado)
```

**Operadores Lógicos:**
```javascript
&&  // E (AND) - ambas condições devem ser verdadeiras
||  // OU (OR) - pelo menos uma condição deve ser verdadeira
!   // NÃO (NOT) - inverte o valor booleano
```

**Exemplos:**
```javascript
// Verificar se está em uma faixa específica
if (imc >= 18.5 && imc < 25) {
    return "Peso normal";
}

// Verificar múltiplas condições
if (imc < 18.5 || imc >= 40) {
    return "Atenção especial necessária";
}

// Negar uma condição
if (!(imc >= 18.5 && imc < 25)) {
    return "Não está no peso normal";
}
```

---

## 🎯 Comparação dos Métodos

| Método | Legibilidade | Manutenibilidade | Performance | Uso Recomendado |
|--------|--------------|------------------|-------------|-----------------|
| **If/Else** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ✅ Sempre |
| **Switch** | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | Muitos casos |
| **Ternário** | ⭐⭐ | ⭐⭐ | ⭐⭐⭐⭐⭐ | Condições simples |
| **Array + Find** | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | Dados dinâmicos |

---

## 💡 Dicas Importantes

### 1. Ordem das Condições
```javascript
// ✅ CORRETO: Verifica do menor para o maior
if (imc < 18.5) {
    return "Abaixo do peso";
} else if (imc < 25) {
    return "Peso normal";
}

// ❌ ERRADO: Ordem invertida não funciona corretamente
if (imc < 25) {
    return "Peso normal";  // Sempre será executado primeiro!
} else if (imc < 18.5) {
    return "Abaixo do peso";  // Nunca será executado
}
```

### 2. Uso de Parênteses
```javascript
// ✅ CORRETO: Parênteses clarificam a ordem
if ((imc >= 18.5 && imc < 25) || (imc >= 30 && imc < 35)) {
    // código
}

// ❌ CONFUSO: Sem parênteses pode gerar ambiguidade
if (imc >= 18.5 && imc < 25 || imc >= 30 && imc < 35) {
    // código
}
```

### 3. Validação de Dados
```javascript
function classificarIMC(imc) {
    // Sempre valide os dados de entrada
    if (typeof imc !== 'number' || isNaN(imc)) {
        return "Valor inválido";
    }
    
    if (imc < 0) {
        return "IMC não pode ser negativo";
    }
    
    // Depois faça a classificação
    if (imc < 18.5) {
        return "Abaixo do peso";
    }
    // ... resto do código
}
```

---

## 🧪 Exercícios Práticos

### Exercício 1: Classificar com cores
Modifique a função para retornar também uma cor:
- Abaixo do peso: "azul"
- Peso normal: "verde"
- Sobrepeso: "amarelo"
- Obesidade: "vermelho"

### Exercício 2: Adicionar mensagem personalizada
Cada classificação deve ter uma mensagem de recomendação.

### Exercício 3: Validar entrada
Adicione validação para garantir que peso e altura são números positivos.

---

## 📚 Recursos Adicionais

- [MDN - If/Else](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Statements/if...else)
- [MDN - Switch](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Statements/switch)
- [MDN - Operador Ternário](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Operators/Conditional_Operator)

