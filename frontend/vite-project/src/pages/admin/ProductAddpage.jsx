// import { useState } from "react";
// import { Form, Button, Container, Row, Col, Card } from "react-bootstrap";
// import { toast } from "react-toastify";
// import styles from "./ProductAddPage.module.css";
// import { CATEGORY_GROUPS } from "../../constants/categories";
// import Select from "react-select";
// import { createProduct } from "../../services/api/product.service";

// const ProductAddPage = () => {
//   const [images, setImages] = useState([]);
//   const [previewImages, setPreviewImages] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const [formData, setFormData] = useState({
//     name: "",
//     description: "",
//     price: "",
//     stock: "",
//     category: "",
//     attributes: {},
//     gender: [],
//     isFeatured: false,
//     isNewArrival: false,
//   });

//   const handleInputChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData((p) => ({ ...p, [name]: type === "checkbox" ? checked : value }));
//   };

//   const handleGenderChange = (e) => {
//     const value = e.target.value;
//     setFormData((p) => ({
//       ...p,
//       gender: p.gender.includes(value)
//         ? p.gender.filter((g) => g !== value)
//         : [...p.gender, value],
//     }));
//   };

//   const handleAttributeChange = (key, value) => {
//     setFormData((p) => ({
//       ...p,
//       attributes: { ...p.attributes, [key]: value },
//     }));
//   };

//   const handleImageUpload = (e) => {
//     const files = Array.from(e.target.files);
//     if (images.length + files.length > 5) {
//       toast.error("Maximum 5 images allowed");
//       return;
//     }

//     setImages((p) => [...p, ...files]);
//     setPreviewImages((p) => [...p, ...files.map((f) => URL.createObjectURL(f))]);
//   };

//   const removeImage = (i) => {
//     setImages((p) => p.filter((_, idx) => idx !== i));
//     setPreviewImages((p) => p.filter((_, idx) => idx !== i));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const fd = new FormData();

//       Object.keys(formData).forEach((k) => {
//         if (k === "attributes") fd.append("attributes", JSON.stringify(formData.attributes));
//         else if (k === "gender") formData.gender.forEach((g) => fd.append("gender", g));
//         else fd.append(k, formData[k]);
//       });

//       images.forEach((img) => fd.append("images", img));
//       await createProduct(fd);

//       toast.success("Product created successfully!");
//       setFormData({
//         name: "",
//         description: "",
//         price: "",
//         stock: "",
//         category: "",
//         attributes: {},
//         gender: [],
//         isFeatured: false,
//         isNewArrival: false,
//       });
//       setImages([]);
//       setPreviewImages([]);
//     } catch (err) {
//       toast.error(err?.response?.data?.message || "Failed to create product");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Container className={styles.wrapper}>
//       <h3 className={styles.heading}>Add New Product</h3>

//       <Form onSubmit={handleSubmit}>
//         <Row className="g-3">
//           {/* LEFT */}
//           <Col md={6}>
//             <Card className={styles.card}>
//               <h6 className={styles.sectionTitle}>Product Details</h6>

//               <Form.Group>
//                 <Form.Label className={styles.label}>Product Name</Form.Label>
//                 <Form.Control name="name" value={formData.name} onChange={handleInputChange} className={styles.input} />
//               </Form.Group>

//               <Form.Group>
//                 <Form.Label className={styles.label}>Description</Form.Label>
//                 <Form.Control as="textarea" rows={3} name="description" value={formData.description} onChange={handleInputChange} className={styles.textarea} />
//               </Form.Group>

//               <Row>
//                 <Col>
//                   <Form.Label className={styles.label}>Price</Form.Label>
//                   <Form.Control type="number" name="price" value={formData.price} onChange={handleInputChange} className={styles.input} />
//                 </Col>
//                 <Col>
//                   <Form.Label className={styles.label}>Stock</Form.Label>
//                   <Form.Control type="number" name="stock" value={formData.stock} onChange={handleInputChange} className={styles.input} />
//                 </Col>
//               </Row>

//               <Form.Label className={styles.label}>Category</Form.Label>
//               <Select
//                 placeholder="Select category"
//                 onChange={(opt) => setFormData((p) => ({ ...p, category: opt.value }))}
//                 options={CATEGORY_GROUPS.map((g) => ({
//                   label: g.label,
//                   options: g.items.map((i) => ({ value: i.name, label: i.name })),
//                 }))}
//                 className={styles.reactSelect}
//               />

//               <Form.Label className={styles.label}>Gender</Form.Label>
//               <div className={styles.checkRow}>
//                 <Form.Check label="Men" value="Men" checked={formData.gender.includes("Men")} onChange={handleGenderChange} />
//                 <Form.Check label="Women" value="Women" checked={formData.gender.includes("Women")} onChange={handleGenderChange} />
//               </div>

//               <div className={styles.flagRow}>
//                 <Form.Check label="Featured" name="isFeatured" checked={formData.isFeatured} onChange={handleInputChange} />
//                 <Form.Check label="New Arrival" name="isNewArrival" checked={formData.isNewArrival} onChange={handleInputChange} />
//               </div>
//             </Card>
//           </Col>

//           {/* RIGHT */}
//           <Col md={6}>
//             <Card className={styles.card}>
//               <h6 className={styles.sectionTitle}>Attributes & Images</h6>

//               {Object.keys(formData.attributes).map((k) => (
//                 <div className={styles.attrRow} key={k}>
//                   <input disabled value={k} className={styles.attrKey} />
//                   <input value={formData.attributes[k]} onChange={(e) => handleAttributeChange(k, e.target.value)} className={styles.input} />
//                   <button type="button" className={styles.removeBtn} onClick={() => {
//                     const updated = { ...formData.attributes };
//                     delete updated[k];
//                     setFormData((p) => ({ ...p, attributes: updated }));
//                   }}>✕</button>
//                 </div>
//               ))}

//               <Button className={styles.addAttrBtn} onClick={() => {
//                 const key = prompt("Attribute name");
//                 if (key) handleAttributeChange(key, "");
//               }}>
//                 + Add Attribute
//               </Button>

//               <Form.Label className={styles.label}>Images (max 5)</Form.Label>
//               <Form.Control type="file" multiple onChange={handleImageUpload} className={styles.input} />

//               <div className={styles.previewWrapper}>
//                 {previewImages.map((src, i) => (
//                   <div className={styles.previewBox} key={i}>
//                     <img src={src} alt="" />
//                     <button type="button" onClick={() => removeImage(i)}>✕</button>
//                   </div>
//                 ))}
//               </div>
//             </Card>
//           </Col>
//         </Row>

//         <Button type="submit" disabled={loading} className={styles.submitBtn}>
//           {loading ? "Uploading..." : "Create Product"}
//         </Button>
//       </Form>
//     </Container>
//   );
// };

// export default ProductAddPage;
import { useEffect, useState } from "react";
import { Form, Button, Container, Row, Col, Card } from "react-bootstrap";
import { toast } from "react-toastify";
import Select from "react-select";
import styles from "./ProductAddPage.module.css";
import { CATEGORY_GROUPS } from "../../constants/categories";
import { createProduct } from "../../services/api/product.service";

const ProductAddPage = () => {
  const [images, setImages] = useState([]);
  const [previewImages, setPreviewImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    attributes: {},
    gender: [],
    isFeatured: false,
    isNewArrival: false,
  });

  // -----------------------------
  // CLEANUP IMAGE PREVIEWS
  // -----------------------------
  useEffect(() => {
    return () => {
      previewImages.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previewImages]);

  // -----------------------------
  // INPUT HANDLERS
  // -----------------------------
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((p) => ({
      ...p,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleGenderChange = (e) => {
    const value = e.target.value;
    setFormData((p) => ({
      ...p,
      gender: p.gender.includes(value)
        ? p.gender.filter((g) => g !== value)
        : [...p.gender, value],
    }));
  };

  const handleAttributeChange = (key, value) => {
    setFormData((p) => ({
      ...p,
      attributes: {
        ...p.attributes,
        [key.trim()]: value,
      },
    }));
  };

  // -----------------------------
  // IMAGE HANDLING
  // -----------------------------
  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);

    if (images.length + files.length > 5) {
      toast.error("Maximum 5 images allowed");
      return;
    }

    setImages((p) => [...p, ...files]);
    setPreviewImages((p) => [
      ...p,
      ...files.map((f) => URL.createObjectURL(f)),
    ]);
  };

  const removeImage = (index) => {
    URL.revokeObjectURL(previewImages[index]);
    setImages((p) => p.filter((_, i) => i !== index));
    setPreviewImages((p) => p.filter((_, i) => i !== index));
  };

  // -----------------------------
  // SUBMIT
  // -----------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    // ---- Frontend validation ----
    if (!formData.name || !formData.description) {
      toast.error("Name and description are required");
      return;
    }
    if (!formData.category) {
      toast.error("Please select a category");
      return;
    }
    if (!formData.price || !formData.stock) {
      toast.error("Price and stock are required");
      return;
    }
    if (images.length === 0) {
      toast.error("At least one image is required");
      return;
    }

    setLoading(true);

    try {
      const fd = new FormData();

      fd.append("name", formData.name.trim());
      fd.append("description", formData.description);
      fd.append("price", Number(formData.price));
      fd.append("stock", Number(formData.stock));
      fd.append("category", formData.category);
      fd.append("isFeatured", formData.isFeatured);
      fd.append("isNewArrival", formData.isNewArrival);

      // attributes
      fd.append("attributes", JSON.stringify(formData.attributes));

      // gender (optional – backend-safe)
      formData.gender.forEach((g) => fd.append("gender", g));

      // images
      images.forEach((img) => fd.append("images", img));

      await createProduct(fd);

      toast.success("Product created successfully");

      // Reset
      setFormData({
        name: "",
        description: "",
        price: "",
        stock: "",
        category: "",
        attributes: {},
        gender: [],
        isFeatured: false,
        isNewArrival: false,
      });
      setImages([]);
      setPreviewImages([]);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to create product");
    } finally {
      setLoading(false);
    }
  };

  // -----------------------------
  // JSX
  // -----------------------------
  return (
    <Container className={styles.wrapper}>
      <h3 className={styles.heading}>Add New Product</h3>

      <Form onSubmit={handleSubmit}>
        <Row className="g-3">
          {/* LEFT */}
          <Col md={6}>
            <Card className={styles.card}>
              <h6 className={styles.sectionTitle}>Product Details</h6>

              <Form.Group>
                <Form.Label className={styles.label}>Product Name</Form.Label>
                <Form.Control
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                />
              </Form.Group>

              <Form.Group>
                <Form.Label className={styles.label}>Description</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                />
              </Form.Group>

              <Row>
                <Col>
                  <Form.Label className={styles.label}>Price</Form.Label>
                  <Form.Control
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                  />
                </Col>
                <Col>
                  <Form.Label className={styles.label}>Stock</Form.Label>
                  <Form.Control
                    type="number"
                    name="stock"
                    value={formData.stock}
                    onChange={handleInputChange}
                  />
                </Col>
              </Row>

              <Form.Label className={styles.label}>Category</Form.Label>
              <Select
                value={
                  formData.category
                    ? { label: formData.category, value: formData.category }
                    : null
                }
                onChange={(opt) =>
                  setFormData((p) => ({ ...p, category: opt.value }))
                }
                options={CATEGORY_GROUPS.map((g) => ({
                  label: g.label,
                  options: g.items.map((i) => ({
                    label: i.name,
                    value: i.name,
                  })),
                }))}
              />

              <Form.Label className={styles.label}>Gender</Form.Label>
              <div className={styles.checkRow}>
                <Form.Check
                  label="Men"
                  value="Men"
                  checked={formData.gender.includes("Men")}
                  onChange={handleGenderChange}
                />
                <Form.Check
                  label="Women"
                  value="Women"
                  checked={formData.gender.includes("Women")}
                  onChange={handleGenderChange}
                />
              </div>

              <div className={styles.flagRow}>
                <Form.Check
                  label="Featured"
                  name="isFeatured"
                  checked={formData.isFeatured}
                  onChange={handleInputChange}
                />
                <Form.Check
                  label="New Arrival"
                  name="isNewArrival"
                  checked={formData.isNewArrival}
                  onChange={handleInputChange}
                />
              </div>
            </Card>
          </Col>

          {/* RIGHT */}
          <Col md={6}>
            <Card className={styles.card}>
              <h6 className={styles.sectionTitle}>Attributes & Images</h6>

              {Object.keys(formData.attributes).map((k) => (
                <div className={styles.attrRow} key={k}>
                  <input disabled value={k} />
                  <input
                    value={formData.attributes[k]}
                    onChange={(e) =>
                      handleAttributeChange(k, e.target.value)
                    }
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const updated = { ...formData.attributes };
                      delete updated[k];
                      setFormData((p) => ({
                        ...p,
                        attributes: updated,
                      }));
                    }}
                  >
                    ✕
                  </button>
                </div>
              ))}

              <Button
                type="button"
                onClick={() => {
                  const key = prompt("Attribute name");
                  if (key) handleAttributeChange(key, "");
                }}
              >
                + Add Attribute
              </Button>

              <Form.Label className={styles.label}>Images (max 5)</Form.Label>
              <Form.Control
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
              />

              <div className={styles.previewWrapper}>
                {previewImages.map((src, i) => (
                  <div className={styles.previewBox} key={i}>
                    <img src={src} alt="preview" />
                    <button type="button" onClick={() => removeImage(i)}>
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </Card>
          </Col>
        </Row>

        <Button type="submit" disabled={loading}>
          {loading ? "Uploading..." : "Create Product"}
        </Button>
      </Form>
    </Container>
  );
};

export default ProductAddPage;
