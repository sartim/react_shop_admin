import React from 'react';
import Header from "../HeaderPage/HeaderPage";
import {FabPage} from "../FabPage";
import SideNav from "../LeftSideNavPage/LeftSideNavPage";
import Script from "../../_helpers/script";

class ProfileVieWPage extends React.Component<any, any> {

     componentDidMount() {
         Script.toggle();
         Script.collapse();
     }

    render() {
        const account = JSON.parse(localStorage.getItem('user') || 'null');
        const user = account?.user || account || {};
        const username = user.username || user.name || 'User';
        const email = user.email || '';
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
                      <a href="#!" className="breadcrumb">Profile</a>
                    </div>
                  </div>
                </nav>
                <SideNav />
                <section id="content">
                  <div className="container">
                    <div className="row" style={{ marginTop: '20px' }}>
                      <div className="col s12 m8 l6">
                        <div className="card">
                          <div className="card-content">
                            <div className="valign-wrapper" style={{ marginBottom: '20px' }}>
                              <img
                                src="/assets/admin-assets/img/default_user.png"
                                alt={username}
                                className="circle responsive-img"
                                style={{ width: '64px', height: '64px', marginRight: '16px' }}
                              />
                              <div>
                                <span className="card-title" style={{ marginBottom: '4px' }}>{username}</span>
                                <span className="grey-text">{role}</span>
                              </div>
                            </div>
                            <ul className="collection">
                              <li className="collection-item">
                                <strong>Username:</strong> {username}
                              </li>
                              {email && (
                                <li className="collection-item">
                                  <strong>Email:</strong> {email}
                                </li>
                              )}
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

export { ProfileVieWPage };
