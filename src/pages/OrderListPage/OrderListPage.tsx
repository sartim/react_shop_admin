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
import config from 'config';

class OrderListPage extends React.Component<any, any> {

    constructor(props) {
        super(props);
        this.state = {};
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

    payWithMpesa(orderId: any) {
        const phone = window.prompt(`Enter M-Pesa phone number (e.g. 2547XXXXXXXX) for Order #${orderId}:`);
        if (!phone) return;
        const amountStr = window.prompt(`Enter amount (KES) for Order #${orderId}:`, '100');
        const amount = Number(amountStr || 100);
        fetch(`${config.apiUrl}/api/v1/payments/mpesa/stk-push`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ order_id: orderId, phone, amount })
        })
            .then(res => res.json())
            .then(data => {
                if (data.status === 'ok') {
                    window.alert(`M-Pesa STK Push sent to ${phone} for Order #${orderId}.`);
                } else {
                    window.alert(`M-Pesa error: ${data.error || 'Failed to initiate STK Push'}`);
                }
            })
            .catch(err => window.alert(`M-Pesa request failed: ${err.message}`));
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
                              {all_orders.map((order: any) => (
                                <tr key={order.id}>
                                  <td>{order.id}</td>
                                  <td>{order.items?.length ? order.items.map((i: any) => i.product?.name || i.product_id).join(', ') : `Order #${order.id}`}</td>
                                  <td>{order.category?.name || order.category || '-'}</td>
                                  <td>{order.status?.name || order.status || order.status_id || '-'}</td>
                                  <td>{order.created_at || order.created_date || '-'}</td>
                                  <td>
                                    <button className="btn-small blue" style={{ marginRight: '6px' }} onClick={() => this.editOrder(order.id)}>View</button>
                                    <button className="btn-small green" onClick={() => this.payWithMpesa(order.id)}>Pay M-Pesa</button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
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
    const { orders } = state;

    return { orders };
}

const connectedOrderListPage = connect(mapStateToProps)(OrderListPage);
export { connectedOrderListPage as OrderListPage };
