import { Route, Switch, useLocation, Redirect } from "wouter";
import { ContentProvider } from "@/context/ContentContext";
import { Home } from "@/pages/home";
import { AdminLogin } from "@/pages/admin/Login";
import { AdminDashboard } from "@/pages/admin/Dashboard";

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const isAuthed = sessionStorage.getItem("isAdminAuthed") === "true";
  if (!isAuthed) {
    return <Redirect to="/admin/login" />;
  }
  return <Component />;
}

export default function App() {
  return (
    <ContentProvider>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/admin/login" component={AdminLogin} />
        <Route path="/admin">
          {() => <ProtectedRoute component={AdminDashboard} />}
        </Route>
        <Route>
          <Redirect to="/" />
        </Route>
      </Switch>
    </ContentProvider>
  );
}
