## ReactJS Shop Admin


[![version](https://img.shields.io/badge/version-v0.0.1-orange.svg?style=flat)](https://github.com/sartim/react_shop_admin/issues)

React Shop Admin Dashboard. Content management system for managing an online shop for products which is also a web socket client. To run the server source code locally which is also the web socket client use [this](https://github.com/sartim/flask_shop_api.git) repo

#### Features

* Dashboard stats showing order counts: For today, yesterday, this month, last month, this year
* Dashboard databased graph using Armcharts4 for visualizing daily orders
* Dashboard & stats for high performing products
* Dashboard & stats for income from products
* Tracking login & logout events using Socket.io: Events trigger a notification & view change
* Real-time notification using Socket.io
* Role based access control
* Profile management
* Settings management
* Viewing order progress & changing order status
* List, Add, Update & Delete Products
* List, Add, Update & Delete Product Categories
* List, Add, Update & Delete Users
* List, Add, Update & Delete User Roles
* Full text search

**Setup and running project on dev**

Make sure to create .env file using the .env.example

    $ bower install
    $ yarn install
    $ yarn start

**Build Dev/Prod**
    
    $ yarn build:dev
    $ yarn build:prod


**Demo URL**

`https://react-shop-admin.firebaseapp.com`

###### Login Credentials

email: `demo@mail.com`

password: `qwertytrewq`

## M-PESA STK Push Payment Flow

1. Admin opens **Order List** (`/order/list`) and clicks **Pay M-Pesa** on an eligible (`UNPAID`, non-cancelled) order.
2. Frontend validates the Kenyan phone number (`07XXXXXXXX`, `01XXXXXXXX`, `2547XXXXXXXX`, `+2547XXXXXXXX`) and shows a confirmation step.
3. Frontend calls `POST /api/v1/payments/mpesa/stk-push` with JWT auth; the backend computes the authoritative order total in KES, creates a `PENDING` `PaymentTransaction`, and invokes `mpesa-sdk`.
4. Safaricom Daraja posts the result to `POST /api/v1/payments/mpesa/callback`, which reconciles `PaymentTransaction` (`SUCCESSFUL`, `FAILED`, `CANCELLED`, `TIMED_OUT`) and updates `Order.payment_status` atomically.
5. Admin can click **Refresh Payment Status** (`GET /api/v1/orders/<id>/payments`) to view transaction references, masked phone numbers, and M-PESA receipt numbers.

### Running Tests & Build
```sh
npm test -- --run
npm run build:prod
```
