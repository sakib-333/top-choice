/*──1. Imports───────────────────────*/
import OrdersHeader from "../components/OrdersHeader";
import OrdersSummary from "../components/OrdersSummary";
import OrdersTable from "../components/OrdersTable";
import { dummyOrders } from "../dummy-data/orders";

/*──2. My Orders Page Component───────────────────────*/
const UserOrdersPage = () => {
  return (
    <div className="w-full bg-background">
      <div className="mx-auto w-full py-5 sm:px-6 md:py-8">
        {/*──3. Page Header───────────────────────*/}
        <OrdersHeader />

        {/*──4. Orders Summary───────────────────────*/}
        <OrdersSummary orders={dummyOrders} />

        {/*──5. Orders Table───────────────────────*/}
        <OrdersTable orders={dummyOrders} />
      </div>
    </div>
  );
};

export default UserOrdersPage;
