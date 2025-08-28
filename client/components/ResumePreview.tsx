import React from 'react';
import { Droppable, Draggable } from 'react-beautiful-dnd';
import { useResume } from '@/contexts/ResumeContext';
import { ResumeSection } from '@shared/resume';
import { Button } from '@/components/ui/button';
import { Trash2, GripVertical } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  EditablePersonalInfo,
  EditableSummary,
  EditableExperience,
  EditableCustomSection
} from './resume/EditableSections';
import {
  SkillsRenderer,
  EducationRenderer,
  CertificationsRenderer,
  ProjectsRenderer
} from './resume/SectionRenderers';

export function ResumePreview() {
  const { state, selectSection, moveToSidebar } = useResume();
  
  const renderSection = (section: ResumeSection, isSelected: boolean) => {
    const handleSectionClick = () => {
      selectSection(section.id);
    };

    const template = state.resume.template;

    switch (section.type) {
      case 'personal':
        return <EditablePersonalInfo section={section} isSelected={isSelected} onSelect={handleSectionClick} template={template} />;
      case 'summary':
        return <EditableSummary section={section} isSelected={isSelected} onSelect={handleSectionClick} template={template} />;
      case 'experience':
        return <EditableExperience section={section} isSelected={isSelected} onSelect={handleSectionClick} template={template} />;
      case 'skills':
        return <SkillsRenderer section={section} isSelected={isSelected} onClick={handleSectionClick} template={template} />;
      case 'education':
        return <EducationRenderer section={section} isSelected={isSelected} onClick={handleSectionClick} template={template} />;
      case 'certifications':
        return <CertificationsRenderer section={section} isSelected={isSelected} onClick={handleSectionClick} template={template} />;
      case 'projects':
        return <ProjectsRenderer section={section} isSelected={isSelected} onClick={handleSectionClick} template={template} />;
      case 'custom':
        return <EditableCustomSection section={section} isSelected={isSelected} onSelect={handleSectionClick} template={template} />;
      default:
        return null;
    }
  };

  const visibleSections = state.resume.sections
    .filter(section => section.isVisible)
    .sort((a, b) => a.order - b.order);

  return (
    <div className="flex-1 overflow-auto bg-gray-50 p-2 sm:p-4 lg:p-8">
      <div className="max-w-4xl mx-auto">
        {/* A4 Paper Container */}
        <div
          id="resume-preview"
          className="bg-white shadow-lg mx-auto w-full lg:w-auto overflow-hidden resume-content"
          style={{
            maxWidth: '8.27in',
            height: '11.69in',
            padding: 'clamp(0.3rem, 1.5vw, 0.5in)',
            fontSize: 'clamp(8px, 1.5vw, 10px)',
            lineHeight: '1.3'
          }}
        >
          <Droppable droppableId="resume" type="section">
            {(provided, snapshot) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className={cn(
                  "min-h-full transition-colors duration-200",
                  snapshot.isDraggingOver && "bg-blue-50"
                )}
              >
                {visibleSections.map((section, index) => (
                  <Draggable 
                    key={section.id} 
                    draggableId={section.id} 
                    index={index}
                  >
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        className={cn(
                          "relative group transition-all duration-200",
                          snapshot.isDragging && "z-50 rotate-2 scale-105"
                        )}
                      >
                        {/* Section Controls Overlay */}
                        <div className="absolute -left-2 lg:-left-8 top-0 flex flex-col gap-1 opacity-0 group-hover:opacity-100 lg:group-hover:opacity-100 touch:opacity-100 transition-opacity z-10">
                          <div
                            {...provided.dragHandleProps}
                            className="bg-white border rounded p-1 shadow-sm cursor-grab hover:cursor-grabbing touch:p-2"
                          >
                            <GripVertical className="h-4 w-4 lg:h-4 lg:w-4 text-gray-500" />
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 w-8 lg:h-8 lg:w-8 p-0 bg-white shadow-sm touch:h-10 touch:w-10"
                            onClick={() => moveToSidebar(section.id)}
                          >
                            <Trash2 className="h-3 w-3 lg:h-3 lg:w-3 text-red-500" />
                          </Button>
                        </div>

                        {/* Section Content */}
                        <div className={cn(
                          "transition-all duration-200",
                          snapshot.isDragging && "bg-white rounded-lg shadow-xl p-4"
                        )}>
                          {renderSection(
                            section, 
                            state.selectedSection === section.id
                          )}
                        </div>
                      </div>
                    )}
                  </Draggable>
                ))}
                
                {provided.placeholder}

                {/* Empty State */}
                {visibleSections.length === 0 && (
                  <div className="h-full flex items-center justify-center text-center py-20">
                    <div className="space-y-4">
                      <div className="text-gray-400">
                        <svg 
                          className="mx-auto h-16 w-16 mb-4" 
                          fill="none" 
                          viewBox="0 0 24 24" 
                          stroke="currentColor"
                        >
                          <path 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                            strokeWidth={1} 
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
                          />
                        </svg>
                      </div>
                      <h3 className="text-lg font-medium text-gray-900">Start Building Your Resume</h3>
                      <p className="text-gray-500">
                        Drag sections from the sidebar to begin creating your professional resume.
                      </p>
                    </div>
                  </div>
                )}

                {/* Drop Zone Indicator */}
                {snapshot.isDraggingOver && visibleSections.length === 0 && (
                  <div className="h-full flex items-center justify-center">
                    <div className="border-2 border-dashed border-blue-300 rounded-lg p-8 w-full text-center">
                      <p className="text-blue-600 font-medium">Drop section here</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </Droppable>
        </div>

        {/* Resume Stats */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>
            {visibleSections.length} sections • Last updated: {' '}
            {new Date(state.resume.updatedAt).toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  );
}
