import { StatusBadge } from "@/components/status-badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { customers } from "@/data/instasolve";

const Customer = () => {
  return (
      <Card>
          <CardHeader>
              <CardTitle className="text-base">Customer management</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
              <div className="divide-y">
                  {customers.map((customer) => (
                      <div
                          key={customer.id}
                          className="flex items-center gap-4 px-5 py-4"
                      >
                          <Avatar>
                              <AvatarImage src={customer.avatar} />
                              <AvatarFallback>
                                  {customer.name.slice(0, 2)}
                              </AvatarFallback>
                          </Avatar>
                          <div className="min-w-0 flex-1">
                              <p className="font-semibold">{customer.name}</p>
                              <p className="text-sm text-slate-500">
                                  {customer.email} · {customer.phone}
                              </p>
                          </div>
                          <StatusBadge status="Verified" />
                      </div>
                  ))}
              </div>
          </CardContent>
      </Card>
  );
}

export default Customer