// import { useContext } from "react";
// import {
//     Navbar,
//     Nav,
//     Container,
//     NavDropdown,
//     Badge,
// } from "react-bootstrap";
// import { NavLink, useNavigate } from "react-router-dom";   // 🔥 Use NavLink
// import NavbarSearch from "./NavbarSearch";
// import { AuthContext } from "../context/AuthContext";
// import { CartContext } from "../context/CartContext";
// import { WishlistContext } from "../context/WishlistContext";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import {
//     faCartShopping,
//     faHeart,
//     faCircleUser,
// } from "@fortawesome/free-solid-svg-icons";

// import styles from "./appbar.module.css";
// import ThemeToggleButton from "./ThemeToggleButton";

// const AppNavbar = () => {
//     const { user, logout } = useContext(AuthContext);
//     const { cartCount } = useContext(CartContext);
//     const { wishlistCount } = useContext(WishlistContext);
//     const navigate = useNavigate()
//     // 🔥 Helper for active class
//     const setActive = ({ isActive }) =>
//         isActive ? `${styles.navlink} ${styles.active}` : styles.navlink;
//     function handleLogout() {
//         logout()
//         navigate('/login')
//     }
//     return (
//         <Navbar
//             className={`${styles.navbar} pb-1`}
//             expand="lg"
//             fixed="top"
//         >
//             <Container >

//                 {/* LOGO */}
//                 <Navbar.Brand as={NavLink} to="/" className={styles.brand}>
//                     E-Cart
//                 </Navbar.Brand>

//                 {/* MOBILE LINKS */}
//                 <Nav className="me-auto gap-2 d-flex flex-row d-lg-none">
//                     <Nav.Link as={NavLink} to="/" className={setActive}>
//                         HOME
//                     </Nav.Link>

//                     <Nav.Link as={NavLink} to="/products" className={setActive}>
//                         PRODUCT VIEW
//                     </Nav.Link>
//                 </Nav>

//                 {/* MOBILE CART */}
//                 <Nav.Link
//                     as={NavLink}
//                     to="/cart"
//                     className={`position-relative ms-auto me-auto fw-semibold d-lg-none ${styles.mobileCart}`}
//                 >
//                     <FontAwesomeIcon icon={faCartShopping} size="lg" />

//                     {cartCount > 0 && user && (
//                         <Badge
//                             className={`${styles.cartBadge} rounded-circle position-absolute d-flex align-items-center justify-content-center`}
//                         >
//                             {cartCount}
//                         </Badge>
//                     )}
//                 </Nav.Link>

//                 {/* TOGGLE */}
//                 <Navbar.Toggle aria-controls="main-navbar"  className={styles.togglerIcon} />

//                 {/* MOBILE SEARCH */}
//                 <div className="d-lg-none w-100 mt-2">
//                     <NavbarSearch />
//                 </div>

//                 <Navbar.Collapse
//                     id="main-navbar"
//                     className="justify-content-between"
//                 >
//                     {/* LEFT MENU (DESKTOP) */}
//                     <Nav className="me-auto d-none d-lg-flex">
//                         <Nav.Link as={NavLink} to="/" className={setActive}>
//                             HOME
//                         </Nav.Link>

//                         <Nav.Link as={NavLink} to="/products" className={setActive}>
//                             PRODUCT VIEW
//                         </Nav.Link>

//                         <Nav.Link as={NavLink} to="/about" className={setActive}>
//                             ABOUT
//                         </Nav.Link>
//                     </Nav>

//                     {/* DESKTOP SEARCH */}
//                     <div className="d-none d-lg-block mx-3">
//                         <NavbarSearch />
//                     </div>

//                     {/* MOBILE MENU */}
//                     <Nav className="d-lg-none">
//                         <div className={styles.themeBtn}>
//                             <ThemeToggleButton />
//                         </div>
//                         <Nav.Link as={NavLink} to="/about" className={setActive} >
//                             ABOUT
//                         </Nav.Link>

//                         {user ? (
//                             <>

//                                 <Nav.Link as={NavLink} to="/wishlist" className={setActive} >
//                                     MY WISHLIST
//                                 </Nav.Link>
//                                 <Nav.Link as={NavLink} to="/orders" className={setActive} >
//                                     MY ORDERS
//                                 </Nav.Link>
//                                 <Nav.Link as={NavLink} to="/profile" className={setActive}>
//                                     PROFILE
//                                 </Nav.Link>
//                                 <Nav.Link onClick={handleLogout} className={styles.navlink}>
//                                     LOGOUT
//                                 </Nav.Link>
//                             </>
//                         ) : (

//                             <Nav.Link as={NavLink} to="/login" className={`${setActive} ${styles.dropdownItem}`}>
//                                 LOGIN
//                             </Nav.Link>
//                         )}
//                     </Nav>

//                     {/* DESKTOP RIGHT SIDE */}
//                     <Nav className="d-none d-lg-flex align-items-center">
//                         {/* WISHLIST DESKTOP */}
//                         <Nav.Link
//                             as={NavLink}
//                             to="/wishlist"
//                             className={`position-relative fw-semibold me-2 ${styles.navlink}`}
//                         >
//                             <FontAwesomeIcon icon={faHeart} size="lg" />

//                             {wishlistCount > 0 && user && (
//                                 <Badge
//                                     className={`${styles.cartBadgeDesktop} rounded-circle position-absolute d-flex align-items-center justify-content-center`}
//                                 >
//                                     {wishlistCount}
//                                 </Badge>
//                             )}
//                         </Nav.Link>

//                         {/* CART DESKTOP */}
//                         <Nav.Link
//                             as={NavLink}
//                             to="/cart"
//                             className={`position-relative fw-semibold me-2 ${styles.navlink}`}
//                         >
//                             <FontAwesomeIcon icon={faCartShopping} size="lg" />

//                             {cartCount > 0 && user && (
//                                 <Badge
//                                     className={`${styles.cartBadgeDesktop} rounded-circle position-absolute d-flex align-items-center justify-content-center`}
//                                 >
//                                     {cartCount}
//                                 </Badge>
//                             )}
//                         </Nav.Link>

//                         {/* PROFILE DROPDOWN */}
//                         <NavDropdown
//                             align="end"
//                             title={
//                                 user ? (
//                                     ` ${user.username}`
//                                 ) : (
//                                     <FontAwesomeIcon
//                                         icon={faCircleUser}
//                                         size="lg"
//                                         style={{ color: "var(--c6)" }}
//                                     />
//                                 )
//                             }
//                         >
//                             {user ? (
//                                 <>
//                                     <div className={styles.themeBtn}>
//                                         <ThemeToggleButton />

//                                     </div>
//                                     <NavDropdown.Item

//                                         as={NavLink}
//                                         to="/wishlist"
//                                         className={`${setActive}  ${styles.dropdownItem}`}
//                                     >
//                                         MY WISHLIST
//                                     </NavDropdown.Item>
//                                     <NavDropdown.Item

//                                         as={NavLink}
//                                         to="/orders"
//                                         className={`${setActive}  ${styles.dropdownItem}`}
//                                     >
//                                         MY ORDERS
//                                     </NavDropdown.Item>
//                                     <NavDropdown.Item
//                                         as={NavLink}
//                                         to="/profile"
//                                         className={`${setActive}  ${styles.dropdownItem}`}
//                                     >
//                                         PROFILE
//                                     </NavDropdown.Item >
//                                     <NavDropdown.Divider className={styles.dropdownDivider} />

//                                     <NavDropdown.Item onClick={handleLogout} className={styles.dropdownItem}>
//                                         LOGOUT
//                                     </NavDropdown.Item>
//                                 </>
//                             ) : (
//                                 <>
//                                     <div className={styles.themeBtn}>
//                                         <ThemeToggleButton />

//                                     </div>
//                                     <NavDropdown.Item
//                                         as={NavLink}
//                                         to="/login"
//                                         className={styles.dropdownItem}
//                                     >
//                                         LOGIN
//                                     </NavDropdown.Item>
//                                 </>

//                             )}
//                         </NavDropdown>
//                     </Nav>
//                 </Navbar.Collapse>
//             </Container>
//         </Navbar>
//     );
// };

// export default AppNavbar;
import { useContext } from "react";
import {
  Navbar,
  Nav,
  Container,
  NavDropdown,
  Badge,
} from "react-bootstrap";
import { NavLink, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCartShopping,
  faHeart,
  faCircleUser,
  faRightFromBracket,
  faUser,
  faBoxOpen,
} from "@fortawesome/free-solid-svg-icons";

import NavbarSearch from "./NavbarSearch";
import ThemeToggleButton from "./ThemeToggleButton";

import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

import styles from "./appbar.module.css";

const AppNavbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { cartCount } = useContext(CartContext);
  const { wishlistCount } = useContext(WishlistContext);
  const navigate = useNavigate();

  const setActive = ({ isActive }) =>
    isActive ? `${styles.navlink} ${styles.active}` : styles.navlink;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Navbar expand="lg" fixed="top" className={styles.navbar}>
      <Container>

        {/* BRAND */}
        <Navbar.Brand as={NavLink} to="/" className={styles.brand}>
          E-Cart
        </Navbar.Brand>

        {/* MOBILE ICONS */}
        <div className="d-flex align-items-center d-lg-none gap-3">
          <NavLink to="/wishlist" className={styles.iconBtn}>
            <FontAwesomeIcon icon={faHeart} />
            {wishlistCount > 0 && user && (
              <Badge className={styles.badge}>{wishlistCount}</Badge>
            )}
          </NavLink>

          <NavLink to="/cart" className={styles.iconBtn}>
            <FontAwesomeIcon icon={faCartShopping} />
            {cartCount > 0 && user && (
              <Badge className={styles.badge}>{cartCount}</Badge>
            )}
          </NavLink>

          <Navbar.Toggle />
        </div>

        <Navbar.Collapse>

          {/* LEFT MENU */}
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/" className={setActive}>
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/products" className={setActive}>
              Products
            </Nav.Link>
            <Nav.Link as={NavLink} to="/about" className={setActive}>
              About
            </Nav.Link>
          </Nav>

          {/* SEARCH */}
          <div className={styles.searchWrap}>
            <NavbarSearch />
          </div>

          {/* RIGHT ACTIONS */}
          <Nav className="align-items-center gap-2">

            <ThemeToggleButton />

            {/* DESKTOP ICONS */}
            <NavLink to="/wishlist" className={`d-none d-lg-block ${styles.iconBtn}`}>
              <FontAwesomeIcon icon={faHeart} />
              {wishlistCount > 0 && user && (
                <Badge className={styles.badge}>{wishlistCount}</Badge>
              )}
            </NavLink>

            <NavLink to="/cart" className={`d-none d-lg-block ${styles.iconBtn}`}>
              <FontAwesomeIcon icon={faCartShopping} />
              {cartCount > 0 && user && (
                <Badge className={styles.badge}>{cartCount}</Badge>
              )}
            </NavLink>

            {/* PROFILE */}
            <NavDropdown
              align="end"
              title={
                user ? (
                  <span className={styles.userName}>{user.username}</span>
                ) : (
                  <FontAwesomeIcon icon={faCircleUser} />
                )
              }
            >
              {user ? (
                <>
                  <NavDropdown.Item as={NavLink} to="/profile">
                    <FontAwesomeIcon icon={faUser} /> Profile
                  </NavDropdown.Item>
                  <NavDropdown.Item as={NavLink} to="/orders">
                    <FontAwesomeIcon icon={faBoxOpen} /> Orders
                  </NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={handleLogout}>
                    <FontAwesomeIcon icon={faRightFromBracket} /> Logout
                  </NavDropdown.Item>
                </>
              ) : (
                <NavDropdown.Item as={NavLink} to="/login">
                  Login
                </NavDropdown.Item>
              )}
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;

