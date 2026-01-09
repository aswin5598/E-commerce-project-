// // import { useState } from "react";
// // import { useNavigate, useLocation } from "react-router-dom";
// // import styles from "./navbarSearch.module.css";

// // const NavbarSearch = () => {
// //     const [search, setSearch] = useState("");
// //     const navigate = useNavigate();
// //     const location = useLocation();

// //     const handleSearch = () => {
// //         const params = new URLSearchParams(location.search);
// //         params.set("search", search.trim());
// //         navigate(`/products?${params.toString()}`);
// //     };

// //     return (
// //         <form
// //             onSubmit={(e) => {
// //                 e.preventDefault();
// //                 handleSearch();
// //             }}
// //             className={styles.searchForm}
// //         >
// //             <input
// //                 type="text"
// //                 className={`form-control me-2 ${styles.searchInput}`}
// //                 value={search}
// //                 onChange={(e) => setSearch(e.target.value)}
// //                 placeholder="Search products..."
// //             />

// //             <button
// //                 className={styles.searchButton}
// //                 type="submit"
// //             >
// //                 Search
// //             </button>
// //         </form>
// //     );
// // };

// // export default NavbarSearch;
// import { useState } from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
// import styles from "./navbarSearch.module.css";

// const NavbarSearch = () => {
//   const [search, setSearch] = useState("");
//   const navigate = useNavigate();
//   const location = useLocation();

//   const handleSearch = () => {
//     const params = new URLSearchParams(location.search);
//     params.set("search", search.trim());
//     navigate(`/products?${params.toString()}`);
//   };

//   return (
//     <form
//       onSubmit={(e) => {
//         e.preventDefault();
//         handleSearch();
//       }}
//       className={styles.searchForm}
//     >
//       {/* LEFT ICON */}
//       <div className={styles.searchIcon}>
//         <FontAwesomeIcon icon={faMagnifyingGlass} />
//       </div>

//       {/* INPUT */}
//       <input
//         type="text"
//         className={styles.searchInput}
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         placeholder="Search products..."
//       />

//       {/* BUTTON */}
//       <button className={styles.searchButton} type="submit">
//         Search
//       </button>
//     </form>
//   );
// };

// export default NavbarSearch;

import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import styles from "./navbarSearch.module.css";

const NavbarSearch = ({ onSearch }) => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = search.trim();
    if (!value) return;

    const params = new URLSearchParams(location.search);
    params.set("search", value);
    navigate(`/products?${params.toString()}`);
    onSearch?.();
  };

  return (
    <form className={styles.searchForm} onSubmit={handleSubmit}>
      <div className={styles.searchWrapper}>
        <input
          type="search"
          className={styles.searchInput}
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit" className={styles.searchButton}>
          <FontAwesomeIcon icon={faMagnifyingGlass} />
        </button>
      </div>
    </form>
  );
};

export default NavbarSearch;
