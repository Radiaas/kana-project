import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler);

export default function CurrencyChart({ rates }){
  const targets = ["IDR","JPY","EUR","GBP","SGD","AUD","CNY","KRW"];
  const labels = targets;
  const data = {
    labels,
    datasets: [
      {
        label: "Exchange Rate vs USD",
        data: labels.map(l => rates[l] || null),
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: true,
        tension: 0.4,
        borderWidth: 3,
        pointBackgroundColor: '#10b981',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 4
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: 'var(--card)',
        titleColor: 'var(--text)',
        bodyColor: 'var(--text)',
        borderColor: 'var(--border)',
        borderWidth: 1
      }
    },
    scales: {
      y: {
        grid: {
          color: 'var(--border)'
        },
        ticks: {
          color: 'var(--muted)'
        }
      },
      x: {
        grid: {
          color: 'var(--border)'
        },
        ticks: {
          color: 'var(--muted)'
        }
      }
    }
  };

  return (
    <div className="card p-4 border-0 shadow-lg">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h5 className="fw-bold mb-0 gradient-text">Currency Comparison (vs USD)</h5>
        <small className="text-muted">Major currencies exchange rates</small>
      </div>
      <div style={{height: 400}}>
        <Line data={data} options={options} />
      </div>
    </div>
  );
}