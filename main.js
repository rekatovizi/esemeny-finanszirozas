async function init() {
    const response = await fetch('/events.json');
    const events = await response.json();
    const table = document.getElementsByTagName('table')[0];
    const tbody = document.createElement('tbody');
    for (const event of events) {
        const row = document.createElement('tr');
        const nameCell = document.createElement('td');
        nameCell.textContent = event.eventName;
        row.appendChild(nameCell);
        const statusCell = document.createElement('td');
        if (event.status == "cancelled")
        {
            statusCell.textContent = "Event cancelled"
            row.classList.add('red')
        }
        else if (event.status == "inprogress")
        {
            statusCell.textContent = "Funding in progress"
        }
        else
        {
            statusCell.textContent = "Event funded"
            row.classList.add('green')
        }
        row.appendChild(statusCell);
        const priceCell = document.createElement('td');
        priceCell.textContent = event.fundingGoal
        row.appendChild(priceCell);
        const buttoncell = document.createElement('td');
        const button = document.createElement('button');
        button.textContent = "Sponsor event"
        button.addEventListener("click", function () {
            button.textContent = "Event sponsored!"
            setTimeout(function(){button.textContent = "Sponsor event"}, 5000)
        });
        buttoncell.appendChild(button)
        row.appendChild(buttoncell)
        tbody.appendChild(row);
        
    }
    table.appendChild(tbody)

}

init();