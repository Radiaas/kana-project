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

export default function CryptoChart({ data }) {
  const chartData = {
    labels: data.map(d => d.symbol.toUpperCase()),
    datasets: [
      {
        label: "Price (USD)",
        data: data.map(d => d.current_price),
        borderWidth: 3,
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#3b82f6',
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
        <h5 className="fw-bold mb-0 gradient-text">Top Crypto Prices</h5>
        <small className="text-muted">Real-time USD prices</small>
      </div>
      <div style={{height: 400}}>
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
}