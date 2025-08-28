import React, { useState } from 'react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sidebar } from './Sidebar';
import { useResume } from '@/contexts/ResumeContext';
import { Menu, FileText, Download, Settings } from 'lucide-react';
import { exportToPDF } from '@/utils/pdfExport';

export function MobileSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const { state } = useResume();

  const handleExportPDF = async () => {
    try {
      await exportToPDF({
        filename: `${state.resume.title.replace(/\s+/g, '_')}.pdf`,
        format: 'a4',
        quality: 0.9
      });
    } catch (error) {
      console.error('Failed to export PDF:', error);
      alert('Failed to export PDF. Please try again.');
    }
  };

  const visibleSectionsCount = state.resume.sections.filter(s => s.isVisible).length;

  return (
    <>
      {/* Mobile Header */}
      <div className="flex items-center justify-between p-4 border-b bg-white">
        <div className="flex items-center gap-3">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm">
                <Menu className="h-4 w-4 mr-2" />
                Sections
                {visibleSectionsCount > 0 && (
                  <Badge variant="secondary" className="ml-2 text-xs">
                    {visibleSectionsCount}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 p-0">
              <Sidebar />
            </SheetContent>
          </Sheet>
          
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-primary" />
            <h1 className="font-semibold text-sm">Resume Builder</h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={handleExportPDF}
          >
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Mobile Quick Actions */}
      <div className="bg-muted/20 px-4 py-2 text-xs text-muted-foreground border-b">
        <p>
          Tap sections to edit • {visibleSectionsCount} sections active • 
          Last updated: {new Date(state.resume.updatedAt).toLocaleDateString()}
        </p>
      </div>
    </>
  );
}
