import React, { useState } from 'react';
import { Droppable } from 'react-beautiful-dnd';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { SectionCard } from './SectionCard';
import { TemplateSelector } from './TemplateSelector';
import { useResume } from '@/contexts/ResumeContext';
import { ResumeSection } from '@shared/resume';
import { Plus, FileText, Download, Eye } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Sidebar() {
  const { state, removeSection, addSection, moveToSidebar } = useResume();
  const [isAddSectionOpen, setIsAddSectionOpen] = useState(false);
  const [newSectionTitle, setNewSectionTitle] = useState('');
  const [newSectionContent, setNewSectionContent] = useState('');

  const handleAddCustomSection = () => {
    if (newSectionTitle.trim()) {
      const newSection: ResumeSection = {
        id: `custom_${Date.now()}`,
        type: 'custom',
        title: newSectionTitle,
        data: {
          title: newSectionTitle,
          content: newSectionContent
        },
        isVisible: true,
        order: state.resume.sections.length
      };

      addSection(newSection);
      setNewSectionTitle('');
      setNewSectionContent('');
      setIsAddSectionOpen(false);
    }
  };

  const handleExportPDF = async () => {
    try {
      const { exportToPDF } = await import('@/utils/pdfExport');
      await exportToPDF({
        filename: `${state.resume.title.replace(/\s+/g, '_')}.pdf`,
        format: 'a4',
        quality: 0.9
      });
    } catch (error) {
      console.error('Failed to export PDF:', error);
      // You could add a toast notification here
      alert('Failed to export PDF. Please try again.');
    }
  };

  return (
    <div className="w-full lg:w-80 border-r bg-muted/10 h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b space-y-4">
        <div className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-primary" />
          <h1 className="font-semibold text-lg">Resume Builder</h1>
        </div>

        {/* Template Selector - moved to top */}
        <TemplateSelector />

        <div className="flex gap-2">
          <Button
            variant="default"
            size="sm"
            className="flex-1"
            onClick={handleExportPDF}
          >
            <Download className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Available Sections */}
      <div className="flex-1 overflow-auto p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-medium text-sm">Hidden Sections</h3>
          <Dialog open={isAddSectionOpen} onOpenChange={setIsAddSectionOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                <Plus className="h-4 w-4" />
              </Button>
            </DialogTrigger>
            <DialogContent className="w-full max-w-md sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Add Custom Section</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="section-title">Section Title</Label>
                  <Input
                    id="section-title"
                    value={newSectionTitle}
                    onChange={(e) => setNewSectionTitle(e.target.value)}
                    placeholder="e.g., Projects, Awards, Languages"
                  />
                </div>
                <div>
                  <Label htmlFor="section-content">Content</Label>
                  <Textarea
                    id="section-content"
                    value={newSectionContent}
                    onChange={(e) => setNewSectionContent(e.target.value)}
                    placeholder="Add your content here..."
                    rows={4}
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setIsAddSectionOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button onClick={handleAddCustomSection}>
                    Add Section
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <Droppable droppableId="sidebar" type="section">
          {(provided, snapshot) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className={cn(
                "min-h-[200px] transition-colors duration-200",
                snapshot.isDraggingOver && "bg-accent/50 rounded-lg"
              )}
            >
              {state.sidebarSections.map((section, index) => (
                <SectionCard
                  key={section.id}
                  section={section}
                  index={index}
                  isInSidebar={true}
                  onRemove={removeSection}
                />
              ))}
              {provided.placeholder}

              {state.sidebarSections.length === 0 && !snapshot.isDraggingOver && (
                <div className="text-center py-8 text-muted-foreground">
                  <p className="text-xs">Drag sections here to hide them</p>
                </div>
              )}
            </div>
          )}
        </Droppable>
      </div>
    </div>
  );
}
