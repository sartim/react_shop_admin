import React from 'react';
import { connect } from 'react-redux';
import { Link } from 'react-router-dom';
import Header from '../HeaderPage/HeaderPage';
import { FabPage } from '../FabPage';
import LeftSideNavPage from '../LeftSideNavPage/LeftSideNavPage';
import { BreadCrumbPage } from '../BreadCrumbPage';
import { userActions } from '../../_actions';

class UserRolePage extends React.Component<any, any> {
  componentDidMount() {
    this.props.dispatch(userActions.getUsers());
  }

  render() {
    const { users } = this.props;
    const allUsers =
      users?.items?.results ||
      users?.results ||
      (Array.isArray(users?.items) ? users.items : []);

    const breadcrumbs = (
      <Link to="/user/role" className="breadcrumb">
        User Roles
      </Link>
    );

    const roleCounts: Record<string, number> = {};
    allUsers.forEach((u: any) => {
      const roles = Array.isArray(u.roles) && u.roles.length > 0
        ? u.roles
            .map((r: any) => (typeof r === 'object' ? (r?.name || r?.role?.name || '') : String(r || '')))
            .filter(Boolean)
        : [];
      const finalRoles = roles.length > 0 ? roles : ['STANDARD'];
      finalRoles.forEach((roleName: string) => {
        roleCounts[roleName] = (roleCounts[roleName] || 0) + 1;
      });
    });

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
                <div className="row" style={{ marginTop: '20px' }}>
                  {Object.keys(roleCounts).map((roleName) => (
                    <div className="col s12 m4 l3" key={roleName}>
                      <div className="card">
                        <div className="card-content light-blue white-text">
                          <p className="card-stats-title">{roleName}</p>
                          <h4 className="card-stats-number">{roleCounts[roleName]}</h4>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="card">
                  <div className="card-content">
                    <span className="card-title">Role Assignments</span>
                    <table className="responsive-table striped highlight">
                      <thead>
                        <tr>
                          <th>NAME</th>
                          <th>EMAIL</th>
                          <th>ROLES</th>
                          <th>STATUS</th>
                        </tr>
                      </thead>
                      <tbody>
                        {allUsers.length === 0 ? (
                          <tr>
                            <td colSpan={4} className="center-align grey-text">
                              No users available
                            </td>
                          </tr>
                        ) : (
                          allUsers.map((u: any) => {
                            const fullName =
                              [u.first_name, u.last_name].filter(Boolean).join(' ') ||
                              u.username ||
                              '—';
                            const roleNames =
                              Array.isArray(u.roles) && u.roles.length > 0
                                ? u.roles
                                    .map((r: any) => (typeof r === 'object' ? (r?.name || r?.role?.name || '') : String(r || '')))
                                    .filter(Boolean)
                                : [];
                            const roles = roleNames.length > 0 ? roleNames.join(', ') : 'STANDARD';
                            return (
                              <tr key={u.id}>
                                <td>{fullName}</td>
                                <td>{u.email}</td>
                                <td>{roles}</td>
                                <td>
                                  <span
                                    className={`new badge ${u.is_active ? 'green' : 'grey'}`}
                                    data-badge-caption=""
                                  >
                                    {u.is_active ? 'ACTIVE' : 'INACTIVE'}
                                  </span>
                                </td>
                              </tr>
                            );
                          })
                        )}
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

function mapStateToProps(state: any) {
  return { users: state.users || {} };
}

const connectedUserRolePage = connect(mapStateToProps)(UserRolePage);
export { connectedUserRolePage as UserRolePage };
