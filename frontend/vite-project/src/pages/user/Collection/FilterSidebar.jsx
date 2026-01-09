import { useState, useEffect, useRef } from "react";
import { Card, Form, Button, Modal } from "react-bootstrap";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faFilter,
    faTimes,
    faChevronDown,
    faChevronUp,
    faSearch,
    faSort,
    faRupeeSign,
    faVenusMars,
    faTags,
    faCheck
} from "@fortawesome/free-solid-svg-icons";
import api from "../../../services/api/axios";
import styles from "./filterSidebar.module.css";
import { CATEGORY_GROUPS } from "../../../constants/categories";

const FilterSidebar = ({ onApply, onClear }) => {
    const [filters, setFilters] = useState({});
    const [category, setCategory] = useState("");
    const [gender, setGender] = useState([]);
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [sort, setSort] = useState("");
    const [attributes, setAttributes] = useState({});
    const [open, setOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedDropdown, setSelectedDropdown] = useState(null);
    const [expandedSections, setExpandedSections] = useState({
        gender: true,
        category: true,
        price: true,
        sort: true
    });

    useEffect(() => {
        const loadFilters = async () => {
            try {
                const res = await api.get("/products/filters");
                setFilters(res.data);
            } catch (error) {
                console.log(error);
            }
        };
        loadFilters();
    }, []);

    // Handle responsive behavior
    useEffect(() => {
        const checkIsMobile = () => {
            setIsMobile(window.innerWidth < 769);
        };

        checkIsMobile();
        window.addEventListener('resize', checkIsMobile);

        return () => window.removeEventListener('resize', checkIsMobile);
    }, []);

    const dynamicAttrs = category ? Object.keys(filters[category] || {}) : [];

    const handleGenderChange = (e) => {
        const value = e.target.value;
        setGender((prev) => {
            if (prev.includes(value)) {
                return prev.filter((g) => g !== value);
            }
            return [...prev, value];
        });
    };

    const handleApply = () => {
        const f = {};

        if (category) f.category = category;
        if (gender.length > 0) f.gender = gender.join(",");
        if (minPrice) f.minPrice = minPrice;
        if (maxPrice) f.maxPrice = maxPrice;

        if (sort === "price_low") f.sort = "price_asc";
        if (sort === "price_high") f.sort = "price_desc";
        if (sort === "newest") f.sort = "newest";

        Object.keys(attributes).forEach((key) => {
            if (attributes[key]) f[key] = attributes[key];
        });

        onApply(f);
        setOpen(false);
    };

    const handleClear = () => {
        setCategory("");
        setGender([]);
        setMinPrice("");
        setMaxPrice("");
        setSort("");
        setAttributes({});
        onClear();
    };

    const toggleSection = (section) => {
        setExpandedSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }));
    };

    const openModalDropdown = (dropdownType) => {
        setSelectedDropdown(dropdownType);
        setModalOpen(true);
    };

    const closeModalDropdown = () => {
        setModalOpen(false);
        setSelectedDropdown(null);
    };

    const selectModalOption = (value) => {
        if (selectedDropdown === 'category') {
            setCategory(value);
            setAttributes({});
        } else if (selectedDropdown === 'sort') {
            setSort(value);
        } else if (selectedDropdown?.startsWith('attribute_')) {
            const attrName = selectedDropdown.replace('attribute_', '');
            setAttributes((prev) => ({
                ...prev,
                [attrName]: value,
            }));
        }
        closeModalDropdown();
    };

    const ModalDropdown = ({ isOpen, onClose, title, options, selectedValue, onSelect }) => (
        <Modal
            show={isOpen}
            onHide={onClose}
            centered
            className={styles.modalDropdown}
            backdrop="static"
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
            >
                <Modal.Header className={styles.modalHeader}>
                    <Modal.Title className={styles.modalTitle}>
                        <FontAwesomeIcon icon={faTags} className={styles.modalIcon} />
                        {title}
                    </Modal.Title>
                    <Button
                        variant="link"
                        onClick={onClose}
                        className={styles.modalCloseBtn}
                    >
                        <FontAwesomeIcon icon={faTimes} />
                    </Button>
                </Modal.Header>

                <Modal.Body className={styles.modalBody}>
                    <div className={styles.modalOptions}>
                        {options.map((option, index) => (
                            <motion.button
                                key={option.value || index}
                                className={`${styles.modalOption} ${selectedValue === option.value ? styles.selected : ''}`}
                                onClick={() => onSelect(option.value)}
                                whileHover={{ scale: 1.02, x: 5 }}
                                whileTap={{ scale: 0.98 }}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <div className={styles.optionContent}>
                                    {option.icon && <FontAwesomeIcon icon={option.icon} className={styles.optionIcon} />}
                                    <span className={styles.optionText}>{option.label}</span>
                                </div>
                                {selectedValue === option.value && (
                                    <FontAwesomeIcon icon={faCheck} className={styles.checkIcon} />
                                )}
                            </motion.button>
                        ))}
                    </div>
                </Modal.Body>
            </motion.div>
        </Modal>
    );

    const FilterSection = ({ title, icon, sectionKey, children, defaultExpanded = true }) => (
        <motion.div
            className={styles.filterSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
        >
            <button
                className={styles.sectionHeader}
                onClick={() => toggleSection(sectionKey)}
                type="button"
            >
                <div className={styles.sectionTitle}>
                    <FontAwesomeIcon icon={icon} className={styles.sectionIcon} />
                    <span>{title}</span>
                </div>
                <FontAwesomeIcon
                    icon={expandedSections[sectionKey] ? faChevronUp : faChevronDown}
                    className={styles.chevronIcon}
                />
            </button>

            <AnimatePresence>
                {expandedSections[sectionKey] && (
                    <motion.div
                        className={styles.sectionContent}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                        <div className={styles.sectionBody}>
                            {children}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );

    return (
        <>
            {/* Mobile Filter Toggle */}
            {isMobile && (
                <motion.button
                    className={styles.filterToggle}
                    onClick={() => setOpen(!open)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <FontAwesomeIcon icon={faFilter} className={styles.filterIcon} />
                    <span>{open ? "Hide Filters" : "Show Filters"}</span>
                    <FontAwesomeIcon icon={open ? faTimes : faSearch} className={styles.toggleIcon} />
                </motion.button>
            )}

            {/* Filter Card */}
            <AnimatePresence>
                {(!isMobile || open) && (
                    <motion.div
                        initial={{ opacity: 0, x: -50, scale: 0.95 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -50, scale: 0.95 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                    >
                        <Card className={styles.filterCard}>
                            <div className={styles.filterHeader}>
                                <FontAwesomeIcon icon={faFilter} className={styles.headerIcon} />
                                <h5 className={styles.filterTitle}>Refine Your Search</h5>
                            </div>

                            <div className={styles.filterBody}>
                                {/* Gender Filter */}
                                <FilterSection title="Gender" icon={faVenusMars} sectionKey="gender">
                                    <div className={styles.checkboxGroup}>
                                        {["Men", "Women"].map((gen) => (
                                            <motion.label
                                                key={gen}
                                                className={styles.checkboxLabel}
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                            >
                                                <input
                                                    type="checkbox"
                                                    value={gen}
                                                    checked={gender.includes(gen)}
                                                    onChange={handleGenderChange}
                                                    className={styles.checkboxInput}
                                                />
                                                <span className={styles.checkboxMark}></span>
                                                <span className={styles.checkboxText}>{gen}</span>
                                            </motion.label>
                                        ))}
                                    </div>
                                </FilterSection>

                                {/* Category Filter */}
                                <FilterSection title="Category" icon={faTags} sectionKey="category">
                                    <motion.button
                                        className={styles.modalTriggerBtn}
                                        onClick={() => openModalDropdown('category')}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <div className={styles.btnContent}>
                                            <span className={styles.btnText}>
                                                {category || "All Categories"}
                                            </span>
                                            <FontAwesomeIcon icon={faChevronDown} className={styles.btnIcon} />
                                        </div>
                                    </motion.button>
                                </FilterSection>

                                {/* Price Filter */}
                                <FilterSection title="Price Range" icon={faRupeeSign} sectionKey="price">
                                    <div className={styles.priceInputs}>
                                        <div className={styles.priceInputGroup}>
                                            <label className={styles.priceLabel}>Min Price</label>
                                            <input
                                                type="number"
                                                value={minPrice}
                                                onChange={(e) => setMinPrice(e.target.value)}
                                                className={styles.priceInput}
                                                placeholder="0"
                                            />
                                        </div>
                                        <div className={styles.priceInputGroup}>
                                            <label className={styles.priceLabel}>Max Price</label>
                                            <input
                                                type="number"
                                                value={maxPrice}
                                                onChange={(e) => setMaxPrice(e.target.value)}
                                                className={styles.priceInput}
                                                placeholder="10000"
                                            />
                                        </div>
                                    </div>
                                </FilterSection>

                                {/* Sort Filter */}
                                <FilterSection title="Sort By" icon={faSort} sectionKey="sort">
                                    <motion.button
                                        className={styles.modalTriggerBtn}
                                        onClick={() => openModalDropdown('sort')}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <div className={styles.btnContent}>
                                            <span className={styles.btnText}>
                                                {sort === 'price_low' ? 'Price: Low to High' :
                                                 sort === 'price_high' ? 'Price: High to Low' :
                                                 sort === 'newest' ? 'Newest First' : 'Default'}
                                            </span>
                                            <FontAwesomeIcon icon={faChevronDown} className={styles.btnIcon} />
                                        </div>
                                    </motion.button>
                                </FilterSection>

                                {/* Dynamic Attributes */}
                                {dynamicAttrs.length > 0 && (
                                    <motion.div
                                        className={styles.dynamicSection}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <hr className={styles.sectionDivider} />
                                        {dynamicAttrs.map((attr) => (
                                            <div key={attr} className={styles.attributeGroup}>
                                                <label className={styles.attributeLabel}>
                                                    {attr.toUpperCase()}
                                                </label>
                                                <motion.button
                                                    className={styles.modalTriggerBtn}
                                                    onClick={() => openModalDropdown(`attribute_${attr}`)}
                                                    whileHover={{ scale: 1.02 }}
                                                    whileTap={{ scale: 0.98 }}
                                                >
                                                    <div className={styles.btnContent}>
                                                        <span className={styles.btnText}>
                                                            {attributes[attr] || "All"}
                                                        </span>
                                                        <FontAwesomeIcon icon={faChevronDown} className={styles.btnIcon} />
                                                    </div>
                                                </motion.button>
                                            </div>
                                        ))}
                                    </motion.div>
                                )}
                            </div>

                            {/* Action Buttons */}
                            <div className={styles.filterActions}>
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Button className={styles.btnApply} onClick={handleApply}>
                                        <FontAwesomeIcon icon={faSearch} className={styles.btnIcon} />
                                        Apply Filters
                                    </Button>
                                </motion.div>
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Button className={styles.btnClear} onClick={handleClear}>
                                        <FontAwesomeIcon icon={faTimes} className={styles.btnIcon} />
                                        Clear All
                                    </Button>
                                </motion.div>
                            </div>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Modal Dropdowns */}
            <ModalDropdown
                isOpen={modalOpen && selectedDropdown === 'category'}
                onClose={closeModalDropdown}
                title="Select Category"
                options={[
                    { value: "", label: "All Categories", icon: faTags },
                    ...CATEGORY_GROUPS.flatMap(group =>
                        group.items.map(item => ({
                            value: item.name,
                            label: item.name,
                            icon: item.icon
                        }))
                    )
                ]}
                selectedValue={category}
                onSelect={selectModalOption}
            />

            <ModalDropdown
                isOpen={modalOpen && selectedDropdown === 'sort'}
                onClose={closeModalDropdown}
                title="Sort Products"
                options={[
                    { value: "", label: "Default", icon: faSort },
                    { value: "price_low", label: "Price: Low to High", icon: faSort },
                    { value: "price_high", label: "Price: High to Low", icon: faSort },
                    { value: "newest", label: "Newest First", icon: faSort }
                ]}
                selectedValue={sort}
                onSelect={selectModalOption}
            />

            {/* Dynamic Attribute Modal Dropdowns */}
            {dynamicAttrs.map((attr) => (
                <ModalDropdown
                    key={attr}
                    isOpen={modalOpen && selectedDropdown === `attribute_${attr}`}
                    onClose={closeModalDropdown}
                    title={`Select ${attr.charAt(0).toUpperCase() + attr.slice(1)}`}
                    options={[
                        { value: "", label: "All", icon: faTags },
                        ...(filters[category]?.[attr]?.map((item) => ({
                            value: item,
                            label: item,
                            icon: faTags
                        })) || [])
                    ]}
                    selectedValue={attributes[attr] || ""}
                    onSelect={selectModalOption}
                />
            ))}
        </>
    );
};

export default FilterSidebar;
