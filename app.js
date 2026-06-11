document.addEventListener('DOMContentLoaded', () => {
    const viewTickets = document.getElementById('view-tickets');
    const viewSingleTicket = document.getElementById('view-single-ticket');
    const ticketsContainer = document.getElementById('tickets-container');
    const ticketContent = document.getElementById('ticket-content');
    const btnBack = document.getElementById('btn-back');

    // Make sure we have ticketsData loaded
    if (typeof ticketsData === 'undefined') {
        ticketsContainer.innerHTML = '<p>Ошибка загрузки данных билетов.</p>';
        return;
    }

    // Function to render MathJax/KaTeX
    const renderMath = (element) => {
        renderMathInElement(element, {
            delimiters: [
                {left: "$$", right: "$$", display: true},
                {left: "$", right: "$", display: false},
                {left: "\\(", right: "\\)", display: false},
                {left: "\\[", right: "\\]", display: true}
            ],
            throwOnError: false
        });
    };

    // Render list of tickets
    const renderTicketsList = () => {
        ticketsContainer.innerHTML = '';
        ticketsData.forEach(ticket => {
            const card = document.createElement('div');
            card.className = 'ticket-card';
            card.innerHTML = `
                <div class="ticket-number">${ticket.id}</div>
                <div class="ticket-label">Билет</div>
            `;
            card.addEventListener('click', () => showTicket(ticket));
            ticketsContainer.appendChild(card);
        });
    };

    // Render a single ticket
    const showTicket = (ticket) => {
        viewTickets.classList.remove('active');
        viewSingleTicket.classList.add('active');
        window.scrollTo(0, 0);

        let html = `<h2 class="ticket-title">${ticket.title}</h2>`;
        
        ticket.questions.forEach(q => {
            html += `
                <div class="question-block">
                    <div class="question-header">
                        <div class="question-number">${q.number}</div>
                        <div class="question-text">${q.text}</div>
                    </div>
                    <div class="answer-block">
                        ${q.answer}
                    </div>
                </div>
            `;
        });

        ticketContent.innerHTML = html;
        
        // Render math in the new content
        renderMath(ticketContent);
    };

    // Navigation Back
    btnBack.addEventListener('click', () => {
        viewSingleTicket.classList.remove('active');
        viewTickets.classList.add('active');
    });

    // Initial render
    renderTicketsList();
});
