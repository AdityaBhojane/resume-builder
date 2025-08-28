import React from 'react';
import { useResume } from '@/contexts/ResumeContext';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';

interface Template {
  id: string;
  name: string;
  description: string;
}

const templates: Template[] = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Clean design with icons'
  },
  {
    id: 'fang',
    name: 'FANG (Classic)',
    description: 'ATS-friendly format'
  }
];

export function TemplateSelector() {
  const { state, changeTemplate } = useResume();
  const currentTemplate = state.resume.template;

  const handleTemplateChange = (templateId: string) => {
    changeTemplate(templateId);
  };

  const getCurrentTemplateName = () => {
    const template = templates.find(t => t.id === currentTemplate);
    return template ? template.name : 'Modern';
  };

  return (
    <div className="space-y-2">
      <Label htmlFor="template-select" className="text-xs font-medium">
        Template
      </Label>
      <Select value={currentTemplate} onValueChange={handleTemplateChange}>
        <SelectTrigger id="template-select" className="h-8 text-xs">
          <SelectValue placeholder="Select template">
            {getCurrentTemplateName()}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {templates.map((template) => (
            <SelectItem
              key={template.id}
              value={template.id}
              className="text-xs"
            >
              <div className="space-y-0.5">
                <div className="font-medium">{template.name}</div>
                <div className="text-muted-foreground text-xs">{template.description}</div>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
