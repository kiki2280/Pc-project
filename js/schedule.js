    Chart.register(ChartDataLabels);
    
    Chart.defaults.font.size = 16; // устанавливаем размер шрифта по умолчанию для всех графиков

    const chart1 = new Chart(document.querySelector('#chart1'), {
        type: 'bar',
        data: {
        labels: ['Red', 'Blue', 'Yellow',  'Orange'],
        datasets: [{
            label: 'название графика',
            data: [3, 5, 2, 3],
            borderWidth: 3,
            borderColor: 'rgba(255, 99, 132, 1)',
            backgroundColor: 'rgba(255, 99, 132, 0.2)'
        }]
        },
        options: {
            scales: {
                y: {
                beginAtZero: true,
                offset: true,// что бы график не прилепал к краям
                },
                x: {
                    ticks: {
                        font: {
                            weight: 'bold', // делаем шрифт жирным
                            
                        }
                    },
                    offset: true,// что бы график не прилепал к краям
                }
            },
            plugins: {
                legend: { display: false },// убираем надпись над графиком
                datalabels: {
                    labels: [
                        {
                            anchor: 'end',
                            align: 'top',
                            font:{ weight: 'bold'},
                            color: 'red',
                            formatter: (value) => value > 0 ? value : "" // добавляем 'шт' к значению
                        }
                    ]
                }
            }
        },
        plugins: [ChartDataLabels],
    });

    document.querySelector('.btn-Update').addEventListener('click', () => {
        const nwwLabels = ['January', 'February', 'March', 'April', 'May', 'June', 'July'];
        const nwwData = [65, 59, 80, 81, 56, 55, 40];

        chart1.data.labels = nwwLabels;
        chart1.data.datasets[0].data = nwwData;
        chart1.update();
    });
    