import React from 'react';
import { DragDropContext, DropResult } from 'react-beautiful-dnd';
import { ResumeProvider, useResume } from '@/contexts/ResumeContext';
import { Sidebar } from '@/components/Sidebar';
import { MobileSidebar } from '@/components/MobileSidebar';
import { ResumePreview } from '@/components/ResumePreview';

function ResumeBuilderContent() {
  const { reorderSections, moveToResume, moveToSidebar } = useResume();

  const handleDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    // If no destination, do nothing
    if (!destination) return;

    // If dropped in the same position, do nothing
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    // Handle moving between different droppables
    if (source.droppableId !== destination.droppableId) {
      if (destination.droppableId === 'resume') {
        // Moving from sidebar to resume
        moveToResume(draggableId, destination.index);
      } else if (destination.droppableId === 'sidebar') {
        // Moving from resume to sidebar
        moveToSidebar(draggableId);
      }
    } else {
      // Handle reordering within the same droppable
      if (destination.droppableId === 'resume') {
        // Get current section order and reorder
        const { state } = useResume();
        const visibleSections = state.resume.sections
          .filter(section => section.isVisible)
          .sort((a, b) => a.order - b.order);
        
        const reorderedIds = Array.from(visibleSections.map(s => s.id));
        const [removed] = reorderedIds.splice(source.index, 1);
        reorderedIds.splice(destination.index, 0, removed);
        
        reorderSections(reorderedIds);
      }
      // Note: Sidebar reordering isn't implemented as it's not typically needed
    }
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="h-screen flex flex-col lg:flex-row bg-background">
        <div className="lg:hidden">
          <MobileSidebar />
        </div>
        <div className="hidden lg:block">
          <Sidebar />
        </div>
        <ResumePreview />
      </div>
    </DragDropContext>
  );
}

export default function ResumeBuilder() {
  return (
    <ResumeProvider>
      <ResumeBuilderContent />
    </ResumeProvider>
  );
}
