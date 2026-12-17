import { useOutletContext } from "react-router-dom";
import ShopkeeperDashboardOverview from "./ShopkeeperDashboardOverview.jsx";

/** Supplies the overview data owned by the parent shopkeeper dashboard shell. */
export default function ShopkeeperDashboardOverviewRoute() {
  const overviewProps = useOutletContext() || {};
  return <ShopkeeperDashboardOverview {...overviewProps} />;
}