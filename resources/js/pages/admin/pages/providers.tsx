import { StatusBadge } from "@/components/status-badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { providers } from "@/data/instasolve";
import { Star } from "lucide-react";
import { useState } from "react";

const Providers = () => {
    const [, setVerification] = useState<"Pending" | "Verified" | "Rejected">(
        "Pending",
    );
  return (
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {providers.map((provider) => (
              <Card key={provider.id} className="shadow-sm">
                  <CardContent className="p-5">
                      <div className="flex items-start gap-4">
                          <Avatar className="size-14">
                              <AvatarImage src={provider.avatar} />
                              <AvatarFallback>
                                  {provider.name.slice(0, 2)}
                              </AvatarFallback>
                          </Avatar>
                          <div className="min-w-0 flex-1">
                              <div className="flex justify-between gap-2">
                                  <h3 className="font-bold">{provider.name}</h3>
                                  <StatusBadge
                                      status={provider.verificationStatus}
                                  />
                              </div>
                              <p className="mt-1 text-sm text-slate-500">
                                  {provider.professionalTitle}
                              </p>
                          </div>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2">
                          {provider.skills.slice(0, 3).map((skill) => (
                              <span
                                  key={skill}
                                  className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600"
                              >
                                  {skill}
                              </span>
                          ))}
                      </div>
                      <div className="mt-4 flex items-center justify-between text-sm">
                          <span className="flex items-center gap-1">
                              <Star className="size-4 fill-amber-400 text-amber-400" />
                              {provider.rating}
                          </span>
                          <span className="text-slate-500">
                              {provider.experienceYears} years experience
                          </span>
                      </div>
                      {provider.verificationStatus === "Pending" && (
                          <div className="mt-4 flex gap-2">
                              <Button
                                  size="sm"
                                  onClick={() => setVerification("Verified")}
                                  className="bg-emerald-600"
                              >
                                  Approve
                              </Button>
                              <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => setVerification("Rejected")}
                                  className="text-red-600"
                              >
                                  Reject
                              </Button>
                          </div>
                      )}
                  </CardContent>
              </Card>
          ))}
      </div>
  );
}

export default Providers