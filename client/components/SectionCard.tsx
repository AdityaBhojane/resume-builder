import React from 'react';
import { Draggable } from 'react-beautiful-dnd';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ResumeSection, PersonalInfo, ExperienceItem, SkillCategory, EducationItem, CertificationItem, ProjectItem } from '@shared/resume';
import { GripVertical, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SectionCardProps {
  section: ResumeSection;
  index: number;
  isInSidebar?: boolean;
  onToggleVisibility?: (sectionId: string) => void;
  onRemove?: (sectionId: string) => void;
  isDragDisabled?: boolean;
}

export function SectionCard({ 
  section, 
  index, 
  isInSidebar = false, 
  onToggleVisibility, 
  onRemove,
  isDragDisabled = false 
}: SectionCardProps) {
  const renderPreview = () => {
    switch (section.type) {
      case 'personal':
        const personalData = section.data as PersonalInfo;
        return (
          <div className="text-sm text-muted-foreground space-y-1">
            <p className="font-medium">{personalData.fullName || 'Full Name'}</p>
            <p>{personalData.email || 'email@example.com'}</p>
            <p>{personalData.phone || '+1 (555) 123-4567'}</p>
          </div>
        );
      
      case 'summary':
        const summaryData = section.data as string;
        return (
          <p className="text-sm text-muted-foreground line-clamp-3">
            {summaryData || 'Professional summary...'}
          </p>
        );
      
      case 'experience':
        const experienceData = section.data as ExperienceItem[];
        return (
          <div className="text-sm text-muted-foreground">
            {experienceData.length > 0 ? (
              <div className="space-y-2">
                {experienceData.slice(0, 2).map((exp, idx) => (
                  <div key={idx}>
                    <p className="font-medium">{exp.position}</p>
                    <p className="text-xs">{exp.company}</p>
                  </div>
                ))}
                {experienceData.length > 2 && (
                  <p className="text-xs">+{experienceData.length - 2} more</p>
                )}
              </div>
            ) : (
              <p>No experience added</p>
            )}
          </div>
        );
      
      case 'skills':
        const skillsData = section.data as SkillCategory[];
        return (
          <div className="text-sm text-muted-foreground">
            {skillsData.length > 0 ? (
              <div className="flex flex-wrap gap-1">
                {skillsData[0]?.skills.slice(0, 3).map((skill, idx) => (
                  <Badge key={idx} variant="secondary" className="text-xs">
                    {skill}
                  </Badge>
                ))}
                {skillsData[0]?.skills.length > 3 && (
                  <Badge variant="outline" className="text-xs">
                    +{skillsData[0].skills.length - 3}
                  </Badge>
                )}
              </div>
            ) : (
              <p>No skills added</p>
            )}
          </div>
        );
      
      case 'education':
        const educationData = section.data as EducationItem[];
        return (
          <div className="text-sm text-muted-foreground">
            {educationData.length > 0 ? (
              <div>
                <p className="font-medium">{educationData[0].degree}</p>
                <p className="text-xs">{educationData[0].institution}</p>
                {educationData.length > 1 && (
                  <p className="text-xs">+{educationData.length - 1} more</p>
                )}
              </div>
            ) : (
              <p>No education added</p>
            )}
          </div>
        );
      
      case 'certifications':
        const certData = section.data as CertificationItem[];
        return (
          <div className="text-sm text-muted-foreground">
            {certData.length > 0 ? (
              <div>
                <p className="font-medium">{certData[0].name}</p>
                <p className="text-xs">{certData[0].issuer}</p>
                {certData.length > 1 && (
                  <p className="text-xs">+{certData.length - 1} more</p>
                )}
              </div>
            ) : (
              <p>No certifications added</p>
            )}
          </div>
        );

      case 'projects':
        const projectData = section.data as ProjectItem[];
        return (
          <div className="text-sm text-muted-foreground">
            {projectData.length > 0 ? (
              <div>
                <p className="font-medium">{projectData[0].name}</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {projectData[0].technologies.slice(0, 3).map((tech, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                  {projectData[0].technologies.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{projectData[0].technologies.length - 3}
                    </Badge>
                  )}
                </div>
                {projectData.length > 1 && (
                  <p className="text-xs mt-1">+{projectData.length - 1} more projects</p>
                )}
              </div>
            ) : (
              <p>No projects added</p>
            )}
          </div>
        );
      
      case 'custom':
        const customData = section.data as { title: string; content: string };
        return (
          <div className="text-sm text-muted-foreground">
            <p className="line-clamp-3">{customData.content || 'Custom content...'}</p>
          </div>
        );
      
      default:
        return <p className="text-sm text-muted-foreground">Section content</p>;
    }
  };

  return (
    <Draggable 
      draggableId={section.id} 
      index={index} 
      isDragDisabled={isDragDisabled}
    >
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={cn(
            "mb-3",
            snapshot.isDragging && "rotate-3 scale-105"
          )}
        >
          <Card className={cn(
            "transition-all duration-200 hover:shadow-md",
            snapshot.isDragging && "shadow-lg",
            !section.isVisible && "opacity-60",
            isInSidebar && "border-dashed border-2"
          )}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <div
                    {...provided.dragHandleProps}
                    className="cursor-grab hover:cursor-grabbing text-muted-foreground"
                  >
                    <GripVertical className="h-4 w-4" />
                  </div>
                  {section.title}
                </CardTitle>
                
                <div className="flex items-center gap-1">
                  {!isInSidebar && onToggleVisibility && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 w-6 p-0"
                      onClick={() => onToggleVisibility(section.id)}
                    >
                      {section.isVisible ? (
                        <Eye className="h-3 w-3" />
                      ) : (
                        <EyeOff className="h-3 w-3" />
                      )}
                    </Button>
                  )}
                  
                  {onRemove && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 w-6 p-0 text-destructive hover:text-destructive"
                      onClick={() => onRemove(section.id)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="pt-0">
              {renderPreview()}
            </CardContent>
          </Card>
        </div>
      )}
    </Draggable>
  );
}
