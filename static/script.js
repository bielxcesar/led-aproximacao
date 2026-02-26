document.addEventListener('DOMContentLoaded', () => {
    const led = document.getElementById('led');
    const toggleBtn = document.getElementById('toggle');
    const releInfo = document.getElementById('rele-info');
    const motor = document.getElementById('motor-helice'); 
    // Estado inicial do sistema
    let sensorAtivo = true;

    document.addEventListener('mousemove', (event) => {
        //verificador de button, se ele tiver ativo permitir ação
        if (!sensorAtivo) return;

        const rect = led.getBoundingClientRect();
        const ledX = rect.left + rect.width / 2;
        const ledY = rect.top + rect.height / 2;

        const dx = event.clientX - ledX;
        const dy = event.clientY - ledY;
        const distancia = Math.sqrt(dx*dx + dy*dy);

        // A. Lógica de Intensidade do LED (Requisito B)
        const intensidade = Math.max(0, 1 - distancia / 250);
        led.style.boxShadow = `0 0 ${60 * intensidade}px rgba(255,0,0,${intensidade})`;
        led.style.background = `radial-gradient(circle, rgba(255,0,0,${intensidade}) 20%, darkred 100%)`;

        // B. Lógica do Relé e Motor (Requisito C)
        // Se estiver bem perto (menos de 60px), o relé arma e liga o motor
        if (distancia < 60) {
            releInfo.textContent = "LIGADO";
            releInfo.style.color = "#00ff00";
            motor.classList.add('girando');
        } else {
            releInfo.textContent = "DESLIGADO";
            releInfo.style.color = "red";
            motor.classList.remove('girando');
        }
    });
    // Evento de clique para alternar o estado do sistema
    toggleBtn.addEventListener('click', () => {
        // Inverte o estado (true -> false / false -> true)
        sensorAtivo = !sensorAtivo;
        toggleBtn.textContent = sensorAtivo ? "Desativar Sensor" : "Ativar Sensor";
        
        // Se o usuário desligar o botão, 
        // força o desligamento imediato de todos os componentes.
        if (!sensorAtivo) {
            // Retorna o LED para o estado visual padrão (apagado/mínimo)
            led.style.boxShadow = "0 0 20px rgba(10, 1, 1, 0.5)";
            led.style.background = "radial-gradient(circle, red 20%, darkred 100%)";
            // Desliga o motor se o sensor for desativado
            releInfo.textContent = "DESLIGADO";
            motor.classList.remove('girando');
        }
    });
});