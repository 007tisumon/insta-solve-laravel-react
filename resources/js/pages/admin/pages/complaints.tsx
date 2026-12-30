import { StatusBadge } from "@/components/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { complaints } from "@/data/instasolve";

const Complaints = () => {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-base">Complaints</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
                <div className="divide-y">
                    {complaints.map((complaint) => (
                        <div
                            key={complaint.id}
                            className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                        >
                            <div>
                                <p className="font-semibold">
                                    {complaint.subject}
                                </p>
                                <p className="mt-1 text-sm text-slate-500">
                                    {complaint.bookingReference} ·{" "}
                                    {complaint.customerName}
                                </p>
                            </div>
                            <StatusBadge status={complaint.status} />
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
};

export default Complaints;
