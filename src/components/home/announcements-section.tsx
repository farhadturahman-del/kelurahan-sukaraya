'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { announcements, type Announcement } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from '../ui/button';

export function AnnouncementsSection() {
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);

  return (
    <section id="pengumuman" className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">
            Pengumuman & Informasi
          </h2>
          <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
            Informasi terkini dan pengumuman penting untuk warga Kelurahan Sukaraya.
          </p>
        </div>
        
        <AlertDialog>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {announcements.map((item, index) => (
                <AlertDialogTrigger asChild key={index}>
                    <Card 
                        onClick={() => setSelectedAnnouncement(item)}
                        className="flex flex-col hover:shadow-lg transition-shadow duration-300 cursor-pointer"
                    >
                        <CardHeader className="flex flex-row items-center gap-4 pb-4">
                            <div className="bg-secondary p-3 rounded-full">
                            <item.icon className="h-6 w-6 text-primary" />
                            </div>
                            <div className="flex-1">
                            <CardTitle className="text-lg font-headline">{item.title}</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent className="flex-grow flex flex-col">
                            <p className="text-muted-foreground mb-4 flex-grow">{item.shortContent}</p>
                            <div className="flex justify-between items-center">
                                <Badge variant={index === 0 ? "default" : "secondary"}>{item.date}</Badge>
                                <span className="text-sm text-accent font-semibold">
                                    Baca Selengkapnya
                                </span>
                            </div>
                        </CardContent>
                    </Card>
                </AlertDialogTrigger>
            ))}
            </div>

            {selectedAnnouncement && (
                 <AlertDialogContent>
                    <AlertDialogHeader>
                        <div className="flex items-center gap-4 mb-2">
                             <div className="bg-secondary p-3 rounded-full">
                                <selectedAnnouncement.icon className="h-6 w-6 text-primary" />
                            </div>
                            <div className='flex-1'>
                                <AlertDialogTitle className="font-headline text-2xl text-primary">{selectedAnnouncement.title}</AlertDialogTitle>
                                <Badge variant="secondary" className='mt-1'>{selectedAnnouncement.date}</Badge>
                            </div>
                        </div>
                        <AlertDialogDescription className="text-base text-foreground pt-4 whitespace-pre-wrap">
                            {selectedAnnouncement.content}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogAction>Tutup</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            )}
        </AlertDialog>

      </div>
    </section>
  );
}