import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { storageService } from '@/services/storage';
import type { Announcement } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Megaphone, Download, Calendar, Image as ImageIcon } from 'lucide-react';
import { toast } from 'sonner';

export default function StudentAnnouncements() {
  const { user } = useAuth();
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);

  useEffect(() => {
    if (user?.collegeId) {
      loadAnnouncements();
    }
  }, [user]);

  const loadAnnouncements = () => {
    if (user?.collegeId) {
      const allAnnouncements = storageService.getAnnouncementsByCollege(user.collegeId);
      const sorted = allAnnouncements.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      setAnnouncements(sorted);
    }
  };

  const handleDownloadImage = (imageUrl: string, title: string) => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `${title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_image.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Image download started');
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      return 'Today';
    } else if (diffDays === 1) {
      return 'Yesterday';
    } else if (diffDays < 7) {
      return `${diffDays} days ago`;
    } else {
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    }
  };

  if (!user) return null;

  return (
    <div className="container py-8 space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Megaphone className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold">Announcements</h1>
        </div>
        <p className="text-muted-foreground">
          Stay updated with the latest campus news and announcements
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Announcements</CardTitle>
          <CardDescription>
            {announcements.length} {announcements.length === 1 ? 'announcement' : 'announcements'} posted
          </CardDescription>
        </CardHeader>
        <CardContent>
          {announcements.length === 0 ? (
            <div className="text-center py-12">
              <Megaphone className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No announcements yet</h3>
              <p className="text-muted-foreground">
                Announcements from your institution will appear here
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {announcements.map((announcement) => (
                <Card key={announcement.id} className="overflow-hidden">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-xl">{announcement.title}</CardTitle>
                        <CardDescription className="flex items-center gap-2 mt-2">
                          <Calendar className="w-4 h-4" />
                          <span>{formatDate(announcement.createdAt)}</span>
                        </CardDescription>
                      </div>
                      {announcement.imageUrl && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDownloadImage(announcement.imageUrl!, announcement.title)}
                          className="ml-4"
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Download Image
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="prose prose-sm max-w-none">
                      <p className="text-foreground whitespace-pre-wrap">
                        {announcement.content}
                      </p>
                    </div>
                    {announcement.imageUrl && (
                      <div className="relative rounded-lg overflow-hidden border">
                        <img
                          src={announcement.imageUrl}
                          alt={announcement.title}
                          className="w-full h-auto object-cover max-h-96"
                          loading="lazy"
                        />
                        <div className="absolute top-2 right-2">
                          <Button
                            size="icon"
                            variant="secondary"
                            onClick={() => handleDownloadImage(announcement.imageUrl!, announcement.title)}
                          >
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {announcements.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Announcement Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="p-4 rounded-lg border">
                <p className="text-sm text-muted-foreground mb-1">Total Announcements</p>
                <p className="text-2xl font-bold">{announcements.length}</p>
              </div>
              <div className="p-4 rounded-lg border">
                <p className="text-sm text-muted-foreground mb-1">With Images</p>
                <p className="text-2xl font-bold">
                  {announcements.filter(a => a.imageUrl).length}
                </p>
              </div>
              <div className="p-4 rounded-lg border">
                <p className="text-sm text-muted-foreground mb-1">This Week</p>
                <p className="text-2xl font-bold">
                  {announcements.filter(a => {
                    const weekAgo = new Date();
                    weekAgo.setDate(weekAgo.getDate() - 7);
                    return new Date(a.createdAt) > weekAgo;
                  }).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>About Announcements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-2" />
              <div>
                <p className="font-medium">Stay Informed</p>
                <p className="text-sm text-muted-foreground">
                  Check this page regularly for important updates and news
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-2" />
              <div>
                <p className="font-medium">Download Images</p>
                <p className="text-sm text-muted-foreground">
                  Click the download button to save announcement images
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-2" />
              <div>
                <p className="font-medium">Recent First</p>
                <p className="text-sm text-muted-foreground">
                  Announcements are displayed with the most recent at the top
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
