import { useState, useEffect } from "react";
import axios from "axios";
import CryptoChart from "./CryptoChart";

export default function Crypto() {
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    axios.get("https://api.coingecko.com/api/v3/coins/markets", {
      params: {
        vs_currency: "usd",
        order: "market_cap_desc",
        per_page: 50,
        page: 1,
        sparkline: false
      }
    })
    .then(res => {
      setData(res.data);
      setFiltered(res.data);
    })
    .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const result = data.filter(coin =>
      coin.name.toLowerCase().includes(search.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(result);
  }, [search, data]);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Loading cryptocurrency data...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-5">
        <h1 className="gradient-text fw-bold">Crypto Market Dashboard</h1>
        <p className="lead text-muted">Live prices, trends, and market insights</p>
      </div>

      <div className="card p-4 mb-4 border-0 shadow-lg">
        <div className="row align-items-center">
          <div className="col-md-6">
            <input
              type="text"
              className="form-control form-control-lg"
              placeholder="🔍 Search crypto..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="col-md-6 text-md-end mt-3 mt-md-0">
            <span className="text-muted">
              Showing {filtered.length} of {data.length} cryptocurrencies
            </span>
          </div>
        </div>
      </div>

      <CryptoChart data={filtered.slice(0, 10)} />

      <div className="card mt-4 p-0 border-0 shadow-lg overflow-hidden">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead style={{background: 'var(--gradient-primary)'}}>
              <tr>
                <th className="ps-4">#</th>
                <th>Cryptocurrency</th>
                <th>Price</th>
                <th>24h Change</th>
                <th>Market Cap</th>
                <th className="pe-4">Last 7d</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((coin, index) => (
                <tr key={coin.id} className="align-middle">
                  <td className="ps-4 fw-semibold text-muted">{index + 1}</td>
                  <td>
                    <div className="d-flex align-items-center">
                      <img 
                        src={coin.image} 
                        width="32" 
                        className="me-3 rounded-circle" 
                        alt={coin.name}
                      />
                      <div>
                        <div className="fw-semibold">{coin.name}</div>
                        <small className="text-muted">{coin.symbol.toUpperCase()}</small>
                      </div>
                    </div>
                  </td>
                  <td className="fw-bold">
                    ${coin.current_price.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 6
                    })}
                  </td>
                  <td>
                    <span className={`badge ${coin.price_change_percentage_24h < 0 ? 
                      "bg-danger" : "bg-success"} p-2`}>
                      {coin.price_change_percentage_24h?.toFixed(2)}%
                    </span>
                  </td>
                  <td className="text-muted">
                    ${coin.market_cap.toLocaleString()}
                  </td>
                  <td className="pe-4">
                    <span className="text-success">📈</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-5">
          <div className="text-muted">
            <h4>No cryptocurrencies found</h4>
            <p>Try adjusting your search terms</p>
          </div>
        </div>
      )}
    </div>
  );
}