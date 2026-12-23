import React from 'react';
import { connect } from 'react-redux';
import LeftSideNavPage from '../LeftSideNavPage/LeftSideNavPage'
import Header from '../HeaderPage/HeaderPage'
import Script from "../../_helpers/script";
import { FabPage } from "../FabPage";
import Link from "react-router-dom/es/Link";
import {PaginationPage} from "../PaginationPage";
import {BreadCrumbPage} from "../BreadCrumbPage";
import {ModalPage} from "../ModalPage";
import {orderActions} from "../../_actions";
import {orderService} from "../../_services";

const KENYAN_PHONE_RE = /^(?:\+?254|0)(7\d{8}|1\d{8})$/;

class OrderListPage extends React.Component<any, any> {

    constructor(props) {
        super(props);
        this.state = {
            selectedOrder: null,
            phone: '',
            phoneError: '',
            confirmStep: false,
            submitting: false,
            paymentError: '',
            transactions: [],
            paymentStatus: null,
            loadingPayments: false,
        };
    }
    componentDidMount() {
        // Add important scripts for layout
        Script.toggle();
        Script.collapse();
        Script.fab();
        this.editOrder = this.editOrder.bind(this);
        this.deleteOrder = this.deleteOrder.bind(this);
        this.props.dispatch(orderActions.getAll());
    }

    editOrder(id) {

    }

    deleteOrder(id) {

    }

    openPaymentPanel(order: any) {
        this.setState({
            selectedOrder: order,
            phone: '',
            phoneError: '',
            confirmStep: false,
            submitting: false,
            paymentError: '',
            transactions: [],
            paymentStatus: order.payment_status || 'UNPAID',
        });
        this.refreshPayments(order.id);
    }

    closePaymentPanel() {
        this.setState({ selectedOrder: null, confirmStep: false, paymentError: '', phoneError: '' });
    }

    refreshPayments(orderId: number) {
        this.setState({ loadingPayments: true });
        orderService.getOrderPayments(orderId)
            .then((res: any) => {
                this.setState({
                    loadingPayments: false,
                    paymentStatus: res.payment_status || 'UNPAID',
                    transactions: res.transactions || [],
                });
            })
            .catch((err: any) => {
                this.setState({
                    loadingPayments: false,
                    paymentError: err?.toString() || 'Failed to load payment status',
                });
            });
    }

    validateAndConfirm() {
        const cleaned = (this.state.phone || '').replace(/[\s\-()]/g, '');
        if (!KENYAN_PHONE_RE.test(cleaned)) {
            this.setState({ phoneError: 'Enter a valid Kenyan number (e.g. 0712345678 or 254712345678).' });
            return;
        }
        this.setState({ phoneError: '', confirmStep: true });
    }

    submitMpesaPayment() {
        const { selectedOrder, phone } = this.state;
        if (!selectedOrder) return;
        this.setState({ submitting: true, paymentError: '' });
        orderService.initiateMpesaPayment(selectedOrder.id, phone)
            .then((res: any) => {
                const tx = res.transaction;
                this.setState((prev: any) => ({
                    submitting: false,
                    confirmStep: false,
                    transactions: tx ? [tx, ...prev.transactions.filter((t: any) => t.id !== tx.id)] : prev.transactions,
                }));
            })
            .catch((err: any) => {
                this.setState({
                    submitting: false,
                    confirmStep: false,
                    paymentError: err?.toString() || 'Failed to initiate M-Pesa STK Push',
                });
            });
    }

    render() {
        const { orders } = this.props;
        const all_orders = orders?.items?.results || orders?.results || (Array.isArray(orders?.items) ? orders.items : []);
        const confirm = <button className="modal-close btn-flat" onClick={() => this.deleteOrder(this.state.id)}>Ok</button>;
        const cancel = <button className="modal-close btn-flat">Cancel</button>;
        const breadcrumbs = <Link to="/order/list" className="breadcrumb">Order List</Link>;

        return (
          <div>
            <Header />
            <FabPage />
            <ModalPage header="Confirm" message="Are you sure you want to delete?" confirm={confirm} cancel={cancel} />
            <div id="main">
              <div className="wrapper">
                <BreadCrumbPage breadcrumbs={breadcrumbs} />
                <LeftSideNavPage />
                  <section id="content">
                    <div className="container">
                      <div className="section">
                        <div className="col s12">
                          <table className="responsive-table striped highlight">
                            <thead>
                              <tr>
                                <th>ID</th>
                                <th>ITEM</th>
                                <th>CATEGORY</th>
                                <th>STATUS</th>
                                <th>CREATED DATE</th>
                                <th>ACTION</th>
                              </tr>
                            </thead>
                            <tbody>
                              {all_orders.map((order: any) => {
                                const isPaid = order.payment_status === 'PAID';
                                const isCancelled = String(order.status?.name || order.status || '').toUpperCase() === 'CANCELLED';
                                const eligible = !isPaid && !isCancelled;
                                return (
                                <tr key={order.id}>
                                  <td>{order.id}</td>
                                  <td>{order.items?.length ? order.items.map((i: any) => i.product?.name || i.product_id).join(', ') : `Order #${order.id}`}</td>
                                  <td>{order.category?.name || order.category || '-'}</td>
                                  <td>
                                    {order.status?.name || order.status || order.status_id || '-'}
                                    <span className={`new badge ${isPaid ? 'green' : 'orange'}`} data-badge-caption="">
                                      {order.payment_status || 'UNPAID'}
                                    </span>
                                  </td>
                                  <td>{order.created_at || order.created_date || '-'}</td>
                                  <td>
                                    <button className="btn-small blue" style={{ marginRight: '6px' }} onClick={() => this.openPaymentPanel(order)}>Details</button>
                                    {eligible && (
                                      <button className="btn-small green" onClick={() => this.openPaymentPanel(order)}>Pay M-Pesa</button>
                                    )}
                                  </td>
                                </tr>
                                );
                              })}
                            </tbody>
                          </table>
                          {this.state.selectedOrder && (
                            <div className="card" style={{ marginTop: '24px' }}>
                              <div className="card-content">
                                <span className="card-title">
                                  Order #{this.state.selectedOrder.id} — M-Pesa Payment ({this.state.paymentStatus})
                                </span>
                                <p>
                                  <strong>Amount:</strong> KES {this.state.selectedOrder.order_total || 'Computed on server'}
                                </p>
                                {this.state.paymentError && (
                                  <div className="card-panel red lighten-4 red-text text-darken-4" style={{ padding: '10px', marginTop: '10px' }}>
                                    {this.state.paymentError}
                                  </div>
                                )}
                                {this.state.paymentStatus !== 'PAID' && (
                                  <div style={{ marginTop: '16px' }}>
                                    <div className="input-field">
                                      <input
                                        id="mpesa-phone"
                                        type="text"
                                        placeholder="e.g. 0712345678 or 254712345678"
                                        value={this.state.phone}
                                        disabled={this.state.submitting || this.state.confirmStep}
                                        onChange={(e) => this.setState({ phone: e.target.value, phoneError: '' })}
                                      />
                                      {this.state.phoneError && (
                                        <span className="red-text">{this.state.phoneError}</span>
                                      )}
                                    </div>
                                    {!this.state.confirmStep ? (
                                      <button className="btn green" onClick={() => this.validateAndConfirm()}>
                                        Continue to Confirm
                                      </button>
                                    ) : (
                                      <div>
                                        <p>Send STK Push to <strong>{this.state.phone}</strong>?</p>
                                        <button
                                          className="btn green"
                                          style={{ marginRight: '8px' }}
                                          disabled={this.state.submitting}
                                          onClick={() => this.submitMpesaPayment()}
                                        >
                                          {this.state.submitting ? 'Sending STK Push...' : 'Confirm & Send STK Push'}
                                        </button>
                                        <button
                                          className="btn-flat"
                                          disabled={this.state.submitting}
                                          onClick={() => this.setState({ confirmStep: false })}
                                        >
                                          Back
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                )}
                                <div style={{ marginTop: '20px' }}>
                                  <button
                                    className="btn-small blue lighten-1"
                                    disabled={this.state.loadingPayments}
                                    onClick={() => this.refreshPayments(this.state.selectedOrder.id)}
                                  >
                                    {this.state.loadingPayments ? 'Refreshing...' : 'Refresh Payment Status'}
                                  </button>
                                  <button className="btn-flat right" onClick={() => this.closePaymentPanel()}>
                                    Close
                                  </button>
                                </div>
                                {this.state.transactions.length > 0 && (
                                  <ul className="collection" style={{ marginTop: '16px' }}>
                                    {this.state.transactions.map((tx: any) => (
                                      <li key={tx.id} className="collection-item">
                                        <strong>{tx.status}</strong> — KES {tx.amount} ({tx.phone_number})
                                        {tx.mpesa_receipt_number && <span> | Receipt: <strong>{tx.mpesa_receipt_number}</strong></span>}
                                        {tx.checkout_request_id && <div className="grey-text" style={{ fontSize: '12px' }}>Ref: {tx.checkout_request_id}</div>}
                                        {tx.result_desc && <div className="grey-text" style={{ fontSize: '12px' }}>{tx.result_desc}</div>}
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            </div>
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

function mapStateToProps(state) {
    const orders = state.orders || state.order || {};

    return { orders };
}

const connectedOrderListPage = connect(mapStateToProps)(OrderListPage);
export { connectedOrderListPage as OrderListPage };
