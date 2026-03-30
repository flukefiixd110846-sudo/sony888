const ctx = document.getElementById('trendChart').getContext('2d');

new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
            label: 'รายรับ (Income)',
            data: [1200, 1900, 3000, 2500, 2000, 4000, 3500],
            borderColor: '#03dac6',
            tension: 0.4
        }, {
            label: 'รายจ่าย (Expenses)',
            data: [800, 2500, 1500, 1200, 2800, 1000, 900],
            borderColor: '#cf6679',
            tension: 0.4
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: { labels: { color: '#fff' } }
        },
        scales: {
            y: { ticks: { color: '#aaa' }, grid: { color: '#333' } },
            x: { ticks: { color: '#aaa' }, grid: { color: '#333' } }
        }
    }
});