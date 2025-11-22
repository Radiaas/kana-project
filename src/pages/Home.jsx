export default function Home(){
  return (
    <div className="text-center py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <h1 className="display-5 fw-bold mb-4">FinanceDash</h1>
          <p className="lead mb-5">Real-time currency converter and crypto market dashboard. Fast, simple, and secure.</p>

          <div className="row g-4 mt-4">
            <div className="col-md-6">
              <div className="card p-4 h-100 border-0">
                <div className="card-body text-center">
                  <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '60px', height: '60px'}}>
                    <i className="text-primary">💱</i>
                  </div>
                  <h5 className="fw-bold">Currency Converter</h5>
                  <p className="small-muted mb-3">Convert 150+ currencies with real-time exchange rates</p>
                  <a href="/currency" className="btn btn-outline-primary btn-sm">Get Started</a>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card p-4 h-100 border-0">
                <div className="card-body text-center">
                  <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '60px', height: '60px'}}>
                    <i className="text-success">₿</i>
                  </div>
                  <h5 className="fw-bold">Crypto Market</h5>
                  <p className="small-muted mb-3">Track top cryptocurrencies with live price data</p>
                  <a href="/crypto" className="btn btn-outline-primary btn-sm">Explore Market</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}