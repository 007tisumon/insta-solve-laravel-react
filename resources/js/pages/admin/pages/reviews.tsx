import { Card, CardContent } from "@/components/ui/card";
import { reviews } from "@/data/instasolve";
import { Star } from "lucide-react";

const Reviews = () => {
  return (
      <div className="grid gap-4 md:grid-cols-2">
          {reviews.map((review) => (
              <Card key={review.id}>
                  <CardContent className="p-5">
                      <div className="flex items-center justify-between">
                          <div>
                              <p className="font-bold">{review.customerName}</p>
                              <p className="text-xs text-slate-500">
                                  {review.serviceName}
                              </p>
                          </div>
                          <span className="flex items-center gap-1 text-sm font-bold">
                              <Star className="size-4 fill-amber-400 text-amber-400" />
                              {review.rating}.0
                          </span>
                      </div>
                      <p className="mt-4 text-sm leading-6 text-slate-600">
                          {review.comment}
                      </p>
                      <p className="mt-3 text-xs text-slate-400">
                          Provider: {review.providerName} · {review.createdAt}
                      </p>
                  </CardContent>
              </Card>
          ))}
      </div>
  );
}

export default Reviews