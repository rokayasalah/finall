// bar chart
    const ctx = document.getElementById('myChart');

    new Chart(ctx, {
        type: 'bar',
    data: {
        labels: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    datasets: [{
        data: [50, 40, 15, 45, 35, 48, 65],
    backgroundColor: [
    '#0d6efd',
    '#0d6efd',
    '#0d6efd',
    '#f4b400',
    '#0d6efd',
    '#0d6efd',
    '#0d6efd'
    ],
    borderRadius: 6
                }]
            },
    options: {
        plugins: {
        legend: {display: false }
                },
    scales: {
        y: {
        beginAtZero: true
                    }
                }
            }
        });
// test

const bttn = document.querySelector("#bttn")
const d = document.querySelector("#d")
bttn.addEventListener("click", function (e) {
    // console.log(this)
    // console.log(btn)
    // console.log(e.target)
    // console.log(e)
    d.classList.toggle("d-none")
    bttn.innerText == "Hide" ? bttn.innerText = "Show" : bttn.innerText = "Hide"
})
// 
