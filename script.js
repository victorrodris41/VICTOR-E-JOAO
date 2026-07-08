let erros = JSON.parse(localStorage.getItem("erros")) || [];


form.addEventListener("submit", function(e){

e.preventDefault();


let registro={

data:data.value,
nome:nome.value,
tipo:tipo.value,
observacao:observacao.value

};



erros.push(registro);


localStorage.setItem(
"erros",
JSON.stringify(erros)
);



form.reset();


mostrar();


});



function mostrar(){


tabela.innerHTML="";


erros.forEach(e=>{


tabela.innerHTML += `

<tr>

<td>${e.data}</td>

<td>${e.nome}</td>

<td>${e.tipo}</td>

<td>${e.observacao}</td>


</tr>


`;

});



total.innerHTML = erros.length;



quantidade.innerHTML =
erros.filter(e=>
e.tipo.includes("Quantidade")
).length;



endereco.innerHTML =
erros.filter(e=>
e.tipo.includes("Endereço")
).length;



}



mostrar();