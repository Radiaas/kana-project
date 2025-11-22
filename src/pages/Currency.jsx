import { useEffect, useState } from "react";
import axios from "axios";
import { Card, Row, Col, Form, Button, InputGroup } from "react-bootstrap";
import CurrencyChart from "../components/CurrencyChart";

const API_KEY = "1d3b83f8ef699f567a55b078";
const API_URL = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/USD`;

export default function Currency(){
  const [rates, setRates] = useState({});
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("IDR");
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState(0);

  useEffect(()=> {
    setLoading(true);
    axios.get(API_URL)
      .then(res => {
        setRates(res.data.conversion_rates || {});
      })
      .catch(err => console.error(err))
      .finally(()=> setLoading(false));
  }, []);

  useEffect(() => {
    if(rates && rates[from] && rates[to]) {
      const converted = (amount * (rates[to] / rates[from]));
      setResult(converted);
    }
  }, [amount, from, to, rates]);

  const swapCurrencies = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  const popularCurrencies = ["USD", "EUR", "GBP", "JPY", "IDR", "SGD", "AUD"];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-5">
        <h1 className="gradient-text fw-bold">Currency Converter</h1>
        <p className="lead text-muted">Real-time exchange rates for 150+ currencies</p>
      </div>

      <Card className="p-4 mb-5 border-0 shadow-lg">
        {loading ? (
          <div className="text-center py-4">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-2 text-muted">Loading exchange rates...</p>
          </div>
        ) : (
          <>
            <Row className="g-3 align-items-end">
              <Col md={5}>
                <Form.Label className="fw-semibold">Amount</Form.Label>
                <InputGroup>
                  <Form.Control 
                    type="number" 
                    value={amount} 
                    onChange={(e)=> setAmount(Number(e.target.value))}
                    className="py-3"
                  />
                </InputGroup>
              </Col>
              
              <Col md={3}>
                <Form.Label className="fw-semibold">From</Form.Label>
                <Form.Select 
                  value={from} 
                  onChange={(e)=> setFrom(e.target.value)}
                  className="py-3"
                >
                  {popularCurrencies.map(k => 
                    <option key={k} value={k}>{k} - {getCurrencyName(k)}</option>
                  )}
                </Form.Select>
              </Col>
              
              <Col md={1} className="text-center">
                <Button 
                  variant="outline-primary" 
                  onClick={swapCurrencies}
                  className="rounded-circle"
                  style={{width: '50px', height: '50px'}}
                >
                  ⇄
                </Button>
              </Col>
              
              <Col md={3}>
                <Form.Label className="fw-semibold">To</Form.Label>
                <Form.Select 
                  value={to} 
                  onChange={(e)=> setTo(e.target.value)}
                  className="py-3"
                >
                  {popularCurrencies.map(k => 
                    <option key={k} value={k}>{k} - {getCurrencyName(k)}</option>
                  )}
                </Form.Select>
              </Col>
            </Row>

            <div className="mt-5 p-4 bg-primary bg-opacity-10 rounded-3">
              <div className="text-center">
                <h4 className="fw-bold mb-2">
                  {amount.toLocaleString()} {from} =
                </h4>
                <h2 className="gradient-text fw-bold">
                  {result.toLocaleString(undefined, {maximumFractionDigits: 2})} {to}
                </h2>
                <small className="text-muted">
                  1 {from} = {(rates[to] / rates[from]).toFixed(6)} {to}
                </small>
              </div>
            </div>
          </>
        )}
      </Card>

      <CurrencyChart rates={rates} />
    </div>
  );
}

function getCurrencyName(code) {
  const names = {
    USD: "US Dollar",
    EUR: "Euro",
    GBP: "British Pound",
    JPY: "Japanese Yen",
    IDR: "Indonesian Rupiah",
    SGD: "Singapore Dollar",
    AUD: "Australian Dollar"
  };
  return names[code] || code;
}