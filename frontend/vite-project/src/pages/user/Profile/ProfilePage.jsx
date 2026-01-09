import { useEffect, useState } from "react";
import {
  Container,
  Card,
  Form,
  Button,
  Row,
  Col,
  Nav,
  Tab
} from "react-bootstrap";
import { toast } from "react-toastify";
import styles from "./profilePage.module.css";
import {
  getProfile,
  updatePassword,
  updateProfile
} from "../../../services/api/profile.service";

const ProfilePage = () => {
  const [loading, setLoading] = useState(true);

  const [profile, setProfile] = useState({
    username: "",
    email: "",
    phone: "",
    isAdmin: false,
    createdAt: "",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
  });

  useEffect(() => {
    (async () => {
      try {
        const res = await getProfile();
        setProfile(res.data);
      } catch {
        toast.error("Failed to load profile");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await updateProfile({
        username: profile.username,
        email: profile.email,
      });
      setProfile(res.data);
      toast.success("Profile updated");
    } catch {
      toast.error("Failed to update profile");
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    try {
      await updatePassword(passwordData);
      toast.success("Password changed");
      setPasswordData({ currentPassword: "", newPassword: "" });
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to change password");
    }
  };

  if (loading) return <p className={styles.loadingText}>Loading profile...</p>;

  return (
    <Container className={styles.profileContainer}>
      {/* HEADER CARD */}
      <Card className={styles.headerCard}>
        <Card.Body className={styles.headerBody}>
          <div className={styles.avatar}>
            {profile.username?.charAt(0).toUpperCase()}
          </div>

          <div>
            <h3 className={styles.username}>{profile.username}</h3>
            <p className={styles.email}>{profile.email}</p>
            <span className={styles.joinedDate}>
              Joined {new Date(profile.createdAt).toLocaleDateString()}
            </span>
          </div>
        </Card.Body>
      </Card>

      {/* CONTENT */}
      <Tab.Container defaultActiveKey="account">
        <Row className="g-4">
          {/* SIDEBAR */}
          <Col lg={3}>
            <Card className={styles.sideCard}>
              <Nav variant="pills" className="flex-column">
                <Nav.Link eventKey="account" className={styles.navLink}>
                  Account Settings
                </Nav.Link>
                <Nav.Link eventKey="security" className={styles.navLink}>
                  Security & Password
                </Nav.Link>
              </Nav>
            </Card>
          </Col>

          {/* MAIN */}
          <Col lg={9}>
            <Tab.Content className={styles.fadeIn}>
              <Tab.Pane eventKey="account">
                <Card className={styles.customCard}>
                  <Card.Body>
                    <h5 className={styles.sectionTitle}>Personal Information</h5>

                    <Form onSubmit={handleProfileSubmit}>
                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label className={styles.formLabel}>
                              Username
                            </Form.Label>
                            <Form.Control
                              value={profile.username}
                              onChange={(e) =>
                                setProfile({ ...profile, username: e.target.value })
                              }
                              className={styles.formControl}
                            />
                          </Form.Group>
                        </Col>

                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label className={styles.formLabel}>
                              Phone Number
                            </Form.Label>
                            <Form.Control
                              value={profile.phone}
                              disabled
                              className={styles.formControl}
                            />
                          </Form.Group>
                        </Col>

                        <Col md={12}>
                          <Form.Group className="mb-3">
                            <Form.Label className={styles.formLabel}>
                              Email Address
                            </Form.Label>
                            <Form.Control
                              type="email"
                              value={profile.email}
                              onChange={(e) =>
                                setProfile({ ...profile, email: e.target.value })
                              }
                              className={styles.formControl}
                            />
                          </Form.Group>
                        </Col>
                      </Row>

                      <div className="text-end">
                        <Button type="submit" className={styles.primaryBtn}>
                          Save Changes
                        </Button>
                      </div>
                    </Form>
                  </Card.Body>
                </Card>
              </Tab.Pane>

              <Tab.Pane eventKey="security">
                <Card className={styles.customCard}>
                  <Card.Body>
                    <h5 className={styles.sectionTitle}>Change Password</h5>

                    <Form onSubmit={handlePasswordSubmit}>
                      <Form.Group className="mb-3">
                        <Form.Label className={styles.formLabel}>
                          Current Password
                        </Form.Label>
                        <Form.Control
                          type="password"
                          value={passwordData.currentPassword}
                          onChange={(e) =>
                            setPasswordData({
                              ...passwordData,
                              currentPassword: e.target.value,
                            })
                          }
                          className={styles.formControl}
                        />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label className={styles.formLabel}>
                          New Password
                        </Form.Label>
                        <Form.Control
                          type="password"
                          value={passwordData.newPassword}
                          onChange={(e) =>
                            setPasswordData({
                              ...passwordData,
                              newPassword: e.target.value,
                            })
                          }
                          className={styles.formControl}
                        />
                      </Form.Group>

                      <div className="text-end">
                        <Button type="submit" className={styles.primaryBtn}>
                          Update Password
                        </Button>
                      </div>
                    </Form>
                  </Card.Body>
                </Card>
              </Tab.Pane>
            </Tab.Content>
          </Col>
        </Row>
      </Tab.Container>
    </Container>
  );
};

export default ProfilePage;
