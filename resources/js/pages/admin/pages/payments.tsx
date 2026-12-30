import { StatusBadge } from "@/components/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { payments } from "@/data/instasolve";


const formatBdt = (amount: number) => `৳${amount.toLocaleString("en-BD")}`;
const Payments = () => {
  return (
      <Card className="overflow-hidden">
          <CardHeader>
              <CardTitle className="text-base">Payment records</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
              <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 text-xs text-slate-500 uppercase">
                          <tr>
                              <th className="px-5 py-3">Booking</th>
                              <th className="px-5 py-3">Customer</th>
                              <th className="px-5 py-3">Provider</th>
                              <th className="px-5 py-3">Method</th>
                              <th className="px-5 py-3">Service charge</th>
                              <th className="px-5 py-3">Commission</th>
                              <th className="px-5 py-3">Provider payout</th>
                              <th className="px-5 py-3">Status</th>
                          </tr>
                      </thead>
                      <tbody className="divide-y">
                          {payments.map((payment) => (
                              <tr key={payment.id}>
                                  <td className="px-5 py-4 font-semibold">
                                      IS-260122
                                      {String(payment.bookingId).padStart(
                                          2,
                                          "0",
                                      )}
                                  </td>
                                  <td className="px-5 py-4">
                                      {payment.customerName}
                                  </td>
                                  <td className="px-5 py-4">
                                      {payment.providerName}
                                  </td>
                                  <td className="px-5 py-4">
                                      {payment.method}
                                  </td>
                                  <td className="px-5 py-4">
                                      {formatBdt(payment.amount)}
                                  </td>
                                  <td className="px-5 py-4">
                                      {formatBdt(payment.commission)}
                                  </td>
                                  <td className="px-5 py-4 font-medium">
                                      {formatBdt(payment.providerPayout)}
                                  </td>
                                  <td className="px-5 py-4">
                                      <StatusBadge status={payment.status} />
                                  </td>
                              </tr>
                          ))}
                      </tbody>
                  </table>
              </div>
          </CardContent>
      </Card>
  );
}

export default Payments