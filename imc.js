// Cálculo do IMC utilizando JavaScript 
const peso = 70;
const altura = 1.75;

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

const imc = calcularIMC(peso, altura);

console.log(`IMC: ${imc.toFixed(2)}`);

// ============================================
// ESTRUTURAS CONDICIONAIS PARA CLASSIFICAR IMC
// ============================================

// MÉTODO 1: IF/ELSE IF/ELSE (Mais comum e recomendado)
// Conceito: Verifica condições em sequência até encontrar uma verdadeira
function classificarIMC_IfElse(imc) {
    let classificacao;
    
    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc >= 18.5 && imc < 25) {
        classificacao = "Peso normal";
    } else if (imc >= 25 && imc < 30) {
        classificacao = "Sobrepeso";
    } else if (imc >= 30 && imc < 35) {
        classificacao = "Obesidade Grau I";
    } else if (imc >= 35 && imc < 40) {
        classificacao = "Obesidade Grau II";
    } else {
        classificacao = "Obesidade Grau III";
    }
    
    return classificacao;
}

// MÉTODO 2: IF/ELSE IF/ELSE (Versão simplificada)
// Conceito: Como as condições são sequenciais, não precisa verificar o limite inferior
function classificarIMC_Simplificado(imc) {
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

// MÉTODO 3: SWITCH CASE (Usando Math.floor para criar faixas)
// Conceito: Útil quando você pode converter valores em casos discretos
function classificarIMC_Switch(imc) {
    // Math.floor arredonda para baixo, criando faixas
    // Ex: IMC 22.5 -> Math.floor(22.5) = 22
    const faixa = Math.floor(imc);
    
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

// MÉTODO 4: OPERADOR TERNÁRIO (Para casos simples)
// Conceito: Forma compacta de if/else, mas pode ficar difícil de ler
function classificarIMC_Ternario(imc) {
    return imc < 18.5 ? "Abaixo do peso"
         : imc < 25 ? "Peso normal"
         : imc < 30 ? "Sobrepeso"
         : imc < 35 ? "Obesidade Grau I"
         : imc < 40 ? "Obesidade Grau II"
         : "Obesidade Grau III";
}

// MÉTODO 5: ARRAY COM FIND (Abordagem mais avançada)
// Conceito: Usa estrutura de dados para armazenar as faixas
function classificarIMC_Array(imc) {
    const faixas = [
        { limite: 18.5, classificacao: "Abaixo do peso" },
        { limite: 25, classificacao: "Peso normal" },
        { limite: 30, classificacao: "Sobrepeso" },
        { limite: 35, classificacao: "Obesidade Grau I" },
        { limite: 40, classificacao: "Obesidade Grau II" },
        { limite: Infinity, classificacao: "Obesidade Grau III" }
    ];
    
    // find() retorna o primeiro elemento que satisfaz a condição
    const faixaEncontrada = faixas.find(faixa => imc < faixa.limite);
    return faixaEncontrada.classificacao;
}

// ============================================
// EXECUTANDO AS FUNÇÕES
// ============================================

console.log("\n=== CLASSIFICAÇÃO DO IMC ===");
console.log(`IMC calculado: ${imc.toFixed(2)}`);
console.log(`\nMétodo 1 (If/Else): ${classificarIMC_IfElse(imc)}`);
console.log(`Método 2 (Simplificado): ${classificarIMC_Simplificado(imc)}`);
console.log(`Método 3 (Switch): ${classificarIMC_Switch(imc)}`);
console.log(`Método 4 (Ternário): ${classificarIMC_Ternario(imc)}`);
console.log(`Método 5 (Array): ${classificarIMC_Array(imc)}`);

// ============================================
// EXEMPLO COM MÚLTIPLOS VALORES
// ============================================

console.log("\n=== TESTANDO DIFERENTES VALORES ===");
const exemplos = [
    { peso: 50, altura: 1.70 },   // IMC baixo
    { peso: 70, altura: 1.75 },   // IMC normal
    { peso: 85, altura: 1.75 },   // IMC sobrepeso
    { peso: 100, altura: 1.70 }   // IMC obesidade
];

exemplos.forEach((exemplo, index) => {
    const imcExemplo = calcularIMC(exemplo.peso, exemplo.altura);
    const classificacao = classificarIMC_Simplificado(imcExemplo);
    console.log(`Exemplo ${index + 1}: Peso ${exemplo.peso}kg, Altura ${exemplo.altura}m`);
    console.log(`  IMC: ${imcExemplo.toFixed(2)} - ${classificacao}\n`);
});