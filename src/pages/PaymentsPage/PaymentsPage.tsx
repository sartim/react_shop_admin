import React from 'react';
import { Link } from 'react-router-dom';
import config from 'config';
import { authHeader } from '../../_helpers';
import { handleResponse } from '../../_helpers/response-handler';
import Header from '../HeaderPage/HeaderPage';
import { FabPage } from '../FabPage';
import LeftSideNavPage from '../LeftSideNavPage/LeftSideNavPage';
import { BreadCrumbPage } from '../BreadCrumbPage';

const STATUS_BADGE: Record<string, string> = {
  SUCCESSFUL: 'green',
  PENDING: 'orange',
  FAILED: 'red',
  CANCELLED: 'grey',
  TIMED_OUT: 'brown',
};

class PaymentsPage extends React.Component<any, any> {
  constructor(props: any) {
    super(props);
    this.state = {
      transactions: [],
      statusFilter: '',
      loading: false,
      error: '',
    };
  }

  componentDidMount() {
    this.loadPayments('');
  }

  loadPayments(statusFilter: string) {
    this.setState({ loading: true, error: '', statusFilter });
    const qs = statusFilter ? `?status=${encodeURIComponent(statusFilter)}` : '';
    fetch(`${config.apiUrl}/api/v1/payments${qs}`, {
      method: 'GET',
      headers: authHeader(),
    })
      .then(handleResponse)
      .then((res: any) => {
        this.setState({
          loading: false,
          transactions: res.results || [],
        });
      })
      .catch((err: any) => {
        this.setState({
          loading: false,
          error: err?.toString() || 'Failed to load payments',
        });
      });
  }

  render() {
    const { transactions, statusFilter, loading, error } = this.state;
    const breadcrumbs = (
      <Link to="/payments" className="breadcrumb">
        Payments Ledger
      </Link>
    );

    return (
      <div>
        <Header />
        <FabPage />
        <div id="main">
          <div className="wrapper">
            <BreadCrumbPage breadcrumbs={breadcrumbs} />
            <LeftSideNavPage />
            <section id="content">
              <div className="container">
                <div className="card" style={{ marginTop: '20px' }}>
                  <div className="card-content">
                    <div className="row valign-wrapper" style={{ marginBottom: '12px' }}>
                      <div className="col s12 m6">
                        <span className="card-title" style={{ marginBottom: 0 }}>
                          M-PESA Transactions ({transactions.length})
                        </span>
                      </div>
                      <div className="col s12 m6 right-align">
                        {['', 'PENDING', 'SUCCESSFUL', 'FAILED', 'CANCELLED'].map((st) => (
                          <button
                            key={st || 'ALL'}
                            className={`btn-small ${statusFilter === st ? 'blue' : 'grey lighten-2 black-text'}`}
                            style={{ marginLeft: '4px', marginTop: '4px' }}
                            onClick={() => this.loadPayments(st)}
                          >
                            {st || 'ALL'}
                          </button>
                        ))}
                      </div>
                    </div>

                    {error && (
                      <div className="card-panel red lighten-4 red-text text-darken-4" style={{ padding: '10px' }}>
                        {error}
                      </div>
                    )}

                    {loading ? (
                      <p className="grey-text">Loading transactions...</p>
                    ) : (
                      <table className="responsive-table striped highlight">
                        <thead>
                          <tr>
                            <th>ORDER</th>
                            <th>STATUS</th>
                            <th>AMOUNT (KES)</th>
                            <th>PHONE</th>
                            <th>RECEIPT</th>
                            <th>REF</th>
                            <th>DATE</th>
                          </tr>
                        </thead>
                        <tbody>
                          {transactions.length === 0 ? (
                            <tr>
                              <td colSpan={7} className="center-align grey-text">
                                No transactions recorded yet. Initiate an M-Pesa STK Push from Order List to populate the ledger.
                              </td>
                            </tr>
                          ) : (
                            transactions.map((tx: any) => (
                              <tr key={tx.id}>
                                <td>
                                  <Link to="/order/list">#{tx.order_id}</Link>
                                </td>
                                <td>
                                  <span
                                    className={`new badge ${STATUS_BADGE[tx.status] || 'grey'}`}
                                    data-badge-caption=""
                                  >
                                    {tx.status}
                                  </span>
                                </td>
                                <td>{Number(tx.amount || 0).toLocaleString()}</td>
                                <td>{tx.phone_number}</td>
                                <td>{tx.mpesa_receipt_number || '—'}</td>
                                <td>{tx.checkout_request_id || '—'}</td>
                                <td>{tx.created_at || '—'}</td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    )}
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    );
  }
}

export { PaymentsPage };
