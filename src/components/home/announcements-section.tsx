import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { announcements } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

export function AnnouncementsSection() {
  return (
    <section id="announcements" className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">
            Pengumuman & Informasi
          </h2>
          <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
            Informasi terkini dan pengumuman penting untuk warga Kelurahan Sukarajaya.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {announcements.map((item, index) => (
            <Card key={index} className="flex flex-col hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="flex flex-row items-center gap-4 pb-4">
                <div className="bg-secondary p-3 rounded-full">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-lg font-headline">{item.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground mb-4">{item.content}</p>
                <Badge variant="secondary">{item.date}</Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
