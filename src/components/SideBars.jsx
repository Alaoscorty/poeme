import { Link } from "react-router-dom";

function SideBars(){
    return(
        <aside className="left-sidebar">
        {/* <!-- Sidebar scroll--> */}
        <div>
          <div className="brand-logo d-flex align-items-center justify-content-between">
            <a href="./index.html" className="text-nowrap logo-img">
              <img
                src="/assets/images/logos/dark-logo.svg"
                width="180"
                alt=""
              />
            </a>
            <div
              className="close-btn d-xl-none d-block sidebartoggler cursor-pointer"
              id="sidebarCollapse"
            >
              <i className="ti ti-x fs-8"></i>
            </div>
          </div>
          {/* <!-- Sidebar navigation--> */}
          <nav className="sidebar-nav scroll-sidebar" data-simplebar="">
            <ul id="sidebarnav">
              <li className="nav-small-cap">
                <i className="ti ti-dots nav-small-cap-icon fs-4"></i>
                <span className="hide-menu">SYSTEME</span>
              </li>
              <li className="sidebar-item">
                <a
                  className="sidebar-link"
                  href="./"
                  aria-expanded="false"
                >
                  <span>
                    <i className="ti ti-layout-dashboard"></i>
                  </span>
                  <span className="hide-menu">Tableau de bord</span>
                </a>
              </li>
              <li className="nav-small-cap">
                <i className="ti ti-dots nav-small-cap-icon fs-4"></i>
                <span className="hide-menu">BOUTIQUE</span>
              </li>
              <li className="sidebar-item">
                <Link
                  className="sidebar-link"
                  to="/products"
                  aria-expanded="false"
                >
                  <span>
                    <i className="ti ti-article"></i>
                  </span>
                  <span className="hide-menu">Produits</span>
                </Link>
              </li>
              <li className="sidebar-item">
                <Link
                  className="sidebar-link"
                  to="/commandes"
                  aria-expanded="false"
                >
                  <span>
                    <i className="ti ti-alert-circle"></i>
                  </span>
                  <span className="hide-menu">Commandes</span>
                </Link>
              </li>
              <li className="sidebar-item">
                <Link
                  className="sidebar-link"
                  to="/users"
                  aria-expanded="false"
                >
                  <span>
                    <i className="ti ti-cards"></i>
                  </span>
                  <span className="hide-menu">Utilisateurs</span>
                </Link>
              </li>
            </ul>
          </nav>
          {/* <!-- End Sidebar navigation --> */}
        </div>
        {/* <!-- End Sidebar scroll--> */}
      </aside>
    );
}
export default SideBars;