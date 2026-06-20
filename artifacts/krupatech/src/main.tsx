import { createRoot } from "react-dom/client";
import { Switch, Route } from "wouter";
import App from "./App";
import QuotePage from "./QuotePage";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <Switch>
    <Route path="/quote" component={QuotePage} />
    <Route component={App} />
  </Switch>
);
