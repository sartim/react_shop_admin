import React from 'react';
import config from 'config';
import Header from "../HeaderPage/HeaderPage";
import {FabPage} from "../FabPage";
import LeftSideNavPage from "../LeftSideNavPage/LeftSideNavPage";

class SettingsViewPage extends React.Component<any, any> {

    render() {
        const account = JSON.parse(localStorage.getItem('user') || 'null');
        const user = account?.user || account || {};
        const email = user.email || '—';
        const role = user.role?.name || user.role || 'Admin';

        return (
            <div>
            <Header />
            <div id="main">
              <div className="wrapper">
                <nav style={{height: '100px'}}>
                  <div className="nav-wrapper" style={{ 'padding': '20px'}}>
                    <div className="col s12">
                      <a href="/" className="breadcrumb">Dashboard</a>
                      <a href="#!" className="breadcrumb">Settings</a>
                    </div>
                  </div>
                </nav>
                <LeftSideNavPage />
                <section id="content">
                  <div className="container">
                    <div className="row" style={{ marginTop: '20px' }}>
                      <div className="col s12 m6">
                        <div className="card">
                          <div className="card-content">
                            <span className="card-title">API &amp; Payments</span>
                            <ul className="collection">
                              <li className="collection-item">
                                <strong>API Base URL:</strong> {config.apiUrl}
                              </li>
                              <li className="collection-item">
                                <strong>Default Currency:</strong> KES
                              </li>
                              <li className="collection-item">
                                <strong>Payment Provider:</strong> M-PESA Daraja (STK Push)
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="col s12 m6">
                        <div className="card">
                          <div className="card-content">
                            <span className="card-title">Session</span>
                            <ul className="collection">
                              <li className="collection-item">
                                <strong>Signed in as:</strong> {email}
                              </li>
                              <li className="collection-item">
                                <strong>Role:</strong> {role}
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            </div>
            <FabPage />
          </div>
        );
    }
}

export { SettingsViewPage };
