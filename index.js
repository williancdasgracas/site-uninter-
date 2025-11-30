    // Peguei o formulário pelo ID
    const formulario = document.getElementById("formulario-contato");

    // Ouvinte do evento de envio
    formulario.addEventListener("submit", function(evento) {
        evento.preventDefault(); // Evita recarregar a página

        // aqui eu criei a mensagem de sucesso que iria aparecer apos enviar a mensagem 
        const mensagem = document.createElement("p");
        mensagem.textContent = "Mensagem enviada com sucesso!";
        mensagem.style.color = "green";
        mensagem.style.marginTop = "10px";
        mensagem.style.fontWeight = "bold";

        // Adiciona a mensagem abaixo do formulário
        formulario.appendChild(mensagem);

        //  aqui ira Limpa o formulário
        formulario.reset();

        // Remove a mensagem depois de 3 segundos
        setTimeout(() => {
            mensagem.remove();
        }, 3000);
    });
