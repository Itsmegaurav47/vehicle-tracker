import React, { Suspense, useContext, useEffect } from "react";
import { BrowserRouter as Router } from "react-router-dom";

import NavBarComponent from "./components/shared/NavBarComponent";
import SideBar from "./components/shared/SideBar";
import { Container, Row, Col, Spinner } from "react-bootstrap";
import "./style/Dashboard.css";
import { LoggedInRoutes, LoggedOutRoutes } from "./Routes";
import Footer from "./components/shared/Footer";
import { AuthContext } from "./context/AuthContext";

function App() {
  const {
    state: { user, isLoadingInAuth },
    getUser,
  } = useContext(AuthContext);

  useEffect(() => {
    (async () => {
      if (!user) await getUser();
    })();
  }, [user]);

  return (
    <Router>
      <NavBarComponent />
      <Container fluid className="h-100">
        <Row className="h-100">
          {user && (
            <Col xs={3} lg={2} id="sidebar-wrapper">
              <SideBar />
            </Col>
          )}
          <Col
            xs={user ? 9 : 12}
            lg={user ? 10 : 12}
            className="h-100 d-flex flex-column mdx rm-scrollbar"
          >
            <div className="content">
              {!isLoadingInAuth && (
                <Suspense
                  fallback={
                    <Spinner
                      size="lg"
                      variant="info"
                      animation="border"
                      className="spinner-center"
                    />
                  }
                >
                  {user ? <LoggedInRoutes /> : <LoggedOutRoutes />}
                </Suspense>
              )}
            </div>
          </Col>
          <Footer />
        </Row>
      </Container>
    </Router>
  );
}

export default App;
