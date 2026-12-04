import config from 'config';
import { authHeader } from '../_helpers';
import { handleResponse } from "../_helpers/response-handler";

export const orderService = {
    getAll,
    getById,
    delete: _delete,
    initiateMpesaPayment,
    getOrderPayments,
};

function getAll() {
    const requestOptions = {
        method: 'GET',
        headers: authHeader()
    };
    return fetch(`${config.apiUrl}/api/v1/orders`, requestOptions).then(handleResponse);
}

function getById(id) {
    const requestOptions = {
        method: 'GET',
        headers: authHeader()
    };
    return fetch(`${config.apiUrl}/order/?id=${id}`, requestOptions).then(handleResponse);
}

function _delete(id) {
    const requestOptions = {
        method: 'DELETE',
        headers: authHeader()
    };
    return fetch(`${config.apiUrl}/order/?id=${id}`, requestOptions).then(handleResponse);
}

function initiateMpesaPayment(orderId: number, phone: string) {
    const requestOptions = {
        method: 'POST',
        headers: { ...authHeader(), 'Content-Type': 'application/json' },
        body: JSON.stringify({ order_id: orderId, phone })
    };
    return fetch(`${config.apiUrl}/api/v1/payments/mpesa/stk-push`, requestOptions).then(handleResponse);
}

function getOrderPayments(orderId: number) {
    const requestOptions = {
        method: 'GET',
        headers: authHeader()
    };
    return fetch(`${config.apiUrl}/api/v1/orders/${orderId}/payments`, requestOptions).then(handleResponse);
}
