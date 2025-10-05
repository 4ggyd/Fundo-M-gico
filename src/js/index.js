function setLoading(isLoading){
    const btnSpan = document.getElementById('generate-btn');

    if(isLoading) {
        btnSpan.innerHTML = 'Gerando Background...';
    } else {
        btnSpan.innerHTML = 'Gerar Background Mágico';
    }

}

document.addEventListener('DOMCcontentLoader' , function(){
    // 1. No JavaScript, pegar o evento de submit do formulário para evitar carregamento da página.

    const form = document.querySelector('.form=group');
    const texArea = document.getElementById('description');


    form.addEventListener('submit' , async function(event){
        event.preventDefault();

        // 2. Obter o valor digitado pelo usuário no campo de texto.
        const descriptiom = textArea.value.trim();

        if(!descriptiom){
            return;
        }

       // 3. Exibir um indicador de carregamento enquanto a requisiçao está sendo processada.
       setLoading(true);

       // 4. Fazer uma requisição HTTP (POST) para a API do n8n, envando o texto do formulário no corpo da requisição em formato JSON.
       try{

            const response = await fetch('link n8n', {
                method: 'POST',
                headers: {'content-type': 'application/json'},
                body: JSON.stringify({description})
            });

       }catch{

       }finally{

       }


    });
});