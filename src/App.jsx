import Index from "./components/index.jsx";
import CreateAccount from "./components/create-account.jsx";
import Login from "./components/login.jsx";
import PostHouse from "./components/post-house.jsx";
import Artisans from "./components/artisans.jsx";
import ListerDashboard from "./components/lister-dashboard.jsx";
import Footer from "./components/footer.jsx";

function App() {
  const path = window.location.pathname.replace(/\/+$/, "").toLowerCase();
  const page = path.endsWith("/post-house") || path.endsWith("/post-house.html")
    ? <PostHouse />
    : path.endsWith("/lister-dashboard") || path.endsWith("/lister-dashboard.html")
      ? <ListerDashboard />
    : path.endsWith("/artisans") || path.endsWith("/artisans.html")
      ? <Artisans />
      : path.endsWith("/create-account") || path.endsWith("/create-account.html") || path.endsWith("/register.html")
        ? <CreateAccount />
        : path.endsWith("/login") || path.endsWith("/login.html")
          ? <Login />
          : <Index />;

  return (
    <>
      {page}
      <Footer />
    </>
  );
}

export default App;
