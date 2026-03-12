function calcularIMC(){

    // Entrada de dados
    let peso = document.getElementById("peso").value;
    let altura = document.getElementById("altura").value;
    // Processamento 
    let valorImc = (peso/(altura*altura)).toFixed(2);
    let classificacao;
    if (valorImc<18.5){
        classificacao = "Baixo peso";
    } else if (valorImc>=18.5 && valorImc<24.9){
            classificacao = "Normal";
    } else if (valorImc>25){
        classificacao = "Sobrepeso";
    }
    // Saida
    document.getElementById("resultado").textContent = "IMC: " + valorImc;
    document.getElementById("resulclassific").textContent = "Classificação: " + classificacao;

}