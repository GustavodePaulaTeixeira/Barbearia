
document.getElementById('form-agendamento').addEventListener('submit', function(e) {
    e.preventDefault();
    
    document.getElementById('mensagem-sucesso').style.display = 'block';
    
    o
    this.reset();
    
    
    setTimeout(function() {
        document.getElementById('mensagem-sucesso').style.display = 'none';
    }, 5000);
});

document.getElementById('ano-atual').textContent = new Date().getFullYear();