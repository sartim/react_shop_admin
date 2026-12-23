import React from 'react';
import { connect } from 'react-redux';
import { Link } from 'react-router-dom';
import Header from '../HeaderPage/HeaderPage';
import { FabPage } from '../FabPage';
import LeftSideNavPage from '../LeftSideNavPage/LeftSideNavPage';
import { BreadCrumbPage } from '../BreadCrumbPage';
import { productActions } from '../../_actions';

class ProductReportPage extends React.Component<any, any> {
  componentDidMount() {
    this.props.dispatch(productActions.getProducts());
  }

  render() {
    const { products } = this.props;
    const allProducts =
      products?.items?.results ||
      products?.results ||
      (Array.isArray(products?.items) ? products.items : []);

    const totalProducts = allProducts.length;
    const totalStock = allProducts.reduce(
      (sum: number, p: any) => sum + Number(p.items || 0),
      0
    );
    const inventoryValue = allProducts.reduce(
      (sum: number, p: any) => sum + Number(p.price || 0) * Number(p.items || 0),
      0
    );
    const lowStock = allProducts.filter((p: any) => Number(p.items || 0) <= 10);

    const breadcrumbs = (
      <Link to="/product/report" className="breadcrumb">
        Product Report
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
                <div className="row" style={{ marginTop: '20px' }}>
                  <div className="col s12 m6 l3">
                    <div className="card">
                      <div className="card-content light-blue white-text">
                        <p className="card-stats-title">Total Products</p>
                        <h4 className="card-stats-number">{totalProducts}</h4>
                      </div>
                    </div>
                  </div>
                  <div className="col s12 m6 l3">
                    <div className="card">
                      <div className="card-content teal white-text">
                        <p className="card-stats-title">Total Stock</p>
                        <h4 className="card-stats-number">{totalStock}</h4>
                      </div>
                    </div>
                  </div>
                  <div className="col s12 m6 l3">
                    <div className="card">
                      <div className="card-content green white-text">
                        <p className="card-stats-title">Inventory Value</p>
                        <h4 className="card-stats-number" style={{ fontSize: '1.5rem' }}>
                          KES {inventoryValue.toLocaleString()}
                        </h4>
                      </div>
                    </div>
                  </div>
                  <div className="col s12 m6 l3">
                    <div className="card">
                      <div className="card-content orange white-text">
                        <p className="card-stats-title">Low Stock (&le; 10)</p>
                        <h4 className="card-stats-number">{lowStock.length}</h4>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="card">
                  <div className="card-content">
                    <span className="card-title">Inventory Breakdown</span>
                    <table className="responsive-table striped highlight">
                      <thead>
                        <tr>
                          <th>NAME</th>
                          <th>BRAND</th>
                          <th>CATEGORY</th>
                          <th>PRICE (KES)</th>
                          <th>STOCK</th>
                          <th>VALUE (KES)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {allProducts.length === 0 ? (
                          <tr>
                            <td colSpan={6} className="center-align grey-text">
                              No products available
                            </td>
                          </tr>
                        ) : (
                          allProducts.map((product: any) => {
                            const qty = Number(product.items || 0);
                            const price = Number(product.price || 0);
                            return (
                              <tr key={product.id}>
                                <td>{product.name}</td>
                                <td>{product.brand || '—'}</td>
                                <td>
                                  {typeof product.category === 'object'
                                    ? product.category?.name || '—'
                                    : product.category || '—'}
                                </td>
                                <td>{price.toLocaleString()}</td>
                                <td>
                                  <span
                                    className={`new badge ${qty <= 10 ? 'orange' : 'green'}`}
                                    data-badge-caption=""
                                  >
                                    {qty}
                                  </span>
                                </td>
                                <td>{(price * qty).toLocaleString()}</td>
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
  return { products: state.products || {} };
}

const connectedProductReportPage = connect(mapStateToProps)(ProductReportPage);
export { connectedProductReportPage as ProductReportPage };
